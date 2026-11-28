// Order cancellation rules, exercised against in-memory fakes (no MongoDB / npm packages needed).
const test = require("node:test"), assert = require("node:assert/strict");
const Module = require("module"), path = require("path");
const { mockRes } = require("./helpers");

const ID = n => String(n).padStart(24, "a");
const state = { orders: [], products: [], coupons: [], refundCalls: [] };

const matches = (o, f) => Object.entries(f).every(([k, v]) => {
  if (v && typeof v === "object" && v.$in) return v.$in.includes(o[k]);
  return String(o[k]) === String(v);
});
const withSave = o => Object.assign(o, { async save() {} });
const FakeOrder = {
  async findOneAndUpdate(filter, update) {
    const o = state.orders.find(x => matches(x, filter));
    if (!o) return null;
    const s = update.$set;
    o.status = s.status;
    o.cancellation = { ...(o.cancellation || { refundStatus: "none", refundId: "" }), reason: s["cancellation.reason"], note: s["cancellation.note"], cancelledBy: s["cancellation.cancelledBy"], cancelledAt: s["cancellation.cancelledAt"] };
    return o;
  },
  async findById(id) { return state.orders.find(x => String(x._id) === String(id)) || null; },
  findOne(filter) { const o = state.orders.find(x => matches(x, filter)) || null; const p = Promise.resolve(o); p.select = () => p; return p; },
};
const FakeProduct = { async updateOne(f, u) { const p = state.products.find(x => String(x._id) === String(f._id)); if (p) p.stock += u.$inc.stock; } };
const FakeCoupon = { async updateOne(f, u) { const c = state.coupons.find(x => x.code === f.code && x.uses > 0); if (c) c.uses += u.$inc.uses; } };

const orig = Module._load;
Module._load = function (req, parent, ...rest) {
  if (req === "mongoose") return { isValidObjectId: s => /^[a-f0-9]{24}$/.test(String(s)) };
  if (parent && req.startsWith(".")) {
    const base = path.basename(req);
    if (/models$/.test(path.dirname(req))) {
      if (base === "Order") return FakeOrder;
      if (base === "Product") return FakeProduct;
      if (base === "Coupon") return FakeCoupon;
      if (base === "Cart") return {};
    }
    if (base === "couponController") return { validateCoupon: async () => ({}) };
  }
  return orig.call(this, req, parent, ...rest);
};
const c = require("../../controllers/orderController");
Module._load = orig;

const newOrder = (over = {}) => withSave({
  _id: ID(1), user: "u1", status: "placed", paymentMethod: "cod", paymentStatus: "pending", total: 1200, couponCode: "",
  items: [{ product: ID(9), quantity: 2 }], cancellation: { refundStatus: "none", refundId: "" }, razorpayPaymentId: "", ...over,
});
const reset = (order) => {
  state.orders = [order]; state.products = [{ _id: ID(9), stock: 5 }]; state.coupons = [{ code: "VASTRA20", uses: 3 }]; state.refundCalls = [];
  process.env.RAZORPAY_KEY_ID = "rzp_test_x"; process.env.RAZORPAY_KEY_SECRET = "secret";
  global.fetch = async (url, opts) => { state.refundCalls.push({ url, body: JSON.parse(opts.body) }); return { ok: true, json: async () => ({ id: "rfnd_1" }) }; };
};
const call = async (order, body, user = { _id: "u1" }, id = ID(1)) => { const res = mockRes(); await c.cancel({ params: { id }, body, user }, res); return res; };

test("customer cancels a COD order: stock restored, no refund call", async () => {
  reset(newOrder());
  const res = await call(state.orders[0], { reason: "changed_mind" });
  assert.equal(res.statusCode, 200);
  assert.equal(state.orders[0].status, "cancelled");
  assert.equal(state.orders[0].cancellation.cancelledBy, "customer");
  assert.equal(state.products[0].stock, 7);
  assert.equal(state.refundCalls.length, 0);
  assert.match(res.body.message, /No payment was collected/);
});

test("cancelling twice is rejected and stock is restored only once", async () => {
  reset(newOrder());
  await call(state.orders[0], { reason: "changed_mind" });
  const again = await call(state.orders[0], { reason: "changed_mind" });
  assert.equal(again.statusCode, 409);
  assert.equal(state.products[0].stock, 7);
});

test("coupon use is given back", async () => {
  reset(newOrder({ couponCode: "VASTRA20" }));
  await call(state.orders[0], { reason: "other" });
  assert.equal(state.coupons[0].uses, 2);
});

test("paid Razorpay order is fully refunded and marked refunded", async () => {
  reset(newOrder({ status: "confirmed", paymentMethod: "razorpay", paymentStatus: "paid", razorpayPaymentId: "pay_123" }));
  const res = await call(state.orders[0], { reason: "ordered_by_mistake" });
  assert.equal(res.statusCode, 200);
  assert.equal(state.refundCalls.length, 1);
  assert.match(state.refundCalls[0].url, /payments\/pay_123\/refund$/);
  assert.equal(state.refundCalls[0].body.amount, 120000);
  assert.equal(state.orders[0].paymentStatus, "refunded");
  assert.equal(state.orders[0].cancellation.refundStatus, "processed");
});

test("refund failure keeps the cancel and flags the refund as pending", async () => {
  reset(newOrder({ status: "confirmed", paymentMethod: "razorpay", paymentStatus: "paid", razorpayPaymentId: "pay_123" }));
  global.fetch = async () => ({ ok: false, json: async () => ({ error: {} }) });
  const res = await call(state.orders[0], { reason: "other" });
  assert.equal(res.statusCode, 200);
  assert.equal(state.orders[0].status, "cancelled");
  assert.equal(state.orders[0].paymentStatus, "paid");
  assert.equal(state.orders[0].cancellation.refundStatus, "pending");
});

test("shipped and delivered orders cannot be cancelled", async () => {
  for (const status of ["shipped", "delivered"]) {
    reset(newOrder({ status }));
    const res = await call(state.orders[0], { reason: "other" });
    assert.equal(res.statusCode, 400, status);
    assert.equal(state.orders[0].status, status);
    assert.equal(state.products[0].stock, 5);
  }
});

test("a customer cannot cancel someone else's order", async () => {
  reset(newOrder());
  const res = await call(state.orders[0], { reason: "other" }, { _id: "intruder" });
  assert.equal(res.statusCode, 404);
  assert.equal(state.orders[0].status, "placed");
});

test("invalid reason / invalid id are rejected", async () => {
  reset(newOrder());
  assert.equal((await call(state.orders[0], { reason: "because" })).statusCode, 400);
  assert.equal((await call(state.orders[0], {}, { _id: "u1" })).statusCode, 400);
  assert.equal((await call(state.orders[0], { reason: "other" }, { _id: "u1" }, "not-an-id")).statusCode, 400);
});

test("admin cancel uses the same rules: stock restored, refund issued", async () => {
  reset(newOrder({ status: "shipped", paymentMethod: "razorpay", paymentStatus: "paid", razorpayPaymentId: "pay_9" }));
  const res = mockRes();
  await c.updateStatus({ params: { id: ID(1) }, body: { status: "cancelled" } }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(state.orders[0].status, "cancelled");
  assert.equal(state.orders[0].cancellation.cancelledBy, "admin");
  assert.equal(state.products[0].stock, 7);
  assert.equal(state.orders[0].paymentStatus, "refunded");
});

test("admin cannot cancel a delivered order", async () => {
  reset(newOrder({ status: "delivered" }));
  const res = mockRes();
  await c.updateStatus({ params: { id: ID(1) }, body: { status: "cancelled" } }, res);
  assert.equal(res.statusCode, 400);
  assert.equal(state.orders[0].status, "delivered");
  assert.equal(state.products[0].stock, 5);
});

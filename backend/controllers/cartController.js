const mongoose = require("mongoose");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

/** Atomic get-or-create. The old find-then-create raced when the page asked for the cart several times
 *  at once (cart count + cart list), the unique `user` index then threw E11000 and the cart looked empty/broken. */
async function cartFor(user) {
  return Cart.findOneAndUpdate({ user }, { $setOnInsert: { user, items: [] } }, { new: true, upsert: true, setDefaultsOnInsert: true });
}
/** Drops lines whose product was deleted/deactivated so the browser never sees a "Product ₹0" ghost row. */
async function respond(res, cart) {
  await cart.populate("items.product");
  const dead = cart.items.filter(i => !i.product || i.product.active === false);
  if (dead.length) { dead.forEach(i => i.deleteOne()); await cart.save(); }
  res.json({ success: true, cart });
}
const bad = (res, message, status = 400) => res.status(status).json({ success: false, message });

exports.get = async (req, res) => respond(res, await cartFor(req.user._id));

exports.add = async (req, res) => {
  const { productId, quantity = 1, size = "" } = req.body;
  const qty = Number(quantity);
  if (!productId || !mongoose.isValidObjectId(productId) || !Number.isInteger(qty) || qty < 1 || qty > 20) return bad(res, "Valid productId and quantity (1-20) required.");
  const product = await Product.findOne({ _id: productId, active: true });
  if (!product) return bad(res, "Product not found.", 404);
  if (product.stock <= 0) return bad(res, "This item is out of stock.");
  if (qty > product.stock) return bad(res, `Only ${product.stock} left in stock.`);
  const chosenSize = String(size || "").trim();
  if ((product.sizes || []).length && !product.sizes.includes(chosenSize)) return bad(res, "Please select a valid size for this product.");
  const cart = await cartFor(req.user._id);
  const existing = cart.items.find(i => String(i.product) === String(product._id) && (i.size || "") === chosenSize);
  if (existing) {
    const next = existing.quantity + qty;
    if (next > product.stock) return bad(res, `Only ${product.stock} left in stock. You already have ${existing.quantity} in your cart.`);
    existing.quantity = Math.min(20, next);
  } else cart.items.push({ product: product._id, quantity: qty, size: chosenSize.slice(0, 30) });
  await cart.save();
  await respond(res, cart);
};

exports.update = async (req, res) => {
  const qty = Number(req.body.quantity);
  if (!Number.isInteger(qty) || qty < 1 || qty > 20) return bad(res, "Quantity must be 1-20.");
  const cart = await cartFor(req.user._id), item = cart.items.id(req.params.itemId);
  if (!item) return bad(res, "Cart item not found.", 404);
  const p = await Product.findById(item.product);
  if (!p || p.active === false) return bad(res, "This product is no longer available.", 409);
  if (qty > p.stock) return bad(res, p.stock > 0 ? `Only ${p.stock} left in stock.` : "This item is out of stock.", 409);
  item.quantity = qty; await cart.save();
  await respond(res, cart);
};

exports.remove = async (req, res) => {
  const cart = await cartFor(req.user._id), item = cart.items.id(req.params.itemId);
  if (!item) return bad(res, "Cart item not found.", 404);   // already removed (double click): the page just re-reads the cart
  item.deleteOne(); await cart.save();
  await respond(res, cart);
};

exports.clear = async (req, res) => {
  const cart = await cartFor(req.user._id); cart.items = []; await cart.save();
  res.json({ success: true, cart });
};

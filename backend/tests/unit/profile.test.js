// Profile update: the mobile number is a login ID (not editable here) and date of birth is no longer collected.
process.env.NODE_ENV = "test"; process.env.JWT_SECRET = "unit-test-secret-unit-test-secret-1234"; process.env.FRONTEND_ORIGIN = "http://localhost:5500";
const test = require("node:test"), assert = require("node:assert/strict");
const h = require("./helpers"); h.install();
const auth = require("../../controllers/authController");
const publicUser = require("../../utils/publicUser");
test.after(h.uninstall);

const makeUser = () => ({ _id: "u1", name: "Asha Rao", email: "a@e.co", phone: "+919876543210", phoneVerified: false, gender: "", address: { line1: "", city: "", state: "", postalCode: "", country: "India" }, saved: 0, async save() { this.saved++; } });

test("profile update saves name, gender and address", async () => {
  const user = makeUser(), res = h.mockRes();
  await auth.updateProfile({ user, body: { name: "Asha R", gender: "Female", address: { line1: "12 MG Road", city: "Prayagraj", state: "UP", postalCode: "211001" } } }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(user.name, "Asha R"); assert.equal(user.gender, "Female");
  assert.equal(user.address.city, "Prayagraj"); assert.equal(user.address.postalCode, "211001");
});

test("profile update cannot change the mobile number or set a date of birth", async () => {
  const user = makeUser(), res = h.mockRes();
  await auth.updateProfile({ user, body: { phone: "+919111111111", dateOfBirth: "1999-01-01", name: "Asha Rao" } }, res);
  assert.equal(res.statusCode, 200);
  assert.equal(user.phone, "+919876543210");
  assert.equal(user.dateOfBirth, undefined);
});

test("user sent to the browser has no dateOfBirth", () => {
  assert.equal("dateOfBirth" in publicUser({ ...makeUser(), dateOfBirth: new Date() }), false);
});

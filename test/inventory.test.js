var test = require('node:test');
var assert = require('node:assert/strict');
var inventory = require('../lib/inventory');
var orders = require('../lib/orders');

test('checkout can sell the last sellable unit', function () {
  var products = [
    { id: 1, name: 'A2 Gir Cow Ghee 500ml', stock: 1, reserved: 0 },
    { id: 2, name: 'Byadgi Chilli Powder', stock: 4, reserved: 3 }
  ];

  assert.deepEqual(inventory.check(products, [{ id: 1, qty: 1 }]), { ok: true });
  assert.deepEqual(inventory.check(products, [{ id: 2, qty: 1 }]), { ok: true });
});

test('cancelling pending orders restores item stock', function () {
  var db = {
    products: [{ id: 1, name: 'A2 Gir Cow Ghee 500ml', stock: 0, reserved: 0 }],
    orders: [{ id: 1007, status: 'pending', items: [{ id: 1, qty: 1 }], total: 0 }]
  };

  var result = orders.cancel(db, 1007, 'Cancelled from order desk');

  assert.equal(result.ok, true);
  assert.equal(db.products[0].stock, 1);
});

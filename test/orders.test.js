var test = require('node:test');
var assert = require('node:assert/strict');
var orders = require('../lib/orders');
var ledger = require('../lib/ledger');

test('order history sorts and filters by calendar date', function () {
  var db = { orders: [
    { id: 1004, date: '30/01/2022' },
    { id: 1001, date: '28/12/2021' },
    { id: 1008, date: '15/03/2022' }
  ] };

  assert.deepEqual(orders.list(db, {}).map(function (order) { return order.id; }), [1008, 1004, 1001]);
  assert.deepEqual(orders.list(db, { from: '2022-01-01' }).map(function (order) { return order.id; }), [1008, 1004]);
  assert.deepEqual(orders.list(db, { to: '2022-01-31' }).map(function (order) { return order.id; }), [1004, 1001]);
});

test('numeric settlement updates Meera’s ledger balance', function () {
  var db = {
    nextSettlementId: 1,
    customers: [{ id: 7, name: 'Meera Joshi', openingBalance: 0, totalBilled: 2432.01, totalSettled: 1200 }],
    settlements: []
  };

  var result = ledger.recordSettlement(db, 7, '500', 'upi', '');

  assert.equal(result.customer.totalSettled, 1700);
  assert.equal(result.customer.balance, 732.01);
});

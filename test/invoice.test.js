var test = require('node:test');
var assert = require('node:assert/strict');
var invoice = require('../lib/invoice');
var pricing = require('../lib/pricing');

function compare(order) {
  var invoiceFigures = invoice.computeInvoiceFigures(order);
  var checkoutFigures = pricing.computeTotals(order.items, order.coupon);
  return { invoiceFigures: invoiceFigures, checkoutFigures: checkoutFigures };
}

test('CURRENT BEHAVIOUR: #1001 mixed 5% and 12% slabs without coupon', function () {
  var order = {
    id: 1001,
    items: [
      { name: 'Rice', price: 100, qty: 1, hsn: '1006', gstRate: 5 },
      { name: 'Ghee', price: 200, qty: 1, hsn: '0405', gstRate: 12 }
    ]
  };
  var result = compare(order);
  assert.deepEqual(result.invoiceFigures, {
    subtotal: 300, discount: 0, tax: 29, cgst: 14.5, sgst: 14.5, total: 329,
    rows: [
      { name: 'Rice', sku: '-', hsn: '1006', qty: 1, price: 100, gstPercent: 5, line: 100, lineTax: 5 },
      { name: 'Ghee', sku: '-', hsn: '0405', qty: 1, price: 200, gstPercent: 12, line: 200, lineTax: 24 }
    ]
  });
  assert.deepEqual(result.checkoutFigures, {
    subtotal: 300, discount: 0, taxable: 300, tax: 29, cgst: 14.5, sgst: 14.5, total: 329,
    lines: [
      { id: undefined, name: 'Rice', hsn: '1006', gstPercent: 5, gross: 100, discount: 0, taxable: 100, tax: 5, net: 105 },
      { id: undefined, name: 'Ghee', hsn: '0405', gstPercent: 12, gross: 200, discount: 0, taxable: 200, tax: 24, net: 224 }
    ]
  });
});

test('CURRENT BEHAVIOUR: #1002 SAVE10 applies discount before tax', function () {
  var order = {
    id: 1002, coupon: 'SAVE10',
    items: [
      { name: 'Rice', price: 500, qty: 1, hsn: '1006', gstRate: 5 },
      { name: 'Ghee', price: 500, qty: 1, hsn: '0405', gstRate: 12 }
    ]
  };
  var result = compare(order);
  assert.equal(result.invoiceFigures.subtotal, 1000);
  assert.equal(result.invoiceFigures.discount, 100);
  assert.equal(result.invoiceFigures.tax, 76.5);
  assert.equal(result.invoiceFigures.total, 976.5);
  assert.equal(result.checkoutFigures.discount, 100);
  assert.equal(result.checkoutFigures.tax, 76.5);
  assert.equal(result.checkoutFigures.total, 976.5);
});

test('CURRENT BEHAVIOUR: #1004 SAVE10 applies ₹150 coupon cap before tax', function () {
  var order = {
    id: 1004, coupon: 'SAVE10',
    items: [
      { name: 'Rice', price: 1120, qty: 1, hsn: '1006', gstRate: 5 },
      { name: 'Ghee', price: 1120, qty: 1, hsn: '0405', gstRate: 12 }
    ]
  };
  var result = compare(order);
  assert.equal(result.invoiceFigures.subtotal, 2240);
  assert.equal(result.invoiceFigures.discount, 150);
  assert.equal(result.invoiceFigures.tax, 177.65);
  assert.equal(result.invoiceFigures.total, 2267.65);
  assert.equal(result.checkoutFigures.discount, 150);
  assert.equal(result.checkoutFigures.tax, 177.65);
  assert.equal(result.checkoutFigures.total, 2267.65);
});

test('CURRENT BEHAVIOUR: #1008 all 18% slab without coupon', function () {
  var order = {
    id: 1008,
    items: [
      { name: 'Tea', price: 100, qty: 2, hsn: '0902', gstRate: 18 }
    ]
  };
  var result = compare(order);
  assert.equal(result.invoiceFigures.subtotal, 200);
  assert.equal(result.invoiceFigures.tax, 36);
  assert.equal(result.invoiceFigures.total, 236);
  assert.equal(result.checkoutFigures.tax, 36);
  assert.equal(result.checkoutFigures.total, 236);
});

test('invoice matches checkout totals after capped coupon is applied before tax', function () {
  var order = {
    id: 1004, coupon: 'SAVE10',
    items: [
      { name: 'Rice', price: 1120, qty: 1, hsn: '1006', gstRate: 5 },
      { name: 'Ghee', price: 1120, qty: 1, hsn: '0405', gstRate: 12 }
    ]
  };
  var expected = pricing.computeTotals(order.items, order.coupon);
  var actual = invoice.computeInvoiceFigures(order);
  assert.equal(actual.subtotal, expected.subtotal);
  assert.equal(actual.discount, expected.discount);
  assert.equal(actual.tax, expected.tax);
  assert.equal(actual.cgst, expected.cgst);
  assert.equal(actual.sgst, expected.sgst);
  assert.equal(actual.total, expected.total);
});

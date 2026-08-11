const { BILLING_ADDRESS } = require('../config/env');

class InvoiceApi {
  constructor(request) {
    this.request = request;
  }

  createInvoice(token, cartId, overrides = {}) {
    return this.request.post('/invoices', {
      headers: { Authorization: `Bearer ${token}` },
      data: {
        ...BILLING_ADDRESS,
        payment_method: 'cash-on-delivery',
        cart_id: cartId,
        payment_details: {},
        ...overrides,
      },
    });
  }

  getInvoice(token, invoiceId) {
    return this.request.get(`/invoices/${invoiceId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  }

  listInvoices(token, page = 1) {
    return this.request.get('/invoices', {
      headers: { Authorization: `Bearer ${token}` },
      params: { page: String(page) },
    });
  }
}

module.exports = { InvoiceApi };

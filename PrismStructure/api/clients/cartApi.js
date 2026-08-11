class CartApi {
  constructor(request) {
    this.request = request;
  }

  createCart() {
    return this.request.post('/carts');
  }

  addItem(cartId, productId, quantity = 1) {
    return this.request.post(`/carts/${cartId}`, {
      data: { product_id: productId, quantity },
    });
  }

  getCart(cartId) {
    return this.request.get(`/carts/${cartId}`);
  }

  updateQuantity(cartId, productId, quantity) {
    return this.request.put(`/carts/${cartId}/product/quantity`, {
      data: { product_id: productId, quantity },
    });
  }
}

module.exports = { CartApi };

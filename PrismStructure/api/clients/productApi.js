class ProductApi {
  constructor(request) {
    this.request = request;
  }

  getProducts(page = 1) {
    return this.request.get('/products', { params: { page: String(page) } });
  }

  getProductById(productId) {
    return this.request.get(`/products/${productId}`);
  }

  searchProducts(query, page = 1) {
    return this.request.get('/products/search', {
      params: { q: query, page: String(page) },
    });
  }
}

module.exports = { ProductApi };

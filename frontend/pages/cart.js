/**
 * Gestion du panier - localStorage
 */
(function() {
  var CART_KEY = 'pisleam_cart';

  window.Cart = {
    get: function() {
      try {
        var raw = localStorage.getItem(CART_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    },
    add: function(product, quantity) {
      quantity = quantity || 1;
      var list = this.get();
      var id = String(product.id || product.productId || '');
      if (!id) return;
      var existing = list.find(function(p) { return String(p.id) === id; });
      if (existing) {
        existing.quantity = (existing.quantity || 1) + quantity;
      } else {
        list.push({
          id: product.id,
          name: product.name || product.title || '',
          price: product.price || product.regularPrice || '',
          imageUrl: product.imageUrl || product.imagePath || '',
          quantity: quantity
        });
      }
      localStorage.setItem(CART_KEY, JSON.stringify(list));
      this._notify();
    },
    remove: function(productId) {
      var list = this.get().filter(function(p) { return String(p.id) !== String(productId); });
      localStorage.setItem(CART_KEY, JSON.stringify(list));
      this._notify();
    },
    updateQuantity: function(productId, quantity) {
      if (quantity <= 0) {
        this.remove(productId);
        return;
      }
      var list = this.get();
      var item = list.find(function(p) { return String(p.id) === String(productId); });
      if (item) {
        item.quantity = quantity;
        localStorage.setItem(CART_KEY, JSON.stringify(list));
        this._notify();
      }
    },
    clear: function() {
      localStorage.setItem(CART_KEY, '[]');
      this._notify();
    },
    count: function() {
      return this.get().reduce(function(sum, p) { return sum + (p.quantity || 1); }, 0);
    },
    total: function() {
      return this.get().reduce(function(sum, p) {
        var price = parseFloat(String(p.price || '0').replace(/[^\d.,]/g, '').replace(',', '.')) || 0;
        return sum + (price * (p.quantity || 1));
      }, 0);
    },
    _notify: function() {
      if (typeof window.dispatchEvent === 'function') {
        window.dispatchEvent(new CustomEvent('cart-updated', { detail: { count: this.count() } }));
      }
    }
  };
})();

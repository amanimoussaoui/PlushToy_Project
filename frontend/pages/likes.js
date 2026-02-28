/**
 * Gestion des likes (favoris) - localStorage
 */
(function() {
  var LIKES_KEY = 'pisleam_likes';

  window.Likes = {
    get: function() {
      try {
        var raw = localStorage.getItem(LIKES_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    },
    add: function(product) {
      var list = this.get();
      var id = String(product.id || product.productId || '');
      if (!id) return;
      if (list.some(function(p) { return String(p.id) === id; })) return;
      list.push({
        id: product.id,
        name: product.name || product.title || '',
        price: product.price || product.regularPrice || '',
        imageUrl: product.imageUrl || product.imagePath || ''
      });
      localStorage.setItem(LIKES_KEY, JSON.stringify(list));
      this._notify();
    },
    remove: function(productId) {
      var list = this.get().filter(function(p) { return String(p.id) !== String(productId); });
      localStorage.setItem(LIKES_KEY, JSON.stringify(list));
      this._notify();
    },
    toggle: function(product) {
      if (this.isLiked(product.id)) {
        this.remove(product.id);
        return false;
      } else {
        this.add(product);
        return true;
      }
    },
    isLiked: function(productId) {
      return this.get().some(function(p) { return String(p.id) === String(productId); });
    },
    _notify: function() {
      if (typeof window.dispatchEvent === 'function') {
        window.dispatchEvent(new CustomEvent('likes-updated', { detail: { count: this.get().length } }));
      }
    }
  };
})();

/**
 * Drawer du panier PiSLEAM - style "Your Cart" avec Free Shipping, quantity selector, etc.
 */
(function() {
  var DRAWER_ID = 'pisleam-cart-drawer';
  var OVERLAY_ID = 'pisleam-cart-drawer-overlay';

  function parsePrice(str) {
    if (!str) return 0;
    return parseFloat(String(str).replace(/[^\d.,]/g, '').replace(',', '.')) || 0;
  }

  function updateCartBadges() {
    var count = window.Cart ? Cart.count() : 0;
    document.querySelectorAll('.pisleam-cart-count-badge').forEach(function(el) {
      var span = el.querySelector('span');
      if (span) span.textContent = count;
      el.classList.toggle('count-zero', count === 0);
    });
  }

  function bindItemEvents(container) {
    if (!container) return;
    container.querySelectorAll('.pisleam-cart-drawer-remove').forEach(function(btn) {
      btn.onclick = function() {
        var item = btn.closest('.pisleam-cart-drawer-item');
        if (item && Cart) {
          Cart.remove(item.getAttribute('data-id'));
          renderDrawerContent();
          updateCartBadges();
        }
      };
    });
    container.querySelectorAll('.pisleam-cart-drawer-qty-minus').forEach(function(btn) {
      btn.onclick = function() {
        var item = btn.closest('.pisleam-cart-drawer-item');
        if (!item || !Cart) return;
        var id = item.getAttribute('data-id');
        var input = item.querySelector('.pisleam-cart-drawer-qty-input');
        var v = Math.max(1, (parseInt(input.value, 10) || 1) - 1);
        Cart.updateQuantity(id, v);
        renderDrawerContent();
        updateCartBadges();
      };
    });
    container.querySelectorAll('.pisleam-cart-drawer-qty-plus').forEach(function(btn) {
      btn.onclick = function() {
        var item = btn.closest('.pisleam-cart-drawer-item');
        if (!item || !Cart) return;
        var id = item.getAttribute('data-id');
        var input = item.querySelector('.pisleam-cart-drawer-qty-input');
        var v = (parseInt(input.value, 10) || 1) + 1;
        Cart.updateQuantity(id, v);
        renderDrawerContent();
        updateCartBadges();
      };
    });
    container.querySelectorAll('.pisleam-cart-drawer-qty-input').forEach(function(input) {
      input.onchange = function() {
        var item = input.closest('.pisleam-cart-drawer-item');
        if (!item || !Cart) return;
        var v = Math.max(1, parseInt(input.value, 10) || 1);
        Cart.updateQuantity(item.getAttribute('data-id'), v);
        renderDrawerContent();
        updateCartBadges();
      };
    });
  }

  function renderDrawerContent() {
    var container = document.getElementById('pisleam-cart-drawer-items');
    var emptyEl = document.getElementById('pisleam-cart-drawer-empty');
    var footerEl = document.getElementById('pisleam-cart-drawer-footer');
    var headerCountEl = document.getElementById('pisleam-cart-drawer-count');
    var shippingEl = document.getElementById('pisleam-cart-drawer-shipping');
    if (!container) return;
    var list = window.Cart ? Cart.get() : [];
    var count = list.reduce(function(s, p) { return s + (p.quantity || 1); }, 0);
    if (headerCountEl) headerCountEl.textContent = count;
    if (list.length === 0) {
      if (emptyEl) emptyEl.style.display = 'block';
      if (footerEl) footerEl.style.display = 'none';
      if (shippingEl) shippingEl.style.display = 'none';
      container.innerHTML = '';
      return;
    }
    if (emptyEl) emptyEl.style.display = 'none';
    if (footerEl) footerEl.style.display = 'block';
    if (shippingEl) shippingEl.style.display = 'block';
    var total = 0;
    container.innerHTML = list.map(function(p) {
      var price = parsePrice(p.price);
      var qty = p.quantity || 1;
      var subtotal = price * qty;
      total += subtotal;
      var img = (p.imageUrl || '').replace(/"/g, '&quot;');
      var name = (p.name || 'Produit').replace(/</g, '&lt;').replace(/"/g, '&quot;');
      var details = [p.color, p.weight, p.material].filter(Boolean).join(' / ') || '';
      return '<div class="pisleam-cart-drawer-item" data-id="' + p.id + '">' +
        '<div class="pisleam-cart-drawer-item-img">' +
          '<img src="' + img + '" alt="" onerror="this.style.background=\'#eee\'">' +
        '</div>' +
        '<div class="pisleam-cart-drawer-item-info">' +
          '<p class="pisleam-cart-drawer-vendor">PiSLEAM</p>' +
          '<a href="detail.html?id=' + p.id + '" class="pisleam-cart-drawer-name">' + name + '</a>' +
          (details ? '<p class="pisleam-cart-drawer-details">' + details.replace(/</g, '&lt;') + '</p>' : '') +
          '<div class="pisleam-cart-drawer-qty-row">' +
            '<div class="pisleam-cart-drawer-qty">' +
              '<button type="button" class="pisleam-cart-drawer-qty-minus">−</button>' +
              '<input type="number" min="1" value="' + qty + '" class="pisleam-cart-drawer-qty-input">' +
              '<button type="button" class="pisleam-cart-drawer-qty-plus">+</button>' +
            '</div>' +
            '<button type="button" class="pisleam-cart-drawer-remove" title="Retirer" aria-label="Retirer">' +
              '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');
    var totalEl = document.getElementById('pisleam-cart-drawer-total');
    if (totalEl) totalEl.textContent = total.toFixed(2) + ' DT';
    bindItemEvents(container);
  }

  function openDrawer() {
    renderDrawerContent();
    var drawer = document.getElementById(DRAWER_ID);
    var overlay = document.getElementById(OVERLAY_ID);
    if (drawer) drawer.classList.add('is-open');
    if (overlay) overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    var drawer = document.getElementById(DRAWER_ID);
    var overlay = document.getElementById(OVERLAY_ID);
    if (drawer) drawer.classList.remove('is-open');
    if (overlay) overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function initDrawer() {
    if (document.getElementById(DRAWER_ID)) return;
    var overlay = document.createElement('div');
    overlay.id = OVERLAY_ID;
    overlay.className = 'pisleam-cart-drawer-overlay';
    overlay.addEventListener('click', closeDrawer);
    var drawer = document.createElement('div');
    drawer.id = DRAWER_ID;
    drawer.className = 'pisleam-cart-drawer';
    drawer.innerHTML = '<div class="pisleam-cart-drawer-header">' +
      '<h3>Your Cart (<span id="pisleam-cart-drawer-count">0</span>)</h3>' +
      '<button type="button" class="pisleam-cart-drawer-close" aria-label="Fermer">×</button>' +
    '</div>' +
    '<div id="pisleam-cart-drawer-shipping" class="pisleam-cart-drawer-shipping">' +
      '<p>Congratulations! You\'ve got <strong>Free Shipping!</strong></p>' +
      '<div class="pisleam-cart-drawer-progress"><div class="pisleam-cart-drawer-progress-fill"></div></div>' +
    '</div>' +
    '<div id="pisleam-cart-drawer-empty" class="pisleam-cart-drawer-empty" style="display:none;">' +
      '<p>Votre panier est vide.</p>' +
      '<a href="product.html" class="pisleam-cart-drawer-btn">Continuer les achats</a>' +
    '</div>' +
    '<div id="pisleam-cart-drawer-items" class="pisleam-cart-drawer-items"></div>' +
    '<div class="pisleam-cart-drawer-options">' +
      '<button type="button" class="pisleam-cart-drawer-opt"><span class="pisleam-cart-drawer-opt-icon">📝</span> Order Instructions</button>' +
      '<button type="button" class="pisleam-cart-drawer-opt"><span class="pisleam-cart-drawer-opt-icon">🎁</span> Gift wrap</button>' +
    '</div>' +
    '<div id="pisleam-cart-drawer-footer" class="pisleam-cart-drawer-footer" style="display:none;">' +
      '<div class="pisleam-cart-drawer-subtotal">' +
        '<span>Subtotal</span>' +
        '<span id="pisleam-cart-drawer-total">0 DT</span>' +
      '</div>' +
      '<p class="pisleam-cart-drawer-tax-note">Taxes and shipping calculated at checkout</p>' +
      '<a href="cart.html" class="pisleam-cart-drawer-btn pisleam-cart-drawer-view">View Cart</a>' +
      '<a href="checkout.html" class="pisleam-cart-drawer-btn pisleam-cart-drawer-checkout">Proceed to checkout</a>' +
    '</div>';
    drawer.querySelector('.pisleam-cart-drawer-close').addEventListener('click', closeDrawer);
    document.body.appendChild(overlay);
    document.body.appendChild(drawer);
  }

  function initCartIcon() {
    var icon = document.getElementById('cart-icon-bubble');
    if (!icon) return;
    if (!icon.querySelector('.icon-with-count')) {
      var html = icon.innerHTML;
      icon.innerHTML = '<div class="icon-with-count">' +
        html +
        '<span class="pisleam-cart-count-badge cart-count-bubble count-zero" aria-hidden="true">' +
          '<span>0</span>' +
        '</span>' +
      '</div>';
    }
    icon.href = 'cart.html';
    icon.addEventListener('click', function(e) {
      e.preventDefault();
      openDrawer();
    });
  }

  function init() {
    initDrawer();
    initCartIcon();
    updateCartBadges();
    renderDrawerContent();
    window.addEventListener('cart-updated', function() {
      updateCartBadges();
      var drawer = document.getElementById(DRAWER_ID);
      if (drawer && drawer.classList.contains('is-open')) {
        renderDrawerContent();
      }
    });
  }

  var style = document.createElement('style');
  style.textContent = '.pisleam-cart-drawer-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.4);z-index:9998;opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s}.pisleam-cart-drawer-overlay.is-open{opacity:1;visibility:visible}' +
    '.pisleam-cart-drawer{position:fixed;top:0;right:0;width:100%;max-width:420px;height:100%;background:#fff;z-index:9999;box-shadow:-4px 0 24px rgba(0,0,0,0.15);transform:translateX(100%);transition:transform .3s;display:flex;flex-direction:column;overflow:hidden}' +
    '.pisleam-cart-drawer.is-open{transform:translateX(0)}' +
    '.pisleam-cart-drawer-header{display:flex;justify-content:space-between;align-items:center;padding:1.25rem 1.5rem;border-bottom:1px solid #eee}' +
    '.pisleam-cart-drawer-header h3{margin:0;font-size:1.35rem;font-weight:700}' +
    '.pisleam-cart-drawer-close{background:none;border:none;font-size:2rem;cursor:pointer;padding:0 .5rem;line-height:1;color:#333}' +
    '.pisleam-cart-drawer-shipping{padding:1rem 1.5rem;background:linear-gradient(135deg,#fff5f5,#ffe8ec);border-bottom:1px solid #f0e0e0}' +
    '.pisleam-cart-drawer-shipping p{margin:0 0 .5rem;font-size:.95rem;color:#333}' +
    '.pisleam-cart-drawer-progress{height:8px;background:#f0e0e0;border-radius:4px;overflow:hidden}' +
    '.pisleam-cart-drawer-progress-fill{height:100%;width:100%;background:linear-gradient(90deg,#e11d48,#f43f5e);border-radius:4px}' +
    '.pisleam-cart-drawer-empty{padding:2rem 1.5rem;text-align:center}' +
    '.pisleam-cart-drawer-empty p{color:#666;margin-bottom:1rem}' +
    '.pisleam-cart-drawer-items{flex:1;overflow-y:auto;padding:1rem 1.5rem}' +
    '.pisleam-cart-drawer-item{display:flex;gap:14px;padding:1rem 0;border-bottom:1px solid #eee}' +
    '.pisleam-cart-drawer-item:last-child{border-bottom:none}' +
    '.pisleam-cart-drawer-item-img{flex-shrink:0;width:80px;height:80px;border:1px dashed #ddd;border-radius:8px;overflow:hidden;background:#f8f8f8}' +
    '.pisleam-cart-drawer-item-img img{width:100%;height:100%;object-fit:cover}' +
    '.pisleam-cart-drawer-item-info{flex:1;min-width:0}' +
    '.pisleam-cart-drawer-vendor{margin:0 0 2px;font-size:.75rem;color:#888;text-transform:uppercase}' +
    '.pisleam-cart-drawer-name{display:block;font-weight:700;font-size:1rem;color:#1a1a1a;text-decoration:none;margin-bottom:4px}' +
    '.pisleam-cart-drawer-name:hover{color:#e11d48}' +
    '.pisleam-cart-drawer-details{margin:0 0 8px;font-size:.85rem;color:#666}' +
    '.pisleam-cart-drawer-qty-row{display:flex;align-items:center;justify-content:space-between;gap:10px}' +
    '.pisleam-cart-drawer-qty{display:flex;align-items:center;border:1px solid #ddd;border-radius:6px;overflow:hidden}' +
    '.pisleam-cart-drawer-qty button{width:32px;height:32px;border:none;background:#f5f5f5;cursor:pointer;font-size:1.2rem;line-height:1;color:#333}' +
    '.pisleam-cart-drawer-qty button:hover{background:#eee}' +
    '.pisleam-cart-drawer-qty-input{width:44px;height:32px;border:none;border-left:1px solid #ddd;border-right:1px solid #ddd;text-align:center;font-size:.95rem}' +
    '.pisleam-cart-drawer-remove{background:none;border:none;cursor:pointer;padding:4px;color:#888}' +
    '.pisleam-cart-drawer-remove:hover{color:#c00}' +
    '.pisleam-cart-drawer-remove svg{display:block}' +
    '.pisleam-cart-drawer-options{display:flex;gap:12px;padding:0 1.5rem 1rem;flex-wrap:wrap}' +
    '.pisleam-cart-drawer-opt{display:flex;align-items:center;gap:6px;background:none;border:1px solid #ddd;padding:8px 12px;border-radius:8px;cursor:pointer;font-size:.9rem;color:#555}' +
    '.pisleam-cart-drawer-opt:hover{background:#f8f8f8}' +
    '.pisleam-cart-drawer-opt-icon{font-size:1rem}' +
    '.pisleam-cart-drawer-footer{padding:1.25rem 1.5rem;border-top:1px solid #eee;display:flex;flex-direction:column;gap:12px}' +
    '.pisleam-cart-drawer-subtotal{display:flex;justify-content:space-between;font-weight:700;font-size:1.1rem}' +
    '.pisleam-cart-drawer-tax-note{margin:0;font-size:.8rem;color:#888}' +
    '.pisleam-cart-drawer-btn{display:block;text-align:center;padding:14px;color:#fff;text-decoration:none;border-radius:10px;font-weight:600;font-size:1rem;border:none;cursor:pointer}' +
    '.pisleam-cart-drawer-view{background:#8b4512;color:#fff}' +
    '.pisleam-cart-drawer-view:hover{background:#6d3610;color:#fff}' +
    '.pisleam-cart-drawer-checkout{background:#e11d48;color:#fff}' +
    '.pisleam-cart-drawer-checkout:hover{background:#be1239;color:#fff}' +
    '.pisleam-cart-count-badge{position:absolute;top:-4px;right:-6px;min-width:18px;height:18px;background:#2d5a27;color:#fff;font-size:11px;font-weight:700;border-radius:50%;display:flex;align-items:center;justify-content:center;padding:0 4px}' +
    '.pisleam-cart-count-badge.count-zero{opacity:0;visibility:hidden}' +
    '.header__icon--cart .icon-with-count{position:relative;display:inline-flex}';
  document.head.appendChild(style);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

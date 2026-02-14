/**
 * Script de navigation pour relier toutes les pages
 * Ce script met à jour automatiquement les liens de navigation dans le header
 */

(function() {
  'use strict';
  
  // Configuration des pages
  const pages = {
    home: 'home.html',
    products: 'product.html', // ou une page de collection
    product: 'product.html',
    panier: 'panier.html',
    cart: 'panier.html',
    profil: 'profil.html',
    account: 'profil.html',
    contact: 'contact.html',
    blog: 'blog.html',
    about: 'aboutUS.html',
    aboutUS: 'aboutUS.html',
    recherche: 'recherche.html',
    search: 'recherche.html',
    like: 'like.html',
    wishlist: 'like.html',
    signup: 'signup.html'
  };
  
  // Fonction pour obtenir le chemin relatif correct
  function getPagePath(pageName) {
    const currentPath = window.location.pathname;
    const isInPagesFolder = currentPath.includes('/pages/');
    
    if (isInPagesFolder) {
      return pages[pageName] || pageName;
    } else {
      return `pages/${pages[pageName] || pageName}`;
    }
  }
  
  // Fonction pour mettre à jour les liens
  function updateNavigationLinks() {
    // Mettre à jour les liens dans le header
    const headerLinks = document.querySelectorAll('header a[href], .header__menu a[href], nav a[href], .header__inline-menu a[href], #AccessibleNav a[href], ul.dt-nav a[href]');
    
    headerLinks.forEach(link => {
      const href = link.getAttribute('href');
      const linkText = (link.textContent || '').trim().toLowerCase();
      
      if (!href) return;
      
      // Ignorer les liens externes, les ancres, et les liens déjà corrects
      if (href.startsWith('http') || href.startsWith('#') || href.startsWith('javascript:') || href.startsWith('mailto:')) {
        return;
      }
      
      // Détecter par texte si le href n'est pas informatif
      if (linkText === 'home' || linkText === 'accueil' || href === '/' || href === '/index' || href.includes('/home')) {
        link.setAttribute('href', getPagePath('home'));
      } else if (linkText === 'shop' || linkText === 'boutique' || linkText === 'products' || linkText === 'produits' || 
                 href.includes('/collections') || (href.includes('/products') && !href.includes('/products/')) || 
                 href.includes('/shop') || href.toLowerCase().includes('shop')) {
        // Page de liste des produits (shop, collections, products)
        link.setAttribute('href', getPagePath('products'));
      } else if (href.includes('/products/')) {
        // Page de détail produit - garder le slug du produit
        const productSlug = href.split('/products/')[1];
        link.setAttribute('href', `${getPagePath('product')}?id=${productSlug}`);
      } else if (linkText === 'blog' || linkText === 'actualités' || href.includes('/blog')) {
        link.setAttribute('href', getPagePath('blog'));
      } else if (linkText === 'about' || linkText === 'à propos' || linkText === 'about us' || 
                 href.includes('/pages/about') || href.includes('/about')) {
        link.setAttribute('href', getPagePath('aboutUS'));
      } else if (linkText === 'contact' || href.includes('/contact')) {
        link.setAttribute('href', getPagePath('contact'));
      } else if (linkText === 'cart' || linkText === 'panier' || href.includes('/cart')) {
        link.setAttribute('href', getPagePath('panier'));
      } else if (linkText === 'account' || linkText === 'compte' || linkText === 'profile' || linkText === 'profil' ||
                 href.includes('/account') || href.includes('/profile')) {
        // Vérifier si l'utilisateur est connecté
        const userId = localStorage.getItem('userId');
        const isAuthenticated = localStorage.getItem('isAuthenticated');
        if (userId && isAuthenticated === 'true') {
          link.setAttribute('href', 'account.html');
        } else {
          link.setAttribute('href', 'profil.html');
        }
      } else if (linkText === 'wishlist' || linkText === 'favoris' || linkText === 'like' ||
                 href.includes('/pages/wishlist') || href.includes('/wishlist')) {
        link.setAttribute('href', getPagePath('like'));
      } else if (linkText === 'search' || linkText === 'recherche' || href.includes('/search')) {
        link.setAttribute('href', getPagePath('recherche'));
      } else if (href.includes('/account/login') || href.includes('/login')) {
        // Garder le lien de login tel quel ou rediriger vers signup
        // link.setAttribute('href', getPagePath('signup'));
      }
    });
    
    // Mettre à jour les liens dans le footer si nécessaire
    const footerLinks = document.querySelectorAll('footer a[href]');
    footerLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('#') || href.startsWith('javascript:')) {
        return;
      }
      
      if (href === '/' || href.includes('/home')) {
        link.setAttribute('href', getPagePath('home'));
      } else if (href.includes('/contact')) {
        link.setAttribute('href', getPagePath('contact'));
      } else if (href.includes('/pages/about') || href.includes('/about')) {
        link.setAttribute('href', getPagePath('aboutUS'));
      } else if (href.includes('/blog')) {
        link.setAttribute('href', getPagePath('blog'));
      }
    });
    
    // Mettre à jour le logo pour pointer vers la page d'accueil
    const logos = document.querySelectorAll('.header__heading-logo a[href], .site-header__logo a[href], a[href="/"]');
    logos.forEach(logo => {
      const href = logo.getAttribute('href');
      if (href === '/' || href === '') {
        logo.setAttribute('href', getPagePath('home'));
      }
    });
  }
  
  // Fonction pour mettre à jour les liens de produits dans les grilles
  function updateProductLinks() {
    const productLinks = document.querySelectorAll('a[href*="/products/"]');
    productLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href && href.includes('/products/')) {
        const productSlug = href.split('/products/')[1].split('?')[0];
        link.setAttribute('href', `${getPagePath('product')}?id=${productSlug}`);
      }
    });
  }
  
  // Exécuter au chargement de la page
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      setTimeout(() => {
        updateNavigationLinks();
        updateProductLinks();
      }, 500);
    });
  } else {
    setTimeout(() => {
      updateNavigationLinks();
      updateProductLinks();
    }, 500);
  }
  
  // Observer les changements du DOM (pour les pages dynamiques)
  const observer = new MutationObserver(function(mutations) {
    updateNavigationLinks();
    updateProductLinks();
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
  
  console.log('✅ Navigation mise à jour pour toutes les pages');
})();


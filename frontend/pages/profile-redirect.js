/**
 * Script pour gérer la redirection du profil selon l'état de connexion
 * Si l'utilisateur est connecté, redirige vers account.html
 * Sinon, redirige vers profil.html
 */

(function() {
  'use strict';
  
  // Fonction pour vérifier si l'utilisateur est connecté
  function isUserLoggedIn() {
    const userId = localStorage.getItem('userId');
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    return userId && isAuthenticated === 'true';
  }
  
  // Fonction pour gérer le clic sur les liens de profil/account
  function handleProfileClick(event) {
    const link = event.currentTarget;
    const href = link.getAttribute('href');
    
    // Vérifier si c'est un lien vers account/profile
    if (href && (href.includes('/account') || href.includes('/profile') || href.includes('profil.html') || href.includes('account.html'))) {
      event.preventDefault();
      event.stopPropagation();
      
      if (isUserLoggedIn()) {
        // Utilisateur connecté -> rediriger vers account.html
        window.location.href = 'account.html';
      } else {
        // Utilisateur non connecté -> rediriger vers profil.html
        window.location.href = 'profil.html';
      }
      return false;
    }
  }
  
  // Fonction pour mettre à jour tous les liens de profil
  function updateProfileLinks() {
    // Sélectionner tous les liens de profil/account dans le header
    const profileLinks = document.querySelectorAll(
      'a[href*="/account"], ' +
      'a[href*="/profile"], ' +
      'a[href*="profil.html"], ' +
      'a[href*="account.html"], ' +
      '.header__icon--account, ' +
      '.menu-drawer__account, ' +
      'a.header__icon[href*="account"], ' +
      'a.header__icon[href*="profile"], ' +
      'a[class*="account"]'
    );
    
    profileLinks.forEach(link => {
      // Retirer les anciens écouteurs pour éviter les doublons
      link.removeEventListener('click', handleProfileClick);
      // Ajouter le nouvel écouteur
      link.addEventListener('click', handleProfileClick);
      
      // Mettre à jour le href pour éviter les problèmes de navigation
      const href = link.getAttribute('href');
      if (href && (href.includes('/account') || href.includes('/profile') || href.includes('profil.html') || href.includes('account.html'))) {
        // Toujours mettre à jour le href selon l'état de connexion
        if (isUserLoggedIn()) {
          link.setAttribute('href', 'account.html');
        } else {
          link.setAttribute('href', 'profil.html');
        }
      }
    });
  }
  
  // Exécuter au chargement de la page (après navigation.js)
  function initProfileRedirect() {
    // Attendre un peu plus longtemps pour que navigation.js termine
    setTimeout(() => {
      updateProfileLinks();
      // Vérifier à nouveau après un court délai pour s'assurer que les liens sont bien mis à jour
      setTimeout(() => {
        updateProfileLinks();
      }, 1000);
    }, 1000);
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      initProfileRedirect();
    });
  } else {
    initProfileRedirect();
  }
  
  // Observer les changements du DOM (pour les pages dynamiques)
  const observer = new MutationObserver(function(mutations) {
    // Vérifier si des liens ont été ajoutés ou modifiés
    let shouldUpdate = false;
    mutations.forEach(mutation => {
      if (mutation.addedNodes.length > 0 || mutation.type === 'attributes') {
        shouldUpdate = true;
      }
    });
    if (shouldUpdate) {
      setTimeout(() => {
        updateProfileLinks();
      }, 100);
    }
  });
  
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['href']
  });
  
  // Vérifier aussi lors des changements de localStorage (déconnexion)
  const originalSetItem = localStorage.setItem;
  const originalRemoveItem = localStorage.removeItem;
  
  localStorage.setItem = function(...args) {
    originalSetItem.apply(this, args);
    if (args[0] === 'userId' || args[0] === 'isAuthenticated') {
      setTimeout(() => updateProfileLinks(), 100);
    }
  };
  
  localStorage.removeItem = function(...args) {
    originalRemoveItem.apply(this, args);
    if (args[0] === 'userId' || args[0] === 'isAuthenticated') {
      setTimeout(() => updateProfileLinks(), 100);
    }
  };
  
  console.log('✅ Redirection de profil configurée');
})();


# Système de Navigation entre les Pages

## 📋 Vue d'ensemble

Un système de navigation automatique a été mis en place pour relier toutes les pages HTML du dossier `pages/`.

## 🔧 Fonctionnement

Le script `navigation.js` est inclus dans toutes les pages et met automatiquement à jour les liens de navigation pour pointer vers les pages locales.

## 📄 Pages disponibles

- **home.html** - Page d'accueil
- **product.html** - Page de liste des produits / collection
- **product.html?id=xxx** - Page de détail d'un produit
- **panier.html** - Page du panier
- **profil.html** - Page de profil utilisateur
- **contact.html** - Page de contact
- **blog.html** - Page du blog
- **aboutUS.html** - Page À propos
- **recherche.html** - Page de recherche
- **like.html** - Page de wishlist/favoris
- **signup** - Page d'inscription

## 🔗 Mappings automatiques

Le script convertit automatiquement les liens Shopify vers les pages locales :

| Lien Shopify | Page Locale |
|--------------|-------------|
| `/` ou `/home` | `home.html` |
| `/collections` ou `/products` | `product.html` |
| `/products/xxx` | `product.html?id=xxx` |
| `/cart` | `panier.html` |
| `/account` ou `/profile` | `profil.html` |
| `/contact` | `contact.html` |
| `/blog` | `blog.html` |
| `/pages/about` ou `/about` | `aboutUS.html` |
| `/pages/wishlist` ou `/wishlist` | `like.html` |
| `/search` | `recherche.html` |

## ✅ Pages mises à jour

Toutes les pages suivantes ont été mises à jour avec le script de navigation :
- ✅ home.html
- ✅ product.html
- ✅ panier.html
- ✅ profil.html
- ✅ contact.html
- ✅ blog.html
- ✅ aboutUS.html
- ✅ recherche.html
- ✅ like.html
- ✅ signup

## 🚀 Utilisation

Le script fonctionne automatiquement. Il :
1. Détecte tous les liens dans le header et le footer
2. Convertit les liens Shopify vers les pages locales
3. Met à jour les liens de produits pour inclure l'ID
4. Conserve les liens externes, ancres et liens JavaScript intacts

## 📝 Notes

- Le script utilise un `MutationObserver` pour détecter les changements dynamiques du DOM
- Les liens sont mis à jour automatiquement au chargement de la page
- Le script gère les chemins relatifs correctement selon l'emplacement de la page





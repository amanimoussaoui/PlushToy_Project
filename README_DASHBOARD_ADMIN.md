# Dashboard Admin - Système de Gestion des Produits

## 📋 Résumé

Ce système permet à un utilisateur admin (identifié par le prénom "admin") d'accéder à un dashboard pour créer et gérer des produits dans Shopify depuis la page account.

## ✅ Ce qui a été implémenté

### 1. **Template Account (Shopify)**
- ✅ Modification de `templates/customers/account.liquid`
- ✅ Affichage conditionnel du bouton "Dashboard" uniquement pour l'admin
- ✅ Vérification basée sur le prénom (first_name) = "admin"

### 2. **Page Dashboard (Shopify)**
- ✅ Création de `templates/page.dashboard.liquid`
- ✅ Formulaire complet de création de produits
- ✅ Affichage de la liste des produits existants
- ✅ Protection : redirection automatique si l'utilisateur n'est pas admin

### 3. **Backend API (Spring Boot)**
- ✅ `ProductController` - Endpoints REST pour créer et lister les produits
- ✅ `ShopifyService` - Service pour interagir avec l'API Shopify Admin
- ✅ `ProductRequest` - DTO pour les données de produit
- ✅ Configuration CORS pour permettre les requêtes depuis Shopify

### 4. **Documentation**
- ✅ Instructions détaillées de configuration (`SETUP_INSTRUCTIONS.md`)
- ✅ Instructions d'intégration (`INTEGRATION_INSTRUCTIONS.md`)

## 🚀 Fonctionnalités

### Pour l'Admin (prénom = "admin")
1. **Page Account** : Le bouton "Dashboard" apparaît sous "My Order"
2. **Page Dashboard** : 
   - Formulaire de création de produits avec tous les champs nécessaires
   - Liste des produits existants
   - Interface moderne et responsive

### Pour les autres utilisateurs
- Le bouton Dashboard n'apparaît pas
- Accès normal à la page account

## 📁 Structure des fichiers

```
PiSLEAM/
├── Backend/
│   └── src/main/java/esprit/tn/backend/
│       ├── controller/
│       │   └── ProductController.java          # API REST pour les produits
│       ├── service/
│       │   └── ShopifyService.java              # Service Shopify API
│       └── dto/
│           └── ProductRequest.java               # DTO pour les produits
│
└── shopify-theme/
    ├── templates/
    │   ├── customers/
    │   │   └── account.liquid                    # Template account modifié
    │   └── page.dashboard.liquid                 # Template dashboard
    ├── snippets/
    │   └── account-dashboard-button.liquid       # Snippet réutilisable
    └── SETUP_INSTRUCTIONS.md                     # Instructions complètes
```

## 🔧 Configuration requise

### 1. Shopify
- Compte admin avec prénom = "admin"
- App privée créée avec permissions `write_products` et `read_products`
- Token d'accès Admin API

### 2. Backend
- Spring Boot 3.2.0
- Java 17
- PostgreSQL (ou H2 pour développement)
- Configuration dans `application.properties`

## 📝 Prochaines étapes

1. **Créer le compte admin dans Shopify** avec prénom = "admin"
2. **Créer une App privée** dans Shopify et récupérer le token
3. **Configurer le backend** avec le token Shopify
4. **Uploader les templates** dans votre thème Shopify
5. **Créer la page Dashboard** dans Shopify Admin
6. **Tester** en se connectant avec le compte admin

## 🔒 Sécurité

- ✅ Vérification côté serveur (template Liquid)
- ✅ Redirection automatique si non-admin
- ✅ Token Shopify stocké côté serveur uniquement
- ⚠️ **Important** : Ne jamais exposer le token Shopify côté client

## 📚 Documentation

Consultez `shopify-theme/SETUP_INSTRUCTIONS.md` pour les instructions détaillées de configuration.

## 🐛 Dépannage

### Le bouton Dashboard n'apparaît pas
- Vérifiez que le prénom du client est exactement "admin" (minuscules)
- Vérifiez que le template account.liquid contient le code de vérification

### Erreur lors de la création de produit
- Vérifiez que le backend est démarré (port 8081)
- Vérifiez le token Shopify dans `application.properties`
- Vérifiez les permissions de l'app Shopify

### Erreur CORS
- Vérifiez `spring.web.cors.allowed-origins` dans `application.properties`
- Ajoutez l'URL de votre store Shopify si nécessaire





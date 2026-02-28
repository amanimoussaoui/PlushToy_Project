# Gestion des Produits - CRUD Dashboard

## 📋 Vue d'ensemble

Une page "Products" a été ajoutée au dashboard avec un formulaire CRUD complet pour créer et gérer des produits Shopify.

## ✅ Fonctionnalités implémentées

### 1. Menu Sidebar
- ✅ Ajout de "Products" dans le menu de navigation
- ✅ Icône Package pour identifier la section

### 2. Page Products
- ✅ Formulaire de création/édition de produits
- ✅ Liste des produits existants
- ✅ Champs du formulaire :
  - **Name** (Nom) - Requis
  - **Regular price** (Prix régulier) - Requis
  - **Weight** (Poids) - Optionnel
  - **Color** (Couleur) - Optionnel
  - **Material** (Matériau) - Optionnel
  - **Description** - Optionnel

### 3. Backend API
- ✅ Endpoint `POST /api/products/create` - Créer un produit
- ✅ Endpoint `GET /api/products/list` - Lister les produits
- ✅ Intégration avec l'API Shopify Admin
- ✅ Gestion des champs weight, color, material

### 4. Synchronisation Shopify
- ✅ Les produits créés sont ajoutés dans Shopify
- ✅ Apparaissent automatiquement sur `https://toytime-theme.myshopify.com/products`
- ✅ Les tags incluent Color et Material pour faciliter la recherche

## 🚀 Utilisation

### 1. Démarrer le Dashboard

```bash
cd dashboard
npm run dev:win  # Pour Windows
# ou
tsx server/index.ts
```

### 2. Accéder à la page Products

1. Ouvrez le dashboard sur `http://localhost:3000`
2. Cliquez sur "Products" dans le menu sidebar
3. Cliquez sur "Ajouter un produit"

### 3. Créer un produit

Remplissez le formulaire :
- **Nom** : Ex: "Teddy Bear"
- **Prix régulier** : Ex: "29.99"
- **Poids** : Ex: "0.5 kg"
- **Couleur** : Ex: "Rouge"
- **Matériau** : Ex: "Coton"
- **Description** : Description du produit

Cliquez sur "Créer" → Le produit est ajouté dans Shopify.

### 4. Vérifier dans Shopify

1. Allez sur `https://toytime-theme.myshopify.com/products`
2. Le nouveau produit devrait apparaître dans la liste

## 🔧 Configuration

### Configuration Shopify API

Dans `Backend/src/main/resources/application.properties` :

```properties
shopify.store.url=https://toytime-theme.myshopify.com
shopify.access.token=VOTRE_ADMIN_API_ACCESS_TOKEN
```

### Obtenir le token Shopify

1. Shopify Admin > Settings > Apps and sales channels
2. Develop apps > Create an app
3. Configurez les permissions : `write_products`, `read_products`
4. Install app et copiez le Admin API access token

## 📝 Structure des données

### ProductRequest (Backend)

```java
{
  "title": "Teddy Bear",
  "description": "Description...",
  "price": "29.99",
  "weight": "0.5 kg",
  "color": "Rouge",
  "material": "Coton",
  "tags": ["Color: Rouge", "Material: Coton"],
  "type": "Product",
  "vendor": "ToyTime"
}
```

### Produit Shopify créé

Le produit est créé dans Shopify avec :
- **Title** : Nom du produit
- **Price** : Prix régulier
- **Weight** : Poids en grammes (converti automatiquement)
- **Tags** : Inclut "Color: ..." et "Material: ..."
- **Vendor** : "ToyTime"
- **Product Type** : "Product"

## 🐛 Dépannage

### Le produit n'apparaît pas dans Shopify

1. **Vérifier le token Shopify** :
   - Vérifiez que `shopify.access.token` est configuré
   - Vérifiez que le token a les permissions `write_products`

2. **Vérifier les logs du backend** :
   - Regardez les logs pour voir les erreurs
   - Vérifiez que l'API Shopify répond correctement

3. **Tester l'API directement** :
   ```bash
   curl -X POST http://localhost:8081/api/products/create \
     -H "Content-Type: application/json" \
     -d '{
       "title": "Test Product",
       "price": "10.00",
       "weight": "0.3 kg",
       "color": "Blue",
       "material": "Cotton"
     }'
   ```

### Erreur lors de la création

1. Vérifiez que le backend est démarré
2. Vérifiez la configuration CORS
3. Vérifiez les logs dans la console du navigateur (F12)

## 📁 Fichiers modifiés/créés

### Dashboard
- `dashboard/client/src/pages/products.tsx` - Page Products avec formulaire CRUD
- `dashboard/client/src/components/layout/sidebar.tsx` - Menu mis à jour
- `dashboard/client/src/App.tsx` - Route `/products` ajoutée

### Backend
- `Backend/src/main/java/esprit/tn/backend/dto/ProductRequest.java` - Champs weight, color, material ajoutés
- `Backend/src/main/java/esprit/tn/backend/service/ShopifyService.java` - Gestion des nouveaux champs
- `Backend/src/main/java/esprit/tn/backend/controller/ProductController.java` - Logs de debug ajoutés

## ✅ Checklist

- [ ] Dashboard démarré sur `http://localhost:3000`
- [ ] Backend démarré sur `http://localhost:8081`
- [ ] Token Shopify configuré dans `application.properties`
- [ ] Page Products accessible dans le dashboard
- [ ] Produit créé avec succès
- [ ] Produit visible sur `https://toytime-theme.myshopify.com/products`

## 🎯 Test

1. Ouvrez le dashboard → Cliquez sur "Products"
2. Cliquez sur "Ajouter un produit"
3. Remplissez le formulaire :
   - Nom: "Teddy Bear"
   - Prix: "29.99"
   - Poids: "0.5"
   - Couleur: "Rouge"
   - Matériau: "Coton"
4. Cliquez sur "Créer"
5. Vérifiez dans Shopify que le produit apparaît





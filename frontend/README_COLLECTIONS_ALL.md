# Page Collections All - Affichage des Produits

## 📋 Vue d'ensemble

La page `frontend/collections/all.html` affiche les produits depuis votre base de données PostgreSQL (`safechild_db` → table `products`). Les produits créés dans le dashboard sont automatiquement visibles sur cette page.

## ✅ Fonctionnement

### Flux de données

```
Dashboard → Créer un produit
    ↓
Backend API: POST /api/products/create
    ↓
Base de données PostgreSQL (safechild_db)
    ↓
Table: products
    ↓
Page /collections/all.html
    ↓
JavaScript: fetch('http://localhost:8081/api/products/list')
    ↓
Backend API: GET /api/products/list
    ↓
Affichage des produits sur la page
```

## 🚀 Utilisation

### 1. Démarrer le Backend

Le backend doit être démarré pour que la page puisse charger les produits :

```bash
cd Backend
mvn spring-boot:run
```

Le backend doit être accessible sur `http://localhost:8081`

### 2. Ouvrir la page

Ouvrez `frontend/collections/all.html` dans votre navigateur :
- Double-cliquez sur le fichier
- Ou servez-le via un serveur web local
- Ou accédez-y via votre site web : `https://toytime-theme.myshopify.com/collections/all`

### 3. Vérifier les produits

1. Créez des produits dans le dashboard (`http://localhost:3000/products`)
2. Ouvrez `frontend/collections/all.html` dans votre navigateur
3. Les produits devraient s'afficher automatiquement

## 🔧 Configuration

### Changer l'URL de l'API

Si votre backend tourne sur un autre port ou URL, modifiez dans `all.html` (ligne ~200) :

```javascript
const API_BASE_URL = 'http://localhost:8081/api';
```

### Intégrer dans votre site

Si votre site utilise un système de routing, vous pouvez :
1. Copier le contenu de `all.html` dans votre page existante
2. Ou inclure le script dans votre page actuelle
3. Ou utiliser `all.html` comme page principale

## 📝 Fonctionnement

1. La page charge automatiquement les produits depuis l'API
2. Les produits sont affichés dans une grille responsive
3. Les images, prix, nom, vendor sont affichés
4. Gestion des erreurs (backend non disponible, pas de produits, etc.)
5. Rechargement automatique toutes les 30 secondes

## 🐛 Dépannage

### Les produits ne s'affichent pas

1. **Vérifier le backend** :
   - Le backend doit être démarré
   - Testez : `http://localhost:8081/api/products/list`

2. **Vérifier la console** :
   - Ouvrez F12 → Console
   - Regardez les messages de débogage (🔄, 📡, 📦, ✅)

3. **Vérifier les produits** :
   - Créez un produit dans le dashboard
   - Vérifiez dans la base de données : `SELECT * FROM products;`

### Erreur CORS

Si vous avez des erreurs CORS, vérifiez que le backend autorise les requêtes. Dans `ProductController.java` :

```java
@CrossOrigin(origins = "*")
```

### Les images ne s'affichent pas

1. Vérifiez que les images sont uploadées dans `Backend/uploads/`
2. Vérifiez que `WebConfig.java` sert les fichiers correctement
3. Vérifiez l'URL de l'image dans la console

## ✅ Checklist

- [ ] Backend démarré sur `http://localhost:8081`
- [ ] Produits créés dans le dashboard
- [ ] Page `frontend/collections/all.html` accessible
- [ ] Produits visibles sur la page

## 🎯 Test

1. Créez un produit dans le dashboard avec une image
2. Ouvrez `frontend/collections/all.html` dans votre navigateur
3. Le produit devrait apparaître dans la grille

## 📚 Note importante

**Tout est stocké localement** :
- ✅ Base de données PostgreSQL (`safechild_db`)
- ✅ Images dans `Backend/uploads/`
- ✅ Aucune dépendance à Shopify ou services externes

Les produits créés dans le dashboard sont immédiatement disponibles sur la page `/collections/all` ! 🎉





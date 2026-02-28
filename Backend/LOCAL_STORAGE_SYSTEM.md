# Système de Stockage Local - Documentation

## 📋 Vue d'ensemble

Le système utilise maintenant **uniquement votre base de données PostgreSQL (`safechild_db`)** pour stocker tous les données :
- ✅ **Users** : Table `users` (déjà existante)
- ✅ **Products** : Table `products` (créée automatiquement par Hibernate)

**Aucune dépendance à Shopify** - Tout est stocké localement.

## ✅ Composants créés

### 1. Modèle Product (JPA)

**Fichier** : `Backend/src/main/java/esprit/tn/backend/model/Product.java`

**Table** : `products` (créée automatiquement par Hibernate)

**Champs** :
- `id` (Long, Primary Key, Auto-increment)
- `name` (String, NOT NULL) - Nom du produit
- `regular_price` (String, NOT NULL) - Prix régulier
- `weight` (String) - Poids
- `color` (String) - Couleur
- `material` (String) - Matériau
- `description` (TEXT) - Description
- `created_at` (LocalDateTime) - Date de création
- `updated_at` (LocalDateTime) - Date de mise à jour

### 2. Repository ProductRepository

**Fichier** : `Backend/src/main/java/esprit/tn/backend/repository/ProductRepository.java`

**Méthodes disponibles** :
- `findAll()` - Tous les produits
- `findById(Long id)` - Produit par ID
- `findByNameContainingIgnoreCase(String name)` - Recherche par nom
- `findByColor(String color)` - Produits par couleur
- `findByMaterial(String material)` - Produits par matériau
- `save(Product product)` - Sauvegarder un produit
- `deleteById(Long id)` - Supprimer un produit

### 3. Service ProductService

**Fichier** : `Backend/src/main/java/esprit/tn/backend/service/ProductService.java`

**Méthodes** :
- `createProduct(ProductRequest)` - Créer un produit
- `getAllProducts()` - Récupérer tous les produits
- `getProductById(Long id)` - Récupérer un produit par ID
- `updateProduct(Long id, ProductRequest)` - Mettre à jour un produit
- `deleteProduct(Long id)` - Supprimer un produit
- `searchProducts(String searchTerm)` - Rechercher des produits

### 4. Controller ProductController

**Fichier** : `Backend/src/main/java/esprit/tn/backend/controller/ProductController.java`

**Endpoints** :
- `POST /api/products/create` - Créer un produit
- `GET /api/products/list` - Lister tous les produits
- `GET /api/products/{id}` - Récupérer un produit par ID
- `PUT /api/products/{id}` - Mettre à jour un produit
- `DELETE /api/products/{id}` - Supprimer un produit

## 🗄️ Structure de la base de données

### Table `users` (déjà existante)

```sql
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(255),
    last_name VARCHAR(255),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

### Table `products` (créée automatiquement par Hibernate)

```sql
CREATE TABLE products (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    regular_price VARCHAR(255) NOT NULL,
    weight VARCHAR(255),
    color VARCHAR(255),
    material VARCHAR(255),
    description TEXT,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

## 🚀 Utilisation

### 1. Démarrer le Backend

```bash
cd Backend
mvn spring-boot:run
```

Hibernate créera automatiquement la table `products` au démarrage (grâce à `spring.jpa.hibernate.ddl-auto=update`).

### 2. Créer un produit via l'API

```bash
curl -X POST http://localhost:8081/api/products/create \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Teddy Bear",
    "price": "29.99",
    "weight": "0.5 kg",
    "color": "Rouge",
    "material": "Coton",
    "description": "Un magnifique ours en peluche"
  }'
```

### 3. Lister les produits

```bash
curl http://localhost:8081/api/products/list
```

### 4. Utiliser le Dashboard

1. Ouvrez le dashboard sur `http://localhost:3000`
2. Cliquez sur "Products"
3. Créez des produits via le formulaire
4. Les produits sont stockés dans votre base de données `safechild_db`

## ✅ Vérification

### Vérifier que la table existe

```sql
-- Se connecter à PostgreSQL
psql -U postgres -d safechild_db

-- Vérifier que la table products existe
\dt products

-- Voir la structure
\d products

-- Lister les produits
SELECT * FROM products;
```

### Vérifier via l'API

```bash
# Lister tous les produits
curl http://localhost:8081/api/products/list

# Récupérer un produit par ID
curl http://localhost:8081/api/products/1
```

## 🔄 Flux complet

```
Dashboard (React)
    ↓
API Backend: POST /api/products/create
    ↓
ProductService.createProduct()
    ↓
ProductRepository.save()
    ↓
Base de données PostgreSQL (safechild_db)
    ↓
Table: products
```

## 📝 Avantages du stockage local

1. ✅ **Contrôle total** : Vous possédez toutes vos données
2. ✅ **Pas de dépendance externe** : Pas besoin de Shopify
3. ✅ **Performance** : Accès direct à la base de données
4. ✅ **Flexibilité** : Vous pouvez ajouter des champs facilement
5. ✅ **Historique** : Toutes les données sont conservées localement

## 🐛 Dépannage

### La table products n'est pas créée

1. Vérifiez que `spring.jpa.hibernate.ddl-auto=update` est dans `application.properties`
2. Redémarrez le backend
3. Vérifiez les logs pour voir si Hibernate crée la table

### Erreur lors de la création d'un produit

1. Vérifiez que la base de données est accessible
2. Vérifiez les logs du backend
3. Vérifiez que la table `products` existe :
   ```sql
   SELECT * FROM products;
   ```

## 📁 Fichiers créés/modifiés

### Nouveaux fichiers
- `Backend/src/main/java/esprit/tn/backend/model/Product.java`
- `Backend/src/main/java/esprit/tn/backend/repository/ProductRepository.java`
- `Backend/src/main/java/esprit/tn/backend/service/ProductService.java`

### Fichiers modifiés
- `Backend/src/main/java/esprit/tn/backend/controller/ProductController.java` - Utilise maintenant ProductService au lieu de ShopifyService
- `Backend/src/main/java/esprit/tn/backend/dto/ProductRequest.java` - Champs weight, color, material ajoutés

## ✅ Checklist

- [x] Modèle Product JPA créé
- [x] Repository ProductRepository créé
- [x] Service ProductService créé
- [x] Controller mis à jour pour utiliser le service local
- [x] Table `products` créée automatiquement par Hibernate
- [x] Aucune dépendance à Shopify

Tout est maintenant stocké localement dans votre base de données PostgreSQL ! 🎉





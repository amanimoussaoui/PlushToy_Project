# Guide d'Upload d'Images - Produits

## 📋 Vue d'ensemble

Le système permet maintenant d'uploader des images depuis votre PC lors de la création ou modification d'un produit.

## ✅ Fonctionnalités

### 1. Upload d'Image
- ✅ Champ file input dans le formulaire
- ✅ Preview de l'image avant upload
- ✅ Validation du type de fichier (images uniquement)
- ✅ Stockage dans le dossier `uploads/`
- ✅ Génération de noms de fichiers uniques (UUID)

### 2. Stockage
- **Dossier** : `Backend/uploads/` (créé automatiquement)
- **URL d'accès** : `http://localhost:8081/uploads/{filename}`
- **Base de données** : Le chemin est stocké dans `products.image_path`

### 3. Affichage
- ✅ Preview dans le formulaire
- ✅ Miniature dans la liste des produits
- ✅ Image complète accessible via URL

## 🚀 Utilisation

### 1. Créer un produit avec image

1. Ouvrez le dashboard → "Products"
2. Cliquez sur "Ajouter un produit"
3. Remplissez le formulaire
4. Dans le champ "Image du produit", cliquez sur "Choisir un fichier"
5. Sélectionnez une image depuis votre PC
6. L'image apparaît en preview
7. Cliquez sur "Créer"
8. L'image est uploadée automatiquement

### 2. Modifier l'image d'un produit

1. Cliquez sur l'icône "Éditer" d'un produit
2. Le formulaire s'ouvre avec les données actuelles
3. Si une image existe, elle s'affiche en preview
4. Sélectionnez une nouvelle image si nécessaire
5. Cliquez sur "Mettre à jour"

## 📁 Structure des fichiers

### Backend

**Modèle Product** (`Backend/src/main/java/esprit/tn/backend/model/Product.java`)
- Champ `imagePath` (String) - Chemin de l'image

**Controller FileUploadController** (`Backend/src/main/java/esprit/tn/backend/controller/FileUploadController.java`)
- `POST /api/upload/image` - Uploader une image
- `DELETE /api/upload/image/{filename}` - Supprimer une image

**Configuration WebConfig** (`Backend/src/main/java/esprit/tn/backend/config/WebConfig.java`)
- Configure le serveur de fichiers statiques pour `/uploads/**`

### Frontend

**Page Products** (`dashboard/client/src/pages/products.tsx`)
- Input file pour sélectionner l'image
- Preview de l'image
- Upload automatique lors de la sauvegarde

## 🔧 Configuration

### application.properties

```properties
# Configuration des fichiers uploadés
spring.servlet.multipart.max-file-size=5MB
spring.servlet.multipart.max-request-size=5MB
file.upload-dir=uploads
```

### Dossier uploads

Le dossier `uploads/` est créé automatiquement dans le répertoire du backend :
```
Backend/
  └── uploads/
      ├── uuid1.jpg
      ├── uuid2.png
      └── ...
```

## 📝 API Endpoints

### Upload Image

```bash
POST /api/upload/image
Content-Type: multipart/form-data

Body:
  file: [fichier image]
```

**Réponse** :
```json
{
  "success": true,
  "message": "Image uploadée avec succès",
  "filename": "uuid-filename.jpg",
  "originalFilename": "mon-image.jpg",
  "url": "/uploads/uuid-filename.jpg",
  "path": "C:/.../uploads/uuid-filename.jpg"
}
```

### Créer un produit avec image

```bash
POST /api/products/create
Content-Type: application/json

{
  "title": "Teddy Bear",
  "price": "29.99",
  "imagePath": "/uploads/uuid-filename.jpg",
  ...
}
```

## 🐛 Dépannage

### L'image ne s'affiche pas

1. Vérifiez que le backend est démarré
2. Vérifiez que le dossier `uploads/` existe
3. Vérifiez l'URL : `http://localhost:8081/uploads/{filename}`
4. Vérifiez les logs du backend pour les erreurs

### Erreur lors de l'upload

1. Vérifiez la taille du fichier (max 5MB)
2. Vérifiez le type de fichier (doit être une image)
3. Vérifiez les permissions du dossier `uploads/`
4. Vérifiez les logs du backend

### L'image n'est pas sauvegardée dans la DB

1. Vérifiez que `imagePath` est bien envoyé dans la requête
2. Vérifiez les logs du backend
3. Vérifiez que la colonne `image_path` existe dans la table `products`

## ✅ Checklist

- [x] Modèle Product mis à jour avec `imagePath`
- [x] Endpoint d'upload créé
- [x] Configuration pour servir les fichiers statiques
- [x] Formulaire React avec input file
- [x] Preview de l'image
- [x] Upload automatique lors de la sauvegarde
- [x] Affichage dans la liste des produits

## 🎯 Test

1. Créez un produit avec une image
2. Vérifiez que l'image apparaît dans la liste
3. Éditez le produit et changez l'image
4. Vérifiez que la nouvelle image s'affiche

Tout est prêt pour uploader des images ! 🎉





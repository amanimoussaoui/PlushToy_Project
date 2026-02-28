# Instructions pour intégrer le contenu Shopify

## 📋 Si vous avez le HTML de la page Shopify

1. **Ouvrez** `frontend/collections/all.html`
2. **Remplacez** tout le contenu HTML/CSS par le contenu Shopify que vous avez copié
3. **IMPORTANT** : Gardez le script JavaScript à la fin qui charge les produits depuis l'API
4. **Assurez-vous** que le conteneur `#products-container` existe dans le HTML Shopify

## 🔧 Structure à conserver

Le script JavaScript doit rester à la fin du fichier :

```javascript
<script>
    // Script de chargement des produits depuis http://localhost:8081/api
    // ... (tout le code existant ...
</script>
```

## 📍 Conteneur des produits

Dans le HTML Shopify, trouvez la section qui affiche les produits et remplacez-la par :

```html
<div id="products-container" class="collection-products">
    <!-- Les produits seront chargés ici via JavaScript -->
</div>
```

## ✅ Vérification

Après l'intégration :
1. Ouvrez `http://127.0.0.1:5501/collections/all.html`
2. Vérifiez que le design ressemble à la page Shopify
3. Vérifiez que les produits s'affichent depuis votre base de données
4. Ouvrez la console (F12) pour voir les logs





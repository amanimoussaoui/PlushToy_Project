# Intégration Dashboard - Système Complet

## 📋 Résumé

Système complet pour afficher un bouton "Dashboard" dans la page account Shopify uniquement pour les utilisateurs admin, avec redirection vers le template dashboard.

## ✅ Ce qui a été implémenté

### 1. **Backend - Vérification Admin**
- ✅ Modification de `AuthController.java` pour retourner `isAdmin` dans la réponse de login
- ✅ Vérification basée sur le prénom (first_name) = "admin" (insensible à la casse)

### 2. **Frontend - Stockage Admin**
- ✅ Modification de `rive-login-modal.js` pour stocker `isAdmin` dans localStorage
- ✅ Modification de `password.html` pour stocker `isAdmin` dans localStorage
- ✅ Modification de `integrate-rive-to-existing-login.js` pour stocker `isAdmin` dans localStorage
- ✅ Modification de `add-rive-to-step-into-style.js` pour stocker `isAdmin` dans localStorage

### 3. **Shopify - Template Account**
- ✅ Modification de `templates/customers/account.liquid` avec script JavaScript
- ✅ Script qui vérifie `localStorage.getItem('isAdmin')`
- ✅ Affichage conditionnel du bouton "Dashboard" si admin
- ✅ Insertion du bouton après "My Order"

### 4. **Documentation**
- ✅ `CONFIGURATION_DASHBOARD.md` - Instructions de configuration
- ✅ `README_INTEGRATION_DASHBOARD.md` - Ce fichier

## 🔄 Flux de fonctionnement

1. **Login** → L'utilisateur se connecte via le frontend
2. **Backend** → Vérifie si le prénom est "admin" et retourne `isAdmin: true/false`
3. **Frontend** → Stocke `isAdmin` dans `localStorage`
4. **Page Account** → Le script vérifie `localStorage` et affiche le bouton si admin
5. **Clic sur Dashboard** → Redirige vers le dashboard

## 📁 Fichiers modifiés/créés

### Backend
```
Backend/src/main/java/esprit/tn/backend/controller/AuthController.java
```

### Frontend
```
frontend/rive-login-modal.js
frontend/password.html
frontend/integrate-rive-to-existing-login.js
frontend/add-rive-to-step-into-style.js
```

### Shopify Theme
```
shopify-theme/templates/customers/account.liquid
shopify-theme/assets/account-dashboard-button.js (fichier optionnel)
shopify-theme/CONFIGURATION_DASHBOARD.md
```

## 🚀 Utilisation

### 1. Créer un compte admin

Dans votre base de données ou via l'API, créez un utilisateur avec :
- **first_name**: `admin` (en minuscules)
- **email**: votre email
- **password**: votre mot de passe

### 2. Se connecter

1. Utilisez n'importe quel formulaire de login du frontend
2. Connectez-vous avec le compte admin
3. Vérifiez dans la console : `localStorage.getItem('isAdmin')` doit être `'true'`

### 3. Accéder au Dashboard

1. Allez sur `https://toytime-theme.myshopify.com/account`
2. Le bouton "Dashboard" apparaît sous "My Order"
3. Cliquez sur le bouton pour accéder au dashboard

## ⚙️ Configuration

### URL du Dashboard

Dans `shopify-theme/templates/customers/account.liquid`, modifiez l'URL du dashboard :

```javascript
// Option 1: Local (développement)
dashboardLink.href = 'http://localhost:3000';

// Option 2: Sous-domaine
dashboardLink.href = 'https://dashboard.votredomaine.com';

// Option 3: Chemin relatif
dashboardLink.href = '/dashboard';
```

### Démarrer le Dashboard

```bash
cd dashboard
npm install
npm run dev  # Pour le développement (port 3000)
# ou
npm run build && npm start  # Pour la production
```

## 🔍 Test

### Vérifier que tout fonctionne

1. **Test du login admin** :
   ```javascript
   // Dans la console du navigateur après login
   console.log(localStorage.getItem('isAdmin')); // Doit afficher 'true'
   ```

2. **Test de la page account** :
   - Allez sur `/account`
   - Le bouton "Dashboard" doit être visible
   - Cliquez dessus pour vérifier la redirection

3. **Test avec un utilisateur non-admin** :
   - Connectez-vous avec un compte normal
   - Allez sur `/account`
   - Le bouton "Dashboard" ne doit PAS être visible

## 🐛 Dépannage

### Le bouton Dashboard n'apparaît pas

1. Vérifiez `localStorage.getItem('isAdmin')` dans la console
2. Vérifiez que le script dans `account.liquid` est chargé
3. Vérifiez que le menu de navigation existe (`.account-nav ul`)
4. Vérifiez la console pour les erreurs JavaScript

### Erreur lors du login

1. Vérifiez que le backend est démarré (port 8081)
2. Vérifiez l'URL de l'API dans les scripts
3. Vérifiez la configuration CORS

### Le dashboard ne se charge pas

1. Vérifiez que le serveur du dashboard est démarré
2. Vérifiez l'URL dans `account.liquid`
3. Vérifiez les CORS si le dashboard est sur un autre domaine

## 📝 Notes importantes

- Le système vérifie uniquement le **prénom** (first_name) pour déterminer si l'utilisateur est admin
- Assurez-vous que seul le compte admin a le prénom "admin"
- L'information `isAdmin` est stockée dans `localStorage` et persiste jusqu'à la déconnexion
- Pour déconnecter, vous pouvez appeler `localStorage.removeItem('isAdmin')`

## 🔐 Sécurité

⚠️ **Important** : Cette implémentation utilise `localStorage` côté client. Pour une sécurité renforcée en production, considérez :

1. Utiliser des tokens JWT avec vérification côté serveur
2. Implémenter une vérification côté serveur pour chaque requête
3. Utiliser des sessions sécurisées au lieu de localStorage

Pour l'instant, cette solution fonctionne pour un prototype/développement.





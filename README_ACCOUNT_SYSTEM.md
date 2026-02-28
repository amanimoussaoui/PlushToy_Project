# Système de Compte Personnalisé - Documentation

## 📋 Vue d'ensemble

Ce système permet de gérer les comptes utilisateurs via votre base de données PostgreSQL (`safechild_db`) et votre API backend Spring Boot, sans dépendre de Shopify. La vérification admin se fait directement depuis la base de données.

## ✅ Composants implémentés

### 1. **Backend API**

#### `UserController.java`
Nouveaux endpoints créés :

- **`GET /api/user/{userId}`** : Récupère les informations d'un utilisateur par ID
- **`GET /api/user/check-admin/{email}`** : Vérifie si un utilisateur est admin par email
- **`POST /api/user/check-status`** : Vérifie le statut de l'utilisateur actuel (via userId ou email)

Tous ces endpoints vérifient si le prénom (`first_name`) de l'utilisateur est "admin" dans la base de données.

### 2. **Page Account Personnalisée**

#### `frontend/account.html`
Page complète de gestion de compte qui :

- ✅ Vérifie l'authentification via localStorage
- ✅ Appelle l'API backend pour vérifier le statut admin depuis la base de données
- ✅ Affiche les informations du compte (email, prénom, nom, statut)
- ✅ Affiche le bouton "Dashboard" uniquement si l'utilisateur est admin
- ✅ Interface moderne et responsive
- ✅ Gestion de la déconnexion

### 3. **Scripts de Login Mis à Jour**

Les scripts suivants redirigent maintenant vers `account.html` :

- `frontend/password.html`
- `frontend/rive-login-modal.js`

## 🔄 Flux de fonctionnement

1. **Login** → L'utilisateur se connecte via un formulaire de login
2. **Backend** → Vérifie les credentials dans la base de données `safechild_db`
3. **Réponse** → Retourne `isAdmin: true/false` basé sur le prénom dans la DB
4. **localStorage** → Stocke les informations utilisateur (userId, email, isAdmin)
5. **Redirection** → Redirige vers `account.html`
6. **Page Account** → Vérifie le statut admin via l'API backend
7. **Affichage** → Affiche le bouton Dashboard si admin

## 🚀 Utilisation

### 1. Démarrer le Backend

```bash
cd Backend
mvn spring-boot:run
```

Le backend sera accessible sur `http://localhost:8081`

### 2. Créer un compte Admin

Dans votre base de données PostgreSQL (`safechild_db`), créez un utilisateur avec :

```sql
INSERT INTO users (email, password, first_name, last_name, created_at, updated_at)
VALUES ('admin@example.com', 'hashed_password', 'admin', 'Admin', NOW(), NOW());
```

**Important** : Le `first_name` doit être exactement `admin` (en minuscules) pour que l'utilisateur soit reconnu comme admin.

### 3. Accéder à la Page Account

1. Ouvrez `frontend/account.html` dans votre navigateur
2. Ou servez le frontend via un serveur web local
3. Connectez-vous avec un compte admin
4. Vous serez redirigé vers `account.html`
5. Le bouton "Dashboard" apparaîtra automatiquement si vous êtes admin

### 4. Configuration de l'URL du Dashboard

Dans `frontend/account.html`, modifiez l'URL du dashboard (ligne ~95) :

```html
<a href="http://localhost:3000" class="account-link dashboard-button" target="_blank">
    Dashboard
</a>
```

Changez `http://localhost:3000` par l'URL de votre dashboard.

## 📁 Structure des fichiers

```
PiSLEAM/
├── Backend/
│   └── src/main/java/esprit/tn/backend/
│       └── controller/
│           └── UserController.java          # Nouveau contrôleur
│
└── frontend/
    ├── account.html                         # Page account personnalisée
    ├── password.html                        # Page de login (modifiée)
    └── rive-login-modal.js                  # Script login (modifié)
```

## 🔍 Vérification Admin

Le système vérifie si un utilisateur est admin en comparant le `first_name` dans la base de données :

```java
boolean isAdmin = user.getFirstName() != null && 
                user.getFirstName().toLowerCase().trim().equals("admin");
```

Cette vérification se fait :
1. Lors du login (`AuthController`)
2. Lors de la récupération des infos utilisateur (`UserController`)

## 🧪 Test

### Test 1: Vérifier l'API

```bash
# Vérifier le statut d'un utilisateur
curl -X POST http://localhost:8081/api/user/check-status \
  -H "Content-Type: application/json" \
  -d '{"userId": "1", "email": "admin@example.com"}'
```

### Test 2: Vérifier dans le navigateur

1. Ouvrez la console (F12)
2. Vérifiez localStorage :
   ```javascript
   localStorage.getItem('isAdmin')  // Doit retourner 'true' pour admin
   localStorage.getItem('userId')
   localStorage.getItem('userEmail')
   ```

### Test 3: Tester la page account

1. Connectez-vous avec un compte admin
2. Allez sur `account.html`
3. Le bouton "Dashboard" doit être visible
4. Cliquez dessus pour accéder au dashboard

## 🐛 Dépannage

### Le bouton Dashboard n'apparaît pas

1. **Vérifier la base de données** :
   ```sql
   SELECT first_name, email FROM users WHERE email = 'votre_email@example.com';
   ```
   Le `first_name` doit être `admin`

2. **Vérifier l'API** :
   - Testez l'endpoint `/api/user/check-status` avec Postman ou curl
   - Vérifiez que `isAdmin` est `true` dans la réponse

3. **Vérifier localStorage** :
   - Ouvrez la console (F12)
   - Vérifiez `localStorage.getItem('isAdmin')`
   - Doit être `'true'` pour un admin

4. **Vérifier la console** :
   - Regardez les erreurs dans la console du navigateur
   - Vérifiez que l'API backend est accessible

### Erreur "Utilisateur non trouvé"

1. Vérifiez que l'utilisateur existe dans la base de données
2. Vérifiez que `userId` ou `email` est correctement stocké dans localStorage
3. Vérifiez la connexion à la base de données PostgreSQL

### Erreur CORS

Si vous avez des erreurs CORS, vérifiez `Backend/src/main/java/esprit/tn/backend/config/CorsConfig.java` :

```java
@CrossOrigin(origins = "*")  // Déjà configuré dans les contrôleurs
```

## 📝 Notes importantes

- ✅ Le système utilise uniquement votre base de données PostgreSQL (`safechild_db`)
- ✅ Aucune dépendance à Shopify
- ✅ La vérification admin se fait côté serveur (sécurisé)
- ✅ Les informations sont stockées dans localStorage côté client
- ⚠️ Pour la production, considérez utiliser des sessions serveur au lieu de localStorage

## 🔐 Sécurité

Pour améliorer la sécurité en production :

1. **Utiliser des tokens JWT** au lieu de stocker userId dans localStorage
2. **Implémenter des sessions serveur** avec Spring Session
3. **Valider les tokens** à chaque requête API
4. **Utiliser HTTPS** pour toutes les communications

## 📚 API Endpoints

### POST /api/user/check-status

Vérifie le statut de l'utilisateur actuel.

**Request Body:**
```json
{
  "userId": "1",
  "email": "admin@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "isAuthenticated": true,
  "isAdmin": true,
  "userId": 1,
  "email": "admin@example.com",
  "firstName": "admin",
  "lastName": "Admin"
}
```

### GET /api/user/{userId}

Récupère les informations d'un utilisateur par ID.

**Response:**
```json
{
  "success": true,
  "userId": 1,
  "email": "admin@example.com",
  "firstName": "admin",
  "lastName": "Admin",
  "isAdmin": true
}
```

### GET /api/user/check-admin/{email}

Vérifie si un utilisateur est admin par email.

**Response:**
```json
{
  "success": true,
  "isAdmin": true,
  "firstName": "admin",
  "email": "admin@example.com"
}
```





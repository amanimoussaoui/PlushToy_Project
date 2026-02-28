# Créer un Utilisateur Admin - Guide

## 📋 Problème

L'ajout d'un utilisateur admin ne se fait pas dans la base de données `safechild_db`, table `users`.

## ✅ Solutions

### Solution 1: Utiliser l'endpoint API `/api/admin/create-admin`

Un nouveau contrôleur `AdminController` a été créé avec un endpoint dédié pour créer un admin.

#### Via cURL

```bash
curl -X POST http://localhost:8081/api/admin/create-admin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123",
    "firstName": "admin",
    "lastName": "Admin"
  }'
```

#### Via Postman

1. Méthode: `POST`
2. URL: `http://localhost:8081/api/admin/create-admin`
3. Headers: `Content-Type: application/json`
4. Body (JSON):
```json
{
  "email": "admin@example.com",
  "password": "admin123",
  "firstName": "admin",
  "lastName": "Admin"
}
```

#### Via JavaScript (dans la console du navigateur)

```javascript
fetch('http://localhost:8081/api/admin/create-admin', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'admin@example.com',
    password: 'admin123',
    firstName: 'admin',
    lastName: 'Admin'
  })
})
.then(response => response.json())
.then(data => console.log('Admin créé:', data))
.catch(error => console.error('Erreur:', error));
```

### Solution 2: Utiliser l'endpoint `/api/auth/signup`

L'endpoint de signup existant peut aussi être utilisé :

```bash
curl -X POST http://localhost:8081/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "admin123",
    "firstName": "admin",
    "lastName": "Admin"
  }'
```

**Important** : Le `firstName` doit être exactement `admin` (en minuscules) pour que l'utilisateur soit reconnu comme admin.

### Solution 3: Insérer directement dans PostgreSQL

Si les endpoints ne fonctionnent pas, vous pouvez insérer directement dans la base de données :

```sql
-- Se connecter à PostgreSQL
psql -U postgres -d safechild_db

-- Insérer l'utilisateur admin
INSERT INTO users (email, password, first_name, last_name, created_at, updated_at)
VALUES (
  'admin@example.com',
  'admin123',
  'admin',
  'Admin',
  NOW(),
  NOW()
);
```

**Important** : 
- Le `first_name` doit être `admin` (minuscules)
- Le `password` est stocké en clair pour l'instant (en production, il faudrait le hasher)

## 🔍 Vérification

### Vérifier si l'utilisateur existe

```bash
curl http://localhost:8081/api/admin/check-user/admin@example.com
```

### Lister tous les utilisateurs

```bash
curl http://localhost:8081/api/admin/users
```

### Vérifier dans PostgreSQL

```sql
SELECT id, email, first_name, last_name, created_at 
FROM users 
WHERE email = 'admin@example.com';
```

## 🐛 Dépannage

### Erreur: "Un utilisateur avec cet email existe déjà"

L'utilisateur existe déjà. Vous pouvez :
1. Utiliser un autre email
2. Supprimer l'utilisateur existant :
   ```sql
   DELETE FROM users WHERE email = 'admin@example.com';
   ```

### Erreur: "Erreur lors de la création de l'utilisateur"

1. **Vérifier la connexion à la base de données** :
   - Vérifiez `application.properties`
   - Vérifiez que PostgreSQL est démarré
   - Vérifiez les credentials

2. **Vérifier que la table existe** :
   ```sql
   \dt users
   ```
   Si la table n'existe pas, Hibernate devrait la créer automatiquement avec `spring.jpa.hibernate.ddl-auto=update`

3. **Vérifier les logs du backend** :
   - Regardez les logs Spring Boot
   - Cherchez les erreurs SQL

### Erreur de connexion à la base de données

Vérifiez `Backend/src/main/resources/application.properties` :

```properties
spring.datasource.url=jdbc:postgresql://localhost:5433/safechild_db
spring.datasource.username=postgres
spring.datasource.password=admin123
```

Assurez-vous que :
- PostgreSQL est démarré
- Le port est correct (5433 dans votre cas)
- La base de données `safechild_db` existe
- Les credentials sont corrects

### Créer la base de données si elle n'existe pas

```sql
-- Se connecter à PostgreSQL
psql -U postgres

-- Créer la base de données
CREATE DATABASE safechild_db;

-- Se connecter à la base de données
\c safechild_db
```

Hibernate créera automatiquement la table `users` au démarrage du backend.

## 📝 Notes importantes

- ✅ Le `firstName` doit être `admin` (minuscules) pour être reconnu comme admin
- ✅ Le mot de passe est stocké en clair pour l'instant (à hasher en production avec BCrypt)
- ✅ Les dates `created_at` et `updated_at` sont automatiquement définies par `@PrePersist`
- ⚠️ En production, implémentez le hachage de mot de passe avec BCrypt

## 🔐 Sécurité (pour la production)

Pour améliorer la sécurité, ajoutez BCrypt pour hasher les mots de passe :

1. Ajouter la dépendance dans `pom.xml` :
```xml
<dependency>
    <groupId>org.springframework.security</groupId>
    <artifactId>spring-security-crypto</artifactId>
</dependency>
```

2. Modifier `UserService` pour hasher les mots de passe :
```java
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@Autowired
private BCryptPasswordEncoder passwordEncoder;

// Dans createUser:
user.setPassword(passwordEncoder.encode(signupRequest.getPassword()));
```





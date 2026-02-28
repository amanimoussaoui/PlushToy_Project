# Dépannage - Problème de sauvegarde utilisateur

## 🔴 Problème

Lors de l'ajout d'un utilisateur via l'endpoint `/api/auth/signup`, l'utilisateur n'est pas ajouté dans la base de données `safechild_db`, table `users`.

## ✅ Solutions appliquées

### 1. Ajout de `@Transactional`

Le service `UserService` a été modifié pour utiliser `@Transactional` sur la méthode `createUser()`. Cela garantit que la transaction est correctement commitée.

### 2. Ajout de `flush()`

Un appel à `userRepository.flush()` a été ajouté pour forcer l'exécution immédiate de la requête SQL.

### 3. Vérification après sauvegarde

Le code vérifie maintenant que l'utilisateur a bien été sauvegardé en le recherchant dans la base de données après la sauvegarde.

### 4. Logs de débogage

Des logs ont été ajoutés pour suivre le processus de sauvegarde.

## 🔍 Vérifications à faire

### 1. Vérifier les logs du backend

Lors de la création d'un utilisateur, vous devriez voir dans les logs :

```
Tentative de sauvegarde de l'utilisateur: email@example.com
Utilisateur sauvegardé avec ID: 1
Vérification réussie: Utilisateur trouvé dans la base avec ID: 1
```

Si vous voyez des erreurs, notez-les.

### 2. Vérifier la connexion à la base de données

Vérifiez `application.properties` :

```properties
spring.datasource.url=jdbc:postgresql://localhost:5433/safechild_db
spring.datasource.username=postgres
spring.datasource.password=admin123
```

Assurez-vous que :
- PostgreSQL est démarré
- Le port est correct (5433)
- La base de données `safechild_db` existe
- Les credentials sont corrects

### 3. Vérifier que la table existe

Connectez-vous à PostgreSQL :

```bash
psql -U postgres -d safechild_db
```

Vérifiez que la table existe :

```sql
\dt users
```

Si la table n'existe pas, Hibernate devrait la créer automatiquement avec `spring.jpa.hibernate.ddl-auto=update`.

### 4. Vérifier les logs SQL

Avec `spring.jpa.show-sql=true`, vous devriez voir les requêtes SQL dans les logs :

```
Hibernate: insert into users (created_at, email, first_name, last_name, password, updated_at) values (?, ?, ?, ?, ?, ?)
```

### 5. Tester la création manuellement

Testez avec cURL :

```bash
curl -X POST http://localhost:8081/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "test123",
    "firstName": "Test",
    "lastName": "User"
  }'
```

Puis vérifiez dans la base :

```sql
SELECT * FROM users WHERE email = 'test@example.com';
```

## 🐛 Problèmes courants

### Problème 1: Transaction non commitée

**Symptôme** : L'utilisateur semble être créé (pas d'erreur) mais n'apparaît pas dans la base.

**Solution** : Vérifiez que `@Transactional` est bien présent sur la méthode `createUser()`.

### Problème 2: Erreur de contrainte unique

**Symptôme** : Erreur "duplicate key value violates unique constraint".

**Solution** : L'email existe déjà. Utilisez un autre email ou supprimez l'utilisateur existant.

### Problème 3: Table n'existe pas

**Symptôme** : Erreur "relation users does not exist".

**Solution** : 
1. Vérifiez que `spring.jpa.hibernate.ddl-auto=update` est présent
2. Redémarrez le backend
3. Hibernate créera la table automatiquement

### Problème 4: Connexion à la base échoue

**Symptôme** : Erreur de connexion dans les logs.

**Solution** :
1. Vérifiez que PostgreSQL est démarré
2. Vérifiez les credentials dans `application.properties`
3. Testez la connexion manuellement :
   ```bash
   psql -U postgres -d safechild_db -h localhost -p 5433
   ```

### Problème 5: Auto-commit désactivé

**Symptôme** : Les données ne sont pas persistées.

**Solution** : Avec `spring.datasource.hikari.auto-commit=false`, vous devez utiliser `@Transactional`. C'est maintenant fait.

## 📝 Test complet

1. **Démarrer le backend** :
   ```bash
   cd Backend
   mvn spring-boot:run
   ```

2. **Créer un utilisateur** :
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

3. **Vérifier dans la base** :
   ```sql
   SELECT id, email, first_name, last_name, created_at 
   FROM users 
   WHERE email = 'admin@example.com';
   ```

4. **Vérifier via l'API** :
   ```bash
   curl http://localhost:8081/api/admin/check-user/admin@example.com
   ```

## 🔧 Configuration recommandée

Pour éviter les problèmes de transaction, assurez-vous que :

1. `@Transactional` est présent sur `createUser()`
2. `spring.jpa.hibernate.ddl-auto=update` est configuré
3. `spring.jpa.show-sql=true` pour voir les requêtes SQL
4. Les logs sont activés pour le débogage

## 📚 Ressources

- [Spring Transaction Management](https://docs.spring.io/spring-framework/docs/current/reference/html/data-access.html#transaction)
- [Hibernate DDL Auto](https://docs.jboss.org/hibernate/orm/5.4/userguide/html_single/Hibernate_User_Guide.html#configurations-hbmddl)





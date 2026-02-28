# Démarrer le Dashboard - Guide Windows

## 🪟 Pour Windows

### Méthode 1: Utiliser le script Windows (Recommandé)

```bash
cd dashboard
npm run dev:win
```

### Méthode 2: Utiliser directement tsx (Plus simple)

```bash
cd dashboard
tsx server/index.ts
```

### Méthode 3: Utiliser PowerShell avec variable d'environnement

```powershell
cd dashboard
$env:NODE_ENV="development"
tsx server/index.ts
```

## 🐧 Pour Linux/Mac

```bash
cd dashboard
npm run dev
# ou
npm run dev:unix
```

## ✅ Vérification

Une fois démarré, le dashboard devrait être accessible sur :
- **Frontend (React)** : `http://localhost:3000`
- **Backend API** : Vérifiez les logs pour le port

## 🐛 Dépannage

### Erreur: "tsx n'est pas reconnu"

Installez tsx globalement ou utilisez npx :

```bash
npx tsx server/index.ts
```

### Erreur: Port déjà utilisé

Si le port 3000 est déjà utilisé, modifiez `vite.config.ts` :

```typescript
server: {
  port: 3001, // Changez le port
}
```

### Erreur: Module non trouvé

Réinstallez les dépendances :

```bash
npm install
```

## 📝 Note

Le script `dev` a été simplifié pour fonctionner sans `NODE_ENV` sur Windows. Si vous avez besoin de définir `NODE_ENV`, utilisez `dev:win` ou `dev:unix` selon votre système.





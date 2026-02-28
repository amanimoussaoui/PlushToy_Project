# Guide : Comment modifier les photos et noms dans "Meet our team"

## 📍 Localisation

La section "Meet our team" se trouve dans le fichier `frontend/pages/aboutUS.html` à partir de la ligne **5756**.

## 👥 Membres actuels de l'équipe

1. **Membre 1** (ligne ~5765-5828)
   - Photo : `Rectangle_3.png` (ligne 5768)
   - Nom : `Freya Mccarthy` (ligne 5820)
   - Poste : `CEO` (ligne 5823)

2. **Membre 2** (ligne ~5830-5894)
   - Photo : `Rectangle_10.png` (ligne 5833)
   - Nom : `Yandel Rasmussen` (ligne 5885)
   - Poste : `Fashion Designer` (ligne 5888)

3. **Membre 3** (ligne ~5895-5959)
   - Photo : `Rectangle_11.png` (ligne 5898)
   - Nom : `Braelynn Vaughn` (ligne 5950)
   - Poste : `Manager` (ligne 5953)

4. **Membre 4** (ligne ~5960-6024)
   - Photo : `Rectangle_12.png` (ligne 5963)
   - Nom : `Jermaine Garcia` (ligne 6015)
   - Poste : `Marketing Lead` (ligne 6018)

## 🔧 Comment modifier

### Pour changer une photo :

1. **Placez votre nouvelle image** dans le dossier `frontend/pages/` (ou un sous-dossier comme `frontend/pages/images/`)

2. **Trouvez la balise `<img>`** du membre que vous voulez modifier :
   - Membre 1 : ligne ~5768
   - Membre 2 : ligne ~5833
   - Membre 3 : ligne ~5898
   - Membre 4 : ligne ~5963

3. **Remplacez le `src` et `srcset`** par le chemin de votre nouvelle image :

   **Exemple pour le Membre 1 :**
   ```html
   <!-- AVANT -->
   <img class="team-section-image" srcset="//toytime-theme.myshopify.com/cdn/shop/files/Rectangle_3.png?v=1707972289&width=375 375w,..." src="//toytime-theme.myshopify.com/cdn/shop/files/Rectangle_3.png?v=1707972289&width=1500" ...>
   
   <!-- APRÈS (si votre image est dans frontend/pages/images/photo1.jpg) -->
   <img class="team-section-image" srcset="images/photo1.jpg 375w, images/photo1.jpg 550w, images/photo1.jpg 1500w" sizes="100vw" src="images/photo1.jpg" loading="lazy" alt="Nom du membre" width="720" height="834">
   ```

### Pour changer un nom :

1. **Trouvez la balise `<h4 class="main-title">`** du membre :
   - Membre 1 : ligne ~5820 → `Freya Mccarthy`
   - Membre 2 : ligne ~5885 → `Yandel Rasmussen`
   - Membre 3 : ligne ~5950 → `Braelynn Vaughn`
   - Membre 4 : ligne ~6015 → `Jermaine Garcia`

2. **Remplacez le texte** entre les balises `<h4>` et `</h4>`

### Pour changer un poste :

1. **Trouvez la balise `<h6 class="sub-title">`** du membre :
   - Membre 1 : ligne ~5823 → `CEO`
   - Membre 2 : ligne ~5888 → `Fashion Designer`
   - Membre 3 : ligne ~5953 → `Manager`
   - Membre 4 : ligne ~6018 → `Marketing Lead`

2. **Remplacez le texte** entre les balises `<h6>` et `</h6>`

## 📝 Exemple complet de modification

**Pour modifier le Membre 1 (Freya Mccarthy) :**

```html
<!-- Photo (ligne ~5768) -->
<img class="team-section-image" 
     srcset="images/nouvelle-photo.jpg 375w, images/nouvelle-photo.jpg 550w, images/nouvelle-photo.jpg 1500w" 
     sizes="100vw" 
     src="images/nouvelle-photo.jpg" 
     loading="lazy" 
     alt="Nouveau Nom" 
     width="720" 
     height="834">

<!-- Nom (ligne ~5820) -->
<h4 class="main-title">Nouveau Nom</h4>

<!-- Poste (ligne ~5823) -->
<h6 class="sub-title">Nouveau Poste</h6>
```

## ⚠️ Notes importantes

- **Format d'image recommandé** : JPG ou PNG
- **Dimensions recommandées** : 720x834 pixels (ou ratio similaire)
- **Chemin de l'image** : Utilisez un chemin relatif depuis `frontend/pages/`
  - Exemple : `images/photo.jpg` si l'image est dans `frontend/pages/images/`
  - Exemple : `photo.jpg` si l'image est directement dans `frontend/pages/`

## 🎯 Recherche rapide dans le fichier

Utilisez `Ctrl+F` dans votre éditeur et cherchez :
- `Freya Mccarthy` → pour trouver le membre 1
- `Yandel Rasmussen` → pour trouver le membre 2
- `Braelynn Vaughn` → pour trouver le membre 3
- `Jermaine Garcia` → pour trouver le membre 4

Ou cherchez :
- `Rectangle_3.png` → photo du membre 1
- `Rectangle_10.png` → photo du membre 2
- `Rectangle_11.png` → photo du membre 3
- `Rectangle_12.png` → photo du membre 4





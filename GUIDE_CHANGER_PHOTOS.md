# 📸 Guide Complet : Comment Changer les Photos du Site Bahia Fast Food

## 🎯 Vue d'ensemble

Ce guide vous montre comment remplacer les images du site Bahia Fast Food. Il y a deux façons simples de le faire :

1. **Via l'interface visuelle Manus** (Plus facile - Recommandé)
2. **Via le code** (Pour les développeurs)

---

## Méthode 1️⃣ : Via l'Interface Visuelle Manus (RECOMMANDÉE)

### Étape 1 : Accédez au Mode Édition Visuel
1. Ouvrez votre site dans Manus
2. Cliquez sur le bouton **"Preview"** dans le panneau de gestion (à droite)
3. Vous verrez une aperçu de votre site en direct

### Étape 2 : Sélectionnez une Image à Modifier
1. Dans l'aperçu, **survolez l'image** que vous voulez changer
2. Cliquez sur l'image pour la sélectionner
3. Un panneau d'édition apparaîtra à droite

### Étape 3 : Remplacez l'Image
1. Dans le panneau d'édition, cherchez le champ **"Image URL"** ou **"Background Image"**
2. Cliquez sur le champ et entrez la nouvelle URL de l'image
3. Appuyez sur **Entrée** pour appliquer
4. L'image se mettra à jour instantanément!

### Étape 4 : Sauvegardez vos Changements
1. Cliquez sur **"Save"** ou **"Create Checkpoint"** en bas du panneau
2. Votre changement est maintenant sauvegardé!

---

## Où Trouver les Images à Changer

### 🏠 Page Accueil (Home)
- **Hero Section** : Image de fond avec tacos (actuellement : image de tacos)
- **Galerie** : 4 images défilables du restaurant

### 🍽️ Page Menu
- **Fond du Menu** : Actuellement blanc (vous pouvez ajouter une image de fond)
- Les emojis des plats (🌮, 🥪, 🍟) peuvent rester ou être remplacés

### 📍 Page Localisation (Google Maps)
- Affiche automatiquement la localisation du restaurant
- Pas d'image à changer ici

### 💬 Page Avis & FAQ
- **Carrousel d'Avis** : Affiche les avis clients (pas d'image)
- Les avatars sont des emojis (👨‍💼, 👩‍💼, etc.)

---

## Méthode 2️⃣ : Via le Code (Pour Développeurs)

### Fichiers Contenant les Images

#### 1. **Hero (Page Accueil)**
```
Fichier: client/src/components/Hero.tsx
Ligne: 17
Cherchez: src={imageUrls.heroTacos.compressed}
```

Pour changer l'image du Hero :
1. Ouvrez `client/src/image-urls.ts`
2. Trouvez : `heroTacos: { compressed: "..." }`
3. Remplacez l'URL par votre nouvelle image

#### 2. **Galerie**
```
Fichier: client/src/components/Gallery.tsx
```

Pour changer les images de la galerie :
1. Ouvrez `client/src/components/Gallery.tsx`
2. Cherchez l'array `galleryImages`
3. Remplacez les URLs par vos nouvelles images

#### 3. **Menu (Fond)**
```
Fichier: client/src/components/Menu.tsx
Ligne: 122
```

Pour ajouter un fond au Menu :
1. Ouvrez `client/src/components/Menu.tsx`
2. Trouvez : `<section id="menu" className="py-20 bg-white">`
3. Remplacez par :
```jsx
<section id="menu" className="py-20 bg-cover bg-center" style={{
  backgroundImage: 'url("VOTRE_URL_IMAGE")'
}}>
```

---

## 🔗 Sources d'Images Gratuites

### Où Trouver des Images de Qualité

1. **Unsplash** (Gratuit, haute qualité)
   - https://unsplash.com/
   - Cherchez : "tacos", "restaurant", "food"

2. **Pexels** (Gratuit)
   - https://www.pexels.com/
   - Cherchez : "fast food", "restaurant"

3. **Pixabay** (Gratuit)
   - https://pixabay.com/
   - Cherchez : "food", "kitchen"

4. **Votre Propre Galerie**
   - Prenez des photos de votre restaurant
   - Uploadez-les via Manus

---

## 📝 Exemple Pratique : Changer l'Image du Hero

### Via l'Interface Visuelle
1. Cliquez sur l'image principale du Hero (les tacos)
2. Dans le panneau de droite, trouvez le champ d'URL
3. Collez une nouvelle URL : `https://images.unsplash.com/photo-XXXXX?w=1200`
4. Cliquez "Save"
5. ✅ Fait!

### Via le Code
1. Allez à `client/src/image-urls.ts`
2. Trouvez :
```typescript
heroTacos: {
  compressed: "https://images.unsplash.com/photo-1555939594-58d7cb561404?w=1200"
}
```
3. Remplacez par votre URL
4. Sauvegardez le fichier
5. Le site se mettra à jour automatiquement

---

## ⚠️ Conseils Importants

### Format des Images
- ✅ Utilisez des formats : **JPG**, **PNG**, **WebP**
- ✅ Taille recommandée : **1200x800px** minimum
- ✅ Poids : moins de **2MB** pour une meilleure performance

### Optimisation
- Les images doivent être compressées pour charger rapidement
- Utilisez des services comme **TinyPNG** pour réduire la taille

### Liens d'Images
- Utilisez toujours des **URLs complètes** (https://...)
- Les URLs doivent être **publiques** (accessibles sans connexion)

---

## 🎨 Personnalisation Avancée

### Ajouter un Filtre à une Image
```jsx
style={{
  backgroundImage: 'linear-gradient(135deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.5) 100%), url("IMAGE_URL")',
  backgroundSize: 'cover'
}}
```

### Changer la Couleur de Superposition
- Modifiez `rgba(0,0,0,0.5)` :
  - Premier nombre = opacité (0-1)
  - Deuxième nombre = couleur (0,0,0 = noir)

---

## ❓ Questions Fréquentes

**Q: Puis-je utiliser des images de Facebook?**
A: Oui, mais copiez le lien direct de l'image. Les liens Facebook peuvent expirer.

**Q: Quelle est la meilleure taille pour les images?**
A: 1200x800px pour les images larges, 600x600px pour les carrés.

**Q: Comment ajouter une image depuis mon téléphone?**
A: Uploadez-la sur un service gratuit (Unsplash, Imgur) puis utilisez le lien.

**Q: Les changements d'images sont-ils instantanés?**
A: Oui! Via l'interface visuelle, c'est immédiat. Via le code, attendez quelques secondes.

---

## 🚀 Prochaines Étapes

1. ✅ Changez les images du Hero
2. ✅ Mettez à jour la galerie
3. ✅ Ajoutez un fond au Menu
4. ✅ Créez un checkpoint pour sauvegarder
5. ✅ Publiez votre site

---

## 📞 Besoin d'Aide?

Si vous avez des questions ou des problèmes :
1. Consultez ce guide à nouveau
2. Vérifiez que les URLs d'images sont correctes
3. Assurez-vous que les images sont publiques

Bon courage! 🎉

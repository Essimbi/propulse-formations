# Propulse - Landing Page Formations

Une landing page moderne et responsive pour présenter les formations en Marketing Digital et Art Oratoire de l'agence Propulse.

## 🚀 Fonctionnalités

### ✨ Design & Interface
- **Design moderne** avec la charte graphique Propulse (verts et beige)
- **Responsive mobile-first** - optimisé pour tous les appareils
- **Animations fluides** d'entrée et effets hover
- **Interface professionnelle** et intuitive

### 📚 Contenu des Formations

#### Formation Art Oratoire (50 000 FCFA - 4 semaines)
- **Module 1**: Vaincre sa peur (15 000 FCFA)
- **Module 2**: Travailler sa voix (15 000 FCFA)
- **Module 3**: Développer son charisme (15 000 FCFA)
- **Module 4**: Maîtriser et captiver son public (15 000 FCFA)

#### Formation Marketing Digital (140 000 FCFA + 10 000 FCFA inscription)
- **Module 1**: Community Management
- **Module 2**: Référencement SEO/SEA
- **Module 3**: Design Graphique
- **Module 4**: Montage Vidéo

### 📱 Fonctionnalités Interactives
- **Menu mobile** responsive avec animation hamburger
- **Bouton WhatsApp flottant** vers le service marketing (+237 698 712 194)
- **Modal d'inscription** avec formulaire de contact
- **Inscription par module** ou formation complète
- **Animations au scroll** pour un meilleur engagement
- **Smooth scrolling** entre les sections

### 🎯 Optimisations
- **SEO optimisé** avec meta tags appropriés
- **Performance** avec chargement optimisé des ressources
- **Accessibilité** avec focus styles et navigation clavier
- **Cross-browser** compatible

## 🛠️ Technologies Utilisées

- **HTML5** - Structure sémantique et accessible
- **CSS3** - Design responsive avec animations
- **JavaScript ES6+** - Interactivité et fonctionnalités
- **Font Awesome** - Icônes professionnelles
- **Google Fonts (Inter)** - Typographie moderne

## 📁 Structure du Projet

```
propule-formations/
├── index.html          # Page principale
├── styles.css          # Styles et responsive design
├── script.js           # Fonctionnalités JavaScript
└── README.md          # Documentation
```

## 🎨 Charte Graphique

### Couleurs Principales
- **Vert Nature**: `#0f6244` - Couleur principale
- **Vert Émeraude**: `#11422d` - Couleur secondaire
- **Beige**: `#bf8c4c` - Couleur d'accent

### Typographie
- **Police**: Inter (Google Fonts)
- **Hiérarchie**: H1 à H6 optimisée pour le SEO

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablette**: 768px - 1024px
- **Desktop**: > 1024px

### Optimisations Mobile
- Menu hamburger animé
- Boutons pleine largeur
- Espacement optimisé
- Images et textes adaptés

## 🚀 Déploiement

### Option 1: Serveur Web Local
```bash
# Avec Python
python -m http.server 8000

# Avec Node.js
npx http-server

# Avec PHP
php -S localhost:8000
```

### Option 2: Déploiement en Production
- **Vercel**: Connectez votre repository Git
- **Netlify**: Drag & drop du dossier
- **GitHub Pages**: Activez dans les paramètres du repo

## 📋 Fonctionnalités Détaillées

### 1. Navigation
- Menu fixe avec scroll
- Navigation smooth entre sections
- Menu mobile avec animation

### 2. Sections Principales
- **Hero**: Présentation accrocheuse
- **Formations**: Aperçu des 2 formations
- **Détails**: Modules détaillés avec inscription
- **Contact**: Informations et réseaux sociaux

### 3. Modal d'Inscription
- Formulaire de contact complet
- Validation côté client
- Intégration WhatsApp
- Messages pré-formatés

### 4. Bouton WhatsApp
- Position fixe (bottom right)
- Animation pulse
- Message pré-rempli
- Lien direct vers le service marketing

## 🔧 Personnalisation

### Modifier les Couleurs
```css
:root {
    --primary-green: #0f6244;
    --secondary-green: #11422d;
    --accent-beige: #bf8c4c;
}
```

### Ajouter une Formation
1. Ajouter une nouvelle section dans `index.html`
2. Créer les modules correspondants
3. Ajouter les options dans le formulaire
4. Mettre à jour le JavaScript si nécessaire

### Modifier les Contacts
```javascript
// Dans script.js - fonction sendFormData
const whatsappUrl = `https://wa.me/237698712194?text=${encodeURIComponent(message)}`;
```

## 📞 Informations de Contact

- **Téléphone**: +237 655 048 991
- **WhatsApp Marketing**: +237 698 712 194
- **Localisation**: Douala (Ndogbong face Socaver - Entrée ISTAM)
- **Site Principal**: https://propulse-three.vercel.app/
- **Réseaux Sociaux**: Facebook, Instagram, TikTok

## 🎯 Objectifs du Site

1. **Présenter** les formations de manière attractive
2. **Informer** sur le contenu et les prix
3. **Faciliter** l'inscription via WhatsApp
4. **Générer** des leads qualifiés
5. **Améliorer** la visibilité de l'agence

## 🔍 SEO & Performance

### Optimisations SEO
- Meta description optimisée
- Structure sémantique HTML5
- URLs propres et logiques
- Contenu riche et pertinent

### Performance
- CSS et JS minifiés
- Images optimisées
- Lazy loading
- Cache optimisé

## 📈 Analytics & Suivi

Pour suivre les performances, vous pouvez intégrer:
- Google Analytics 4
- Facebook Pixel
- WhatsApp Business API
- Hotjar pour les heatmaps

## 🤝 Support

Pour toute question ou modification:
1. Consultez ce README
2. Vérifiez la console du navigateur pour les erreurs
3. Testez sur différents appareils
4. Validez les liens WhatsApp

---

**Propulse** - Make it possible 🚀

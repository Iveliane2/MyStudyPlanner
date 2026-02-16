# 📚 MyStudyPlanner - Plateforme Web de Gestion d'Études

Une plateforme web complète pour gérer vos tâches académiques, matières et emploi du temps. Conçue pour les étudiants afin de centraliser et organiser leurs responsabilités académiques.

## 🎯 Vue d'ensemble

MyStudyPlanner est une **plateforme web moderne** avec une architecture frontend-backend complète. Elle transforme votre flux de travail académique en offrant une interface intuitive avec navigation sidebar, gestion des tâches, calendrier et paramètres utilisateur.

---

## ✨ Fonctionnalités principales

### Dashboard (Accueil)
- 📊 Statistiques en temps réel (Total de tâches, En cours, Terminées, Urgentes)
- ⏱️ Suivi de progression avec graphique circulaire
- 🔴 Affichage des tâches urgentes
- ➕ Formulaire modal pour ajouter rapidement des tâches
- 🎯 Gestion complète du cycle de vie des tâches (CRUD)

### Gestion des Matières
- 📖 Liste de toutes vos matières/cours
- 🔍 Recherche et filtrage dynamiques
- 🎨 Codes couleur pour chaque matière
- 👨‍🏫 Informations du professeur
- ❌ Suppression de matière
- ➕ Ajout de nouvelles matières via modal

### Calendrier / Planning
- 📅 Calendrier mensuel interactif
- 🗓️ Navigation entre les mois (précédent/suivant)
- 📍 Indicateurs visuels des jours avec tâches
- 📋 Liste des tâches à venir filtrées par date
- 🔗 Lien direct entre dates et tâches

### Paramètres
- 👤 Gestion du profil utilisateur
- 🌓 Sélection du thème (clair/sombre)
- 🔔 Contrôle des notifications
- 🌐 Sélection de la langue
- 🚪 Déconnexion sécurisée
- ℹ️ Informations et politiques

### Authentification
- 🔐 Système de login/logout
- 🛡️ Routes protégées pour les utilisateurs authentifiés
- 👤 Context API pour gestion d'état utilisateur
- 🎫 Navigation automatique après authentification

---

## 🏗️ Architecture du Projet

### Frontend (React)
```
src/
├── components/
│   ├── WebLayout.js              # Composant maître (sidebar + navbar)
│   └── AuthContext.js             # Gestion de l'authentification
├── pages/
│   ├── Subjects.js               # Page gestion des matières
│   ├── Planning.js               # Page calendrier
│   └── Settings.js               # Page paramètres
├── services/
│   └── api.js                     # Appels API backend
├── App.js                         # Routeur principal et config routes
├── Dashboard.js                   # Page d'accueil
└── index.js                       # Point d'entrée
```

### Backend (Node.js + Express)
```
backend/
├── server.js                      # Serveur Express
└── package.json
```

**Architecture API REST:**
- `GET /api/tasks` - Récupérer toutes les tâches
- `POST /api/tasks` - Créer une nouvelle tâche
- `PUT /api/tasks/:id` - Mettre à jour une tâche
- `DELETE /api/tasks/:id` - Supprimer une tâche

---

## 🛠️ Technologies utilisées

### Frontend
| Technologie | Version | Usage |
|------------|---------|-------|
| React | 19.2.4 | Framework UI |
| React Router | 7.13.0 | Navigation SPA |
| TailwindCSS | CDN | Style & design système |
| Material Icons | CDN | Iconographie |
| JavaScript ES6+ | - | Langage |

### Backend
| Technologie | Version | Usage |
|------------|---------|-------|
| Node.js | LTS | Runtime |
| Express | 5.2.1 | Framework serveur |
| Concurrently | - | Lancer frontend + backend |

### Design & UX
- **Couleur primaire:** #135bec (bleu vibrant)
- **Police:** Lexend (Google Fonts)
- **Mode:** Clair et sombre (dark mode support)
- **Responsive:** Mobile-first → Desktop optimisé
- **Composants:** Cartes modernes, modales centrées, grilles adaptables

---

## 🚀 Installation & Démarrage

### Prérequis
- Node.js 14+ et npm
- Navigateur moderne (Chrome, Firefox, Safari, Edge)

### Étapes d'installation

#### 1. Cloner le projet
```bash
git clone https://github.com/your-repo/mystudyplanner.git
cd mystudyplanner
```

#### 2. Installer les dépendances

**Frontend (racine du projet):**
```bash
npm install
```

**Backend:**
```bash
cd backend
npm install
cd ..
```

#### 3. Lancer le projet

**Mode développement (frontend + backend):**
```bash
npm run dev
```

Ce commande lance deux serveurs simultanément :
- 🎨 Frontend React: http://localhost:3000
- ⚙️ Backend Express: http://localhost:5000

**Frontend uniquement:**
```bash
npm start
```

**Backend uniquement:**
```bash
cd backend && node server.js
```

#### 4. Build pour production
```bash
npm run build
```

Crée un dossier `build/` optimisé prêt pour le déploiement.

---

## 📖 Comment utiliser l'application

### 1️⃣ Authentification
- Accédez à `http://localhost:3000`
- Entrez un email et mot de passe (validation basique)
- Cliquez sur "Se connecter"

### 2️⃣ Dashboard
- Consultez vos statistiques en haut
- Ajoutez une nouvelle tâche avec le bouton "➕ Ajouter une tâche"
- Remplissez le formulaire modal (titre, matière, priorité, statut, deadline)
- Cliquez sur une tâche pour la marquer comme terminée
- Supprimez une tâche avec l'icône trash

### 3️⃣ Matières
- Visualisez toutes vos matières dans une grille responsive
- Cherchez une matière avec la barre de recherche
- Cliquez sur l'icône ✕ pour supprimer
- Ajoutez une nouvelle matière avec "Nouvelle Matière"

### 4️⃣ Calendrier
- Naviguez entre les mois avec ◀ et ▶
- Les jours avec des tâches ont un point coloré
- Cliquez sur un jour pour voir ses tâches dans le sidebar droit
- Filtrez les tâches à venir

### 5️⃣ Paramètres
- Consultez votre profil utilisateur
- Changez le thème (clair/sombre)
- Configurez les notifications
- Sélectionnez votre langue
- Déconnectez-vous quand vous avez fini

---

## 📁 Structure détaillée du projet

```
mystudyplanner/
├── public/
│   ├── index.html                 # Page HTML principale
│   ├── manifest.json              # PWA manifest
│   └── robots.txt
│
├── src/
│   ├── components/
│   │   ├── WebLayout.js           # Sidebar + navbar wrapper
│   │   └── AuthContext.js         # Auth state management
│   │
│   ├── pages/
│   │   ├── Subjects.js            # Gestion des matières
│   │   ├── Planning.js            # Calendrier & planning
│   │   └── Settings.js            # Préférences utilisateur
│   │
│   ├── services/
│   │   └── api.js                 # Requêtes HTTP vers backend
│   │
│   ├── App.js                     # Routeur & routes protégées
│   ├── App.css                    # Styles additionnels
│   ├── Dashboard.js               # Page principale (accueil)
│   ├── index.js                   # Point d'entrée React
│   ├── index.css                  # Styles globaux
│   └── setupTests.js              # Config tests Jest
│
├── backend/
│   ├── server.js                  # Serveur Express + API
│   └── package.json               # Dépendances backend
│
├── package.json                   # Dépendances frontend & scripts
├── package-lock.json              # Lock file npm
├── README.md                       # Cette documentation
├── .gitignore                      # Fichiers ignorés Git
└── tailwind.config.js             # Config TailwindCSS (CDN)
```

---

## 🎨 Composants clés

### WebLayout Component
**Fichier:** `src/components/WebLayout.js`

Enveloppe principale de tous les pages, fournit :
- **Sidebar fixe (256px):** Navigation, logo, profil utilisateur
- **Navbar sticky:** Salutation, notifications, menu profil
- **Main content area:** Zone flexible pour chaque page

```jsx
<WebLayout>
  {/* Contenu de la page */}
</WebLayout>
```

### AuthContext
**Fichier:** `src/components/AuthContext.js`

Gère l'état global d'authentification :
- `user` - Données utilisateur actuelles
- `login()` - Authentifier un utilisateur
- `logout()` - Déconnexion
- `isAuthenticated` - Booléen d'état

### PrivateRoute
**Fichier:** `src/App.js`

Protège les routes nécessitant une authentification :
- Si non authentifié → Redirection vers `/login`
- Si authentifié → Accès autorisé

---

## 🔧 Scripts disponibles

| Script | Commande | Fonction |
|--------|----------|----------|
| `dev` | `npm run dev` | 🚀 Lance frontend + backend simultanément |
| `start` | `npm start` | Démarre le serveur de développement React |
| `build` | `npm run build` | 📦 Build production optimisé |
| `test` | `npm test` | 🧪 Lance les tests Jest |
| `eject` | `npm run eject` | ⚠️ Éjecte de Create React App (irréversible) |

---

## 🔐 Sécurité & Authentification

### État actuel
- ✅ Authentification basique (email + mot de passe)
- ✅ Validation formulaire
- ✅ Routes protégées avec redirection
- ✅ Context API pour gestion d'état

### Améliorations futures
- [ ] JWT (JSON Web Tokens)
- [ ] Hachage des mots de passe (bcrypt)
- [ ] Base de données persistante
- [ ] Session sécurisée
- [ ] OAuth/Google Login

---

## 🎯 Style & Design

### Système de couleurs
- **Primaire:** `#135bec` (Bleu vibrant)
- **Secondaire:** Gris de Slate (100-900)
- **Accents:** Rouge (errors), Vert (success), Jaune (warnings)

### Classes TailwindCSS utilisées
```css
/* Spacing */
p-4, p-6, p-8, gap-2, gap-4, gap-6, gap-8

/* Typography */
text-xs, text-sm, text-base, text-lg, text-xl, text-3xl
font-medium, font-bold, font-semibold

/* Layout */
grid, grid-cols-1, md:grid-cols-2, lg:grid-cols-3, xl:grid-cols-4
flex, justify-center, items-center, gap-4

/* Styling */
rounded-lg, rounded-xl, shadow-sm, shadow-md, border, border-slate-200
bg-white, dark:bg-slate-800/50

/* Interactions */
hover:opacity-100, transition-all, cursor-pointer
```

---

## 🚨 Dépannage

### Q: Le port 3000 ou 5000 est déjà occupé
**R:** Tuez les processus Node en arrière-plan :
```bash
Get-Process node | Stop-Process -Force  # Windows
# ou
killall node  # Mac/Linux
```

### Q: Les styles TailwindCSS ne s'appliquent pas
**R:** Vérifiez que les scripts CDN sont chargés dans `public/index.html` :
```html
<link href="https://cdn.tailwindcss.com" rel="stylesheet">
<link href="https://fonts.googleapis.com/icon?family=Material+Icons+Round" rel="stylesheet">
```

### Q: Les appels API échouent (erreur CORS)
**R:** Vérifiez que le backend express écoute le port 5000 et que `backend/server.js` autorise les requêtes cross-origin.

### Q: Comment réinitialiser l'authentification ?
**R:** Ouvrez la console du navigateur et exécutez :
```javascript
localStorage.clear();
window.location.reload();
```

---

## 📚 Ressources complémentaires

- [React Documentation](https://react.dev)
- [React Router Guide](https://reactrouter.com/)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [Express.js Guide](https://expressjs.com/)
- [Material Icons](https://fonts.google.com/icons)

---

## 📝 Historique des versions

### v1.0.0 (Février 2026)
- ✅ Transformation mobile → plateforme web desktop
- ✅ WebLayout component avec sidebar + navbar
- ✅ Authentification et routes protégées
- ✅ CRUD complet pour les tâches
- ✅ Gestion des matières
- ✅ Calendrier avec planning
- ✅ Paramètres utilisateur
- ✅ Mode sombre/clair

---

## 🤝 Contribution

Les contributions sont bienvenues ! Pour contribuer :

1. Fork le projet
2. Créez une branche (`git checkout -b feature/AmazingFeature`)
3. Commitez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Poussez la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

---

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

## 👤 Auteur

**MyStudyPlanner**
- 📧 Contact: [your-email](mailto:your-email@example.com)
- 🌐 Portfolio: [your-portfolio](https://your-portfolio.com)
- 💻 GitHub: [@your-github](https://github.com/your-github)

---

## 🎓 Notes développement

### Fonctionnement des tâches
Les tâches sont stockées en mémoire (backend Express) et ont la structure :
```javascript
{
  id: number,
  title: string,           // Ex: "Rédiger rapport de labo"
  matiere: string,         // Ex: "Réseaux"
  status: enum,            // "en cours" | "terminée"
  priority: enum,          // "normal" | "urgent"
  deadline: date,          // Format: "YYYY-MM-DD"
  createdAt: timestamp
}
```

### Appels API depuis le frontend
```javascript
// Fichier: src/services/api.js
import { getTasks, addTask, updateTask, deleteTask } from './services/api';

// Exemple d'utilisation
const tasks = await getTasks();           // GET /api/tasks
await addTask({ title, matiere, ... });  // POST /api/tasks
await updateTask(id, updatedData);        // PUT /api/tasks/:id
await deleteTask(id);                     // DELETE /api/tasks/:id
```

---

## 🚀 Prochaines étapes recommandées

1. **Base de données:** Intégrez MongoDB ou PostgreSQL pour persistance
2. **Authentification réelle:** Implémentez JWT + bcrypt
3. **Validation:** Ajouter validation côté serveur avec express-validator
4. **Tests:** Écrire des tests unitaires avec Jest et Vitest
5. **Déploiement:** Déployer sur Vercel/Heroku/AWS
6. **Notifications:** Système de notifications en temps réel avec WebSockets
7. **Collaboration:** Partage de tâches entre utilisateurs
8. **Mobile App:** Wrapper avec React Native ou Expo

---

**Bon développement ! 🎉**

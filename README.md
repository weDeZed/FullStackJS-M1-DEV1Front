#  MyContacts — Frontend React

Interface utilisateur du projet **MyContacts**, une application de gestion de contacts avec authentification.  
Ce front-end est construit avec **React 18**, **React Router v6**, **Material UI v5** et communique avec l’API backend Express/MongoDB.

---

##  Fonctionnalités

-  **Connexion / inscription** d’utilisateurs
-  **Protection des routes** via `ProtectedRoute`
-  **Affichage et gestion des utilisateurs**
-  **CRUD complet sur les contacts** (création, modification, suppression)
-  **Persistance de la session** via JWT stocké dans `localStorage`
-  **UI moderne** avec **Material UI**

---

##  Installation

###  Cloner le dépôt
```bash
git clone https://github.com/weDeZed/FullStackJS-M1-DEV1Front.git
```

###  Installer les dépendances
```bash
npm install
```

### Créer le fichier `.env`
Dans la racine du projet (au même niveau que `package.json`) :

```env
VITE_API_URL=http://localhost:3000
```
---

##  Démarrer l’application

```bash
npm run dev
```

L’application est accessible sur :
```
http://localhost:5173
```
---

## Fonctionnement global

### Authentification
Le composant `AuthContext` gère la connexion et le stockage du token JWT :
```js
localStorage.setItem('token', data.token);
```
Ce token est automatiquement ajouté à toutes les requêtes API via le module `api.js`.

---

### Structure du router

Les routes sont définies dans `main.jsx` :

```jsx
const router = createBrowserRouter([
  { path: '/', element: <Login /> },
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <App />,
        children: [
          { path: 'contacts', element: <Contacts /> },
          { path: 'users', element: <Users /> },
        ],
      },
    ],
  },
  { path: '*', element: <p>404 — Oups</p> },
]);
```

Toutes les routes internes (`/contacts`, `/users`) sont protégées par `ProtectedRoute`, qui redirige vers `/login` si aucun token n’est présent.

---

## Communication avec l’API

### Fichier : `src/lib/api.js`
```js
const API_URL = import.meta.env.VITE_API_URL;

async function request(path, opts = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
    ...opts,
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
```

### Endpoints utilisés :
- `/auth/register`
- `/auth/login`
- `/users`
- `/contacts` (CRUD complet)

---

## Pages principales

### `Login.jsx`
Permet la connexion avec email/mot de passe.  
Utilise `AuthContext` pour stocker le token.

### `Register.jsx`
Inscrit un nouvel utilisateur via `/auth/register`.

### `Contacts.jsx`
Affiche tous les contacts, permet :
- l’ajout de nouveaux contacts  
- la modification et la suppression  
- l’actualisation automatique via `useEffect`

### `Users.jsx`
Affiche la liste de tous les utilisateurs (via `/users`).

---

## 👨‍💻 Auteur

**Juba Chabane**  
---


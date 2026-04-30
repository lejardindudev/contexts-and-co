# Mini exercice React — Context, useRef, useMemo et useCallback

## Description

Ce mini-projet React permet d’expérimenter plusieurs hooks avancés à travers des cas pratiques simples :

- `useContext` pour gérer un thème clair / sombre ;
- `useRef` pour manipuler le focus entre plusieurs champs de formulaire ;
- `useMemo` pour mémoriser le résultat d’un calcul coûteux ;
- `useCallback` pour stabiliser une fonction passée en props à un composant mémoïsé.

L’objectif est de mieux comprendre les problèmes de re-render, de références recréées à chaque rendu, et d’optimisation dans une application React.

---

## Objectifs pédagogiques

- Comprendre le rôle d’un Context.Provider
- Partager un état global sans prop drilling
- Utiliser useRef pour manipuler le DOM
- Automatiser le focus entre champs
- Optimiser les performances avec useMemo
- Stabiliser les fonctions avec useCallback
- Comprendre les re-renders inutiles

---

## Fonctionnalités

### useContext

Gestion d’un thème global (dark / light) partagé dans l’application.

### useRef

Navigation automatique entre les champs du formulaire CB.

### useMemo

Optimisation d’un calcul coûteux avec heavyCalculation().

### useCallback

Stabilisation d’une fonction passée à un composant enfant.

---

## Stack technique

- React
- Vite
- JavaScript
- CSS

---

## 🚀 Lancement du projet

### Avec Docker (recommandé)

#### Windows:

```bash
git clone <repo>
cd <repo>
docker compose -f docker-compose.windows.yml up
```

#### Linux:

```bash
git clone <repo>
cd <repo>
docker compose -f docker-compose.windows.yml up
```

👉 Accès : http://localhost:5173

---

### 📖 Installation détaillée

Voir la documentation complète :

👉 [docs/deploy.md](docs/deploy.md)

## Points d’attention

- useMemo et useCallback doivent être utilisés uniquement si nécessaire
- useRef ne déclenche pas de re-render
- Les objets/fonctions recréés déclenchent des re-renders

---

## Améliorations possibles

- Ajouter React.memo
- Ajouter des logs de render
- Corriger variables mock
- Extraire en hooks personnalisés

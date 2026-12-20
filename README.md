# SmartCampus

## 1. Présentation du projet

**SmartCampus** est une application web de gestion universitaire destinée à faciliter les échanges et les activités pédagogiques entre les étudiants, les enseignants et l'administration.

L'application centralise plusieurs services universitaires dans une plateforme unique.

## 2. Modules fonctionnels

Le projet est organisé autour de quatre modules principaux :

- **Emplois du temps :** consultation et gestion des horaires de cours.
- **Gestion des notes :** saisie, consultation et suivi des résultats académiques.
- **Messagerie campus :** communication entre les différents acteurs de l'université.
- **Chatbot IA :** assistance intelligente pour accompagner les étudiants dans leurs devoirs et leurs apprentissages.

L'authentification et la gestion des identités seront assurées par Keycloak.

## 3. Technologies utilisées

| Domaine | Technologie |
|---|---|
| Frontend | Vue.js 3, TypeScript |
| Construction frontend | Vite |
| Interface et styles | Tailwind CSS |
| Navigation | Vue Router |
| Gestion d'état | Pinia |
| Requêtes HTTP | Axios |
| Backend | Node.js, Express.js, TypeScript |
| ORM | Prisma |
| Base de données | PostgreSQL |
| Authentification | Keycloak |
| Documentation API | OpenAPI 3.1 |
| Conteneurisation | Docker, Docker Compose |
| Gestion de versions | Git, GitHub |
| CI/CD | GitHub Actions |
| Tests frontend | Vitest, Vue Test Utils |
| Tests backend | Vitest, Supertest |

## 4. Architecture du dépôt

Le projet adopte une organisation monorepo :

```text
SmartCampus/
├── frontend/              # Application Vue.js
├── backend/               # API Express.js
├── docs/
│   └── openapi/           # Documentation de l'API
├── infrastructure/
│   └── keycloak/          # Configuration Keycloak
├── .github/
│   └── workflows/         # Pipelines CI/CD
├── .env.example           # Exemple de configuration
├── .gitignore
└── README.md
```

## 5. Prérequis

Les outils nécessaires au développement sont :

- Node.js
- npm
- Git
- Docker Engine
- Docker Compose
- Un éditeur de code (Visual Studio Code recommandé)

## 6. Installation du projet

### Cloner le dépôt

```bash
git clone URL_DU_DEPOT
cd SmartCampus
```

### Installer les dépendances du frontend

```bash
cd frontend
npm install
```

### Démarrer le frontend

```bash
npm run dev
```

Les instructions d'installation du backend et de l'infrastructure seront ajoutées au fur et à mesure de leur mise en place.

## 7. Gestion des branches Git

Les principales branches sont :

- `main` : version stable du projet.
- `develop` : branche principale de développement.
- `feature/nom-fonctionnalite` : développement d'une fonctionnalité.
- `fix/nom-correction` : correction d'une anomalie.

Les messages de commit suivent la convention Conventional Commits.

Exemples :

```bash
git commit -m "feat: add timetable module"
git commit -m "fix: correct authentication flow"
git commit -m "docs: update project documentation"
```

## 8. Sécurité et bonnes pratiques

- Les mots de passe des utilisateurs sont gérés par Keycloak.
- Les secrets ne doivent jamais être publiés dans Git.
- Les autorisations sont vérifiées côté backend.
- Les données sont organisées avec une base relationnelle PostgreSQL.
- Les API sont documentées avec OpenAPI 3.1.
- Les modifications sont intégrées progressivement et testées avant validation.

## 9. État du développement

Le projet est actuellement en phase de mise en place de son environnement de développement.

Les prochaines étapes comprennent :

1. Finalisation de la configuration Git.
2. Préparation des configurations de qualité et de tests.
3. Initialisation du backend.
4. Configuration de PostgreSQL et Prisma.
5. Mise en place de Keycloak.
6. Développement progressif des modules fonctionnels.
7. Automatisation des vérifications avec GitHub Actions.

---

**SmartCampus — Une plateforme numérique pour simplifier la gestion universitaire.**

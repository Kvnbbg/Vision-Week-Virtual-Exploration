# Vision Week

[Project map](PROJECT_MAP.md): entry points, change boundaries, interactions and checks.

## First contribution

Use the [contribution guide](CONTRIBUTING.md). A useful first contribution is to verify one local startup step or improve an architecture note. Include the platform and command you actually checked. [How these projects review contributions](https://github.com/Kvnbbg/kvnbbg/blob/main/CONTRIBUTING.md).

Vision Week is a full-stack template that pairs a Flutter client with a PHP Slim API, a realtime WebSocket service, MySQL, and Firebase services, so you get a cross-platform UI layer and well-documented backend responsibilities out of the box

![Logo](img/logo.png)

[![Contributors](https://img.shields.io/github/contributors/Kvnbbg/Vision-Week-Virtual-Exploration)](https://github.com/Kvnbbg/Vision-Week-Virtual-Exploration/graphs/contributors)
[![Issues](https://img.shields.io/github/issues/Kvnbbg/Vision-Week-Virtual-Exploration)](https://github.com/Kvnbbg/Vision-Week-Virtual-Exploration/issues)
[![Forks](https://img.shields.io/github/forks/Kvnbbg/Vision-Week-Virtual-Exploration)](https://github.com/Kvnbbg/Vision-Week-Virtual-Exploration/network)
[![Stars](https://img.shields.io/github/stars/Kvnbbg/Vision-Week-Virtual-Exploration)](https://github.com/Kvnbbg/Vision-Week-Virtual-Exploration/stargazers)
[![License](https://img.shields.io/github/license/Kvnbbg/Vision-Week-Virtual-Exploration)](https://github.com/Kvnbbg/Vision-Week-Virtual-Exploration/blob/main/LICENSE)

## Overview

**Vision Week** is an innovative web and mobile application offering a unique virtual zoo experience through VR headsets. Explore various paths with curated video content at each point of interest, available through a monthly subscription.

**Vision Week** est une application web et mobile innovante offrant une expérience de zoo virtuel unique avec des casques VR. Explorez divers chemins avec du contenu vidéo à chaque point d'intérêt, accessible via un abonnement mensuel.

## Évaluer le projet

Vision Week est un **prototype**, pas un service commercial annoncé comme disponible. Il n’y a pas de lien de démonstration publique confirmé.

- **Entreprise** : commencez par l’[architecture](ARCHITECTURE.md) pour voir la séparation Flutter, API et temps réel.
- **Communauté** : utilisez le [démarrage local](#instant-quickstart-local-web--backend) avec des données de test, puis ouvrez une issue avec la plateforme, les étapes et le résultat attendu.
- **Client** : le dépôt montre une approche de l’exploration virtuelle. L’hébergement, les contenus et l’accessibilité doivent être validés pour chaque projet.

## Laboratoire : archives Terre–Mars

Le zoo virtuel garde son parcours. Ce module séparé applique la même idée de points d’intérêt à deux archives scientifiques : [Perseverance à Rochette](https://science.nasa.gov/photojournal/perseverances-selfie-at-rochette/) et [Deep Discoverer en plongée](https://oceanexplorer.noaa.gov/multimedia/okeanos-explorations-express-ex2301-gallery-media-ex2301-dive03-zoanthid-colony-2/). La [recherche NASA sur les liaisons interrompues](https://www.nasa.gov/communicating-with-missions/delay-disruption-tolerant-networking/) motive le scénario, sans implémenter son protocole.

```bash
node --test tests/exploration-replay.test.mjs
python3 -m http.server 8765 --bind 127.0.0.1 --directory web
```

Ouvrir [le laboratoire local](http://127.0.0.1:8765/exploration-replay/). Le curseur rejoue une coupure, la conservation de la dernière observation et l’arrivée différée, sans rafraîchir une archive lors d’un doublon. Le bouton d’export produit un relevé JSON des références déjà reçues avec leurs organismes et leurs liens, sans exporter les secondes simulées comme des mesures. Tout le scénario fonctionne sans Internet ; ouvrir les sources officielles nécessite une connexion. Ce n’est ni un flux temps réel, ni un pilote de rover, ni un outil de décontamination. Les durées de liaison sont fictives ; seuls les faits d’archive sont sourcés.

## About the Project

**Vision Week** ran from March 1, 2024, to July 1, 2024. It seamlessly combines virtual exploration with real-world interactions, drawing inspiration from Apple Vision Pro and Meta.

**Vision Week** s'est déroulé du 1er mars 2024 au 1er juillet 2024, combinant une exploration virtuelle avec des interactions réelles, inspiré par Apple Vision Pro et Meta.

For a detailed overview of the project's architecture, please see [ARCHITECTURE.md](ARCHITECTURE.md).


## Table of Contents

- [Features](#features)
- [Technologies](#technologies)
- [Prototype](#prototype)
- [Installation](#installation)
- [Audit & Compliance Toolkit](#audit--compliance-toolkit)
- [Running the Backend](#running-the-backend)
- [Contributing](#contributing)
- [Future Development](#future-development)
- [Sponsor](#sponsor)
- [Acknowledgements](#acknowledgements)
- [Learn More](#learn-more)
- [Contributors](#contributors)
- [Useful Links](#useful-links)
- [Side Project for Fun](#side-project-for-fun)

## Features

- **Explore by Category**: Discover videos categorized by type of exploration.
- **Search Functionality**: Search for videos using keywords or location.
- **Detailed Information**: Learn more about each exploration.
- **Interactive Games**: Participate in engaging and educational games.
- **Latest News Updates**: Stay updated with the latest news.
- **User Data Management**: Efficiently manage user data.
- **Zoo Information**: Explore details about animals and their habitats.
- **Access Logs**: Track data access for transparency.
- **Future Interactive Experience**: User comments and ratings coming soon.
- **Multi-language Support**: Available in both French and English.
- **Dark/Light Mode**: Switch between dark and light themes based on user preference.

## Technologies

- **Frontend**: Dart (Flutter)
- **Backend**: PHP (API development)
- **Database**: MySQL

## Prototype

- [Prototype & Wireframe on Figma](https://codepen.io/Kvnbbg-the-animator/pen/VwOypXB)

## Installation

![Installation Process](img/install.png)

### Prerequisites

- Dart and Flutter SDK: [Installation Guide](https://flutter.dev/docs/get-started/install)
- Gradle: [Installation Guide](https://gradle.org/install/)
- MySQL: [Installation Guide](https://dev.mysql.com/doc/refman/8.0/en/installing.html)

### Instant Quickstart (local web + backend)

For a fully wired local environment in one command run:

```bash
./scripts/quickstart.sh web
```

The helper script launches the MySQL, Slim API, and WebSocket containers with Docker Compose and then serves the Flutter web experience on <http://localhost:5173>. Use `WEB_PORT=<port>` to override the port or `--skip-backend` if you already have the backend running elsewhere.

To build and optionally install an Android package immediately on a connected device, execute:

```bash
./scripts/quickstart.sh android
```

Add `--release` to generate a Play Store-ready `.aab` bundle or `--device <id>` to target a specific emulator/device over `adb`.

### Steps

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Kvnbbg/Vision-Week-Virtual-Exploration.git
   cd Vision-Week-Virtual-Exploration
   ```

2. **Run the Application**:
   - **Alternative**:
    ```bash
    chmod +x start_app.py
    ./start_app.py
    ```
   - **Web**: 
     ```bash
     flutter build web
     flutter run -d web
     ```
   - **Web Mobile**: 
     ```bash
     flutter run -d chrome
     ```
   - **Android/iOS (Release with Obfuscation)**:
     For enhanced security, build your release versions with obfuscation:
     ```bash
     # For Android APK
     flutter build apk --obfuscate --split-debug-info=./build/app/outputs/symbols
     # For Android App Bundle
     flutter build appbundle --obfuscate --split-debug-info=./build/app/outputs/symbols
     # For iOS
     flutter build ios --obfuscate --split-debug-info=./build/app/outputs/symbols
     ```
     (Note: Adjust `--split-debug-info` path as needed.)
   - **Desktop**:
     ```bash
     flutter build windows
     flutter build macos
     flutter build linux
     ```
     (Consider applying obfuscation to desktop builds if sensitive logic is present.)

## Audit & Compliance Toolkit

Pour préparer des audits (ANSSI, RGPD, clients B2B), le dépôt fournit un **pack prêt à l’emploi** :

- **Automatisation sécurité :**
  - [Analyse CodeQL](.github/workflows/codeql.yml)
  - [Dependabot](.github/dependabot.yml)
  - Pipeline CI renforcée avec scans Trivy/Snyk et DAST OWASP ZAP ([ci-cd.yml](ci-cd.yml))
- **Hardening infrastructure :** en-têtes HTTP, redirection HTTPS et rate limiting dans [nginx.conf](nginx.conf) et [default.conf](default.conf).
- **Gouvernance & conformité :**
  - [Politique de confidentialité](PRIVACY_POLICY_FR.md)
  - [Mentions légales](MENTIONS_LEGALES_FR.md)
  - [Disclaimer d’utilisation](DISCLAIMER.md)
  - [Registre des traitements](doc/compliance/registre_traitements.md)
  - [DPIA simplifiée](doc/compliance/DPIA_vision_week.md)
  - [Modèle RBAC](doc/security/rbac.md)

Consultez le récapitulatif [Audit-Ready Pack](doc/security/audit_ready_pack.md) pour les prochaines étapes recommandées.

Pour une vue d'ensemble synthétique de la fiabilité, des garanties de sécurité et des responsabilités restantes (TVA, conformité EU/France, etc.), référez-vous au [Template Readiness & Reliability Overview](doc/template_readiness.md).

## Running the Backend

1. **Install PHP**:
   - Download and install from [php.net](https://www.php.net/).

2. **Configure Database (MySQL)**:
   - Create a new database (e.g., `vision_week_db`) and user on your MySQL server.
   - **Review the checked-in schemas before importing anything**: [base schema](lib/database/create_tables.sql), [animals](lib/database/animals.sql), [videos](lib/database/videos.sql) and [messaging](lib/database/messaging_schema.sql). Start with an empty local database. These files are a starting point for inspection, not a verified production migration order.
   - Update the database credentials in `public/src/db_config.php` by setting the appropriate environment variables as outlined in that file.

3. **Start the HTTP API Server (Slim Application)**:
   - Navigate to the project root directory.
   - Ensure PHP is installed and accessible.
   - Start the server (which serves from the `public` directory):
     ```bash
     php -S localhost:8000 -t public
     ```
   - **API Documentation**: As API endpoints are developed in the Slim framework, they should be documented using OpenAPI (Swagger) specifications. Refer to `ARCHITECTURE.md` for more details.

### Running the WebSocket Server (for Real-time Messaging)

The real-time messaging features are handled by a separate WebSocket server.

1. **Ensure Composer Dependencies are Installed**:
   If you haven't already, install PHP dependencies:
   ```bash
   composer install
   ```

2. **Start the WebSocket Server**:
   Navigate to the project root directory and run:
   ```bash
   php server/websocket_server.php
   ```
   This will typically start the server on port 8080 (as configured in the script). Check the console output for the exact port.

   **Note**: This server needs to be running alongside the main web server (PHP Slim application) for messaging features to work.

## Testing & CI

- **Flutter Tests**: Run Flutter unit and widget tests using `flutter test`.
- **PHP Backend Tests**: PHPUnit is used for backend testing. Run tests using `composer test` (this executes `phpunit`). Ensure you have run `composer install` first.
- **Continuous Integration (CI)**: A CI pipeline is set up using GitHub Actions (see `.github/workflows/ci.yml`). It automatically runs linters and tests on pushes and pull requests to main development branches.

## Contributing

We welcome contributions to improve this project! Feel free to fork the repository and submit pull requests with your enhancements.

Refer to our [CONTRIBUTING](CONTRIBUTING.md) guide for more details.

## Future Development & MVP Focus

The goal is to deliver a compelling Minimum Viable Product (MVP) that validates the core virtual zoo experience and subscription model. Future development will be prioritized accordingly:

**Core MVP Features (Must-Haves):**
- **Robust Backend & Data Management**: Complete the PHP/Slim backend to reliably manage essential data:
    - Video content metadata (paths, descriptions, points of interest).
    - Curated exploration paths.
    - Basic zoo information (animals, habitats linked to videos).
- **Subscription Management**: Implement core subscription plans and payment gateway integration (e.g., Stripe, PayPal) to enable the monthly subscription model.
- **Core VR Experience**: Ensure the basic VR exploration with curated video content at points of interest is functional and engaging on target VR headsets.
- **User Authentication**: Solidify user authentication using Firebase Auth.

**Post-MVP Enhancements (Should/Could-Haves, for iterative development):**
- **Video Platform Integration**: Integrate with platforms like YouTube or Vimeo for more scalable video hosting and streaming, if direct hosting becomes a bottleneck.
- **User Interactions**: Enable user comments and ratings on videos or points of interest to build community. (Consider Firebase for this).
- **Enhanced VR Features**: Improve VR experiences with more interactive elements, better graphics, and smoother navigation based on user feedback.
- **Educational Resources**: Add detailed educational resources, quizzes, or guided tours related to the animals and exhibits.
- **Admin Panel**: Develop a web-based admin panel for managing content (videos, paths, zoo information, users, subscriptions).
- **Advanced Search & Filtering**: Improve search functionality with more filters (e.g., animal type, region, duration).
- **Personalization (AI-driven)**: Offer AI-driven personalized exploration paths or content recommendations based on user behavior and preferences.
- **Progressive Web App (PWA)**: Enhance the web version with PWA capabilities for an installable, app-like experience and potential offline features.

## User Documentation

To ensure a positive user experience, especially for the novel VR interactions, consider:
- **In-App Onboarding**: Clear, concise guidance within the app for first-time users, explaining navigation, controls, and key features.
- **Simple FAQ/Help Section**: A readily accessible section answering common questions or troubleshooting basic issues.

## Sponsor

Your sponsorship helps cover hosting, domain registration, and development tools.

Read more on [SPONSORING](SPONSORING.md) Vision Week.

Thank you for your support!

## Acknowledgements

This project was created by Kevin MARVILLE for STUDI. Many thanks to [STUDI](https://studi.com) for their support.

## Learn More

For more information, visit [kvnbbg.fr](https://kvnbbg.fr).

- [Android developer readiness for 2025](doc/android_developer_updates_2025.md)
- [Secure deployment & try-it-now playbook](doc/deployment_documentation.md)

## Contributors

[![GitHub contributors](https://contrib.rocks/image?repo=Kvnbbg/Vision-Week-Virtual-Exploration)](https://github.com/Kvnbbg/Vision-Week-Virtual-Exploration/graphs/contributors)

We appreciate all contributors who have helped improve this project.

## Running Backend Services with Docker (Recommended for Development)

For a consistent development environment, you can use Docker and Docker Compose to run the backend services (Slim API, WebSocket Server, MySQL Database).

### Prerequisites
- Docker: [Install Docker](https://docs.docker.com/get-docker/)
- Docker Compose: [Install Docker Compose](https://docs.docker.com/compose/install/) (Often included with Docker Desktop)

### Steps
1.  **Navigate to the project root directory** (where `docker-compose.yml` is located).
2.  **Build and start the services**:
    ```bash
    docker-compose up --build
    ```
    - The `--build` flag ensures images are built if they don't exist or if Dockerfiles have changed.
    - To run in detached mode (in the background), use `docker-compose up -d --build`.
3.  **Accessing services**:
    -   **Slim API**: `http://localhost:8000`
    -   **WebSocket Server**: `ws://localhost:8080`
    -   **MySQL Database**: Connect using a MySQL client to `localhost:3306` (credentials are in `docker-compose.yml` and used by the PHP services via environment variables).
4.  **Stopping the services**:
    ```bash
    docker-compose down
    ```
    - To stop and remove volumes (like `mysql_data`): `docker-compose down -v`

**Note on Database Initialization**:
The `docker-compose.yml` for `mysql_db` can be configured to automatically import `.sql`, `.sql.gz`, or `.sh` scripts placed in a directory mounted to `/docker-entrypoint-initdb.d` in the MySQL container. You might want to copy your schema files (e.g., from `lib/database/`) into a dedicated `docker-init-db/` folder in your project root and then add this volume mount to the `mysql_db` service in `docker-compose.yml`:
```yaml
# In docker-compose.yml, under services.mysql_db.volumes:
# - ./docker-init-db:/docker-entrypoint-initdb.d
```
This will ensure your database schema is created when the MySQL container starts for the first time.

## Author / Credits

This project is developed and maintained by **Kevin Marville**.

-   **Website**: [kvnbbg.fr](https://kvnbbg.fr)
-   **Instagram**: [@techandstream](https://instagram.com/techandstream)

## Useful Links

- [Discussion](https://github.com/Kvnbbg/Vision-Week-Virtual-Exploration/discussions)
- [Insight](https://github.com/Kvnbbg/Vision-Week-Virtual-Exploration/settings/access)

## Side Project for Fun

Check out my side project, TurboZoo:
- [GitHub](https://github.com/Kvnbbg/TurboZoo)
- [Replit](https://replit.com/@kvnbbg/TurboZoo)
- [First Version Video](https://www.youtube.com/watch?v=iS9uFwMw1SM)

## Deployment Strategy

A robust deployment strategy is key for delivering updates efficiently and maintaining stability. Consider the following:

**Current Considerations (as per project setup):**
- The Flutter web application can be deployed as static files to services like Netlify or Vercel.
- The PHP/Slim backend API will need a hosting environment that supports PHP (e.g., traditional web hosts, VPS, or container platforms like Docker via Back4App, AWS Elastic Beanstalk, Google Cloud Run).

**Recommendations:**
- **CI/CD Pipeline:** Implement a Continuous Integration/Continuous Deployment (CI/CD) pipeline (e.g., using GitHub Actions, GitLab CI/CD, Jenkins) to automate testing, building, and deployment for both the Flutter app and the PHP backend.
- **Environment Configuration:** Manage environment-specific configurations (e.g., database credentials, API keys) securely, typically using environment variables (as implemented for `db_config.php`). Do not commit sensitive configuration directly to the repository.
- **Semantic Versioning:** Adopt semantic versioning (e.g., `MAJOR.MINOR.PATCH`) for releases to clearly communicate the nature of changes.
- **Staged Rollouts (Mobile):** For mobile app updates (iOS/Android), utilize the staged rollout features provided by the Apple App Store and Google Play Store to gradually release new versions to users, monitoring for issues before a full rollout.
- **Database Migrations (Backend):** Implement a strategy for managing database schema changes (migrations) as the backend evolves. Tools like Phinx or Doctrine Migrations can be used with PHP.
- **Monitoring & Rollback:** Ensure adequate monitoring is in place post-deployment (leveraging observability tools). Have a plan for quick rollbacks to a previous stable version if critical issues arise.

**Note on Current Deployment Section in README:**
The current "Deployment" section mentions Netlify (good for Flutter web) and Back4App (for Docker containers - could host the PHP backend). The "Alternative Deployment Options" for Vercel also suits Flutter web. This strategy should be expanded with CI/CD and other best practices mentioned above. The reference to "Node.js application" for Back4App/Vercel should be updated if the primary backend is PHP.

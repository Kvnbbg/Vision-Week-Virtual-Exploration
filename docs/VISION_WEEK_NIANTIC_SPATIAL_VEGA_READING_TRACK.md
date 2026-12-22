# Vision Week — Piste de lecture intégrale  
## Niantic Spatial (bilan de fin d’année) & Vega  
### Système destiné à aider les humains et les machines à se localiser

**Statut :** piste de lecture / inspiration / cartographie conceptuelle  
**Date de rédaction :** 2026-12-22  
**Périmètre :** Vision-Week-Virtual-Exploration (Flutter · API PHP Slim · WebSocket · MySQL · Qdrant)  
**Règle stricte :** aucune intégration existante n’est présumée. Le cœur « visite immersive quotidienne » (zoo virtuel, musées, points d’intérêt vidéo) reste intact. Vega et Niantic Spatial sont traités ici comme matériau de lecture, de veille technologique et de future extension dual-use optionnelle.

---

## 1. Contexte de fin d’année 2026 — Qui est Niantic Spatial ?

Niantic Spatial est la société issue de la scission spatiale de Niantic après la cession de l’activité jeux (dont Pokémon GO) à Scopely. Elle se positionne explicitement sur l’**intelligence spatiale pour le monde physique** (« physical AI ») plutôt que sur la génération de mondes fictionnels.

En décembre 2026, l’entreprise a formalisé son offre autour de **Vega**, présenté comme un *foundation model for physical AI*. Le message central est clair :

> Les modèles génératifs imaginent des mondes plausibles. Vega est conçu pour aider les machines (et les humains équipés de caméras) à **comprendre et se localiser dans le monde réel** — avec géométrie métrique, cartes neurales compactes et robustesse aux changements d’apparence.

Sources primaires de référence pour cette piste de lecture :
- Blog officiel « Introducing Vega » (8 décembre 2026) — nianticspatial.com/blog/vega  
- Blog « Vega for Localization » — nianticspatial.com/blog/vega-localization  
- Pages produits Localization & Understanding  
- Couverture contemporaine (MIT Technology Review, Unite.AI, etc.) pour le contexte industrie

**Point de vigilance éthique / données (à lire aussi) :**  
Niantic Spatial a clarifié publiquement que, depuis le passage sous Scopely, les données Pokémon GO ne sont **pas** partagées avec Niantic Spatial. Toute discussion historique sur les scans de joueurs doit être lue avec cette frontière en tête. La piste de lecture ci-dessous se concentre sur les capacités techniques annoncées de Vega en décembre 2026, pas sur un jugement de valeur des pratiques passées.

---

## 2. Ce que fait Vega — Trois capacités unifiées

Vega est présenté comme un modèle multimodal unifié (architecture mixture-of-experts) qui traite plusieurs types d’entrées spatiales avec les **mêmes poids** : vidéo téléphone, caméra 360°, drones, LiDAR, imagerie aérienne, archives historiques, même certaines scènes sous-marines anciennes.

### 2.1 Reconstruction métrique (3D Gaussian splats + mesh)

- Entrée ordinaire → reconstruction photoréaliste **à l’échelle métrique**.  
- Surfaces difficiles (verre, miroirs, feuillage) mieux gérées que beaucoup de pipelines classiques.  
- Sortie : Gaussian splat (rendu temps réel, détails de vue dépendants) + mesh aligné (utile pour simulation / collision / inspection).  
- Approche **feed-forward** (un passage) plutôt qu’optimisation longue par scène.  
- Coût de calcul qui **scale avec la taille et le détail du lieu**, pas avec le nombre brut d’images.

**Chiffres revendiqués (source entreprise, non indépendamment vérifiés ici) :**
- ~15× plus rapide que leur précédent pipeline SOTA sur entrées standard.  
- 1 minute de vidéo 360° → ~1 minute de reconstruction (vs ~25 min auparavant).  
- Survey drone ~25 acres → < 2 minutes.  
- Site sous-marin 1 359 images → 2 min 47 s (1 GPU).  
- Échelle ville : > 500× plus rapide ; démonstration San Francisco (aerial + street) en un week-end comme un seul splat de ~15 milliards de Gaussians.

### 2.2 Localisation visuelle (Visual Positioning / VPS)

C’est le cœur de la promesse « aider les humains et les machines à se localiser » :

- Compilation des images de mapping en une **neural map** compacte (quelques Mo par rue / zone).  
- Les images d’origine ne sont plus nécessaires après compilation.  
- Localisation d’une nouvelle image (position + orientation 6DoF) en **< 100 ms** en moyenne.  
- Robustesse revendiquée : nuit, angles extrêmes, saisons, années plus tard, y compris photos historiques / cartes postales anciennes.  
- Map-free relocalization (une seule image de référence) : classement #1 sur le leaderboard public cité, erreurs de l’ordre de 0,23–0,29 m selon configurations.  
- Sur cinq benchmarks publics de localisation : erreur moyenne de positionnement citée autour de 17 cm dans certaines synthèses presse ; performance particulièrement marquée sur les cas « durs ».

Cas d’usage mis en avant :
- GPS refusé / dégradé (canyons urbains, intérieur, défense, sites industriels).  
- Localisation sol ↔ aérien (drone map → caméra au sol).  
- Cartes privées de site + positionnement global.

### 2.3 Understanding (couche sémantique en construction)

- Requêtes en langage naturel sur la carte 3D (« où est l’extincteur ? », « vanne de pression »).  
- Pas besoin de labellisation manuelle exhaustive pour chaque objet.  
- Suivi des changements dans le temps (ce qui est apparu / disparu / déplacé).  
- Descripteurs par point (géométrie, matériau, contexte) pour un raisonnement spatial.

---

## 3. Applications annoncées (industrie)

| Domaine | Usage illustratif |
|---------|-------------------|
| Opérations terrain / inspection | Localiser un actif mappé avant intervention ; robots d’inspection |
| Embodied AI / robots | Real-to-sim : reconstruire le site réel → entraîner / valider en simulation (ex. NVIDIA Isaac Sim / OpenUSD) → localiser le robot sur le même référentiel une fois déployé |
| Défense & intelligence | Navigation GPS-denied, répétition de mission, positionnement absolu |
| Collectivités / simulation | Ex. Rancho Cordova (CA) — mapping drone de plusieurs km² pour simulation trafic ; pilotes cités avec Singapour |
| Livraison / flottes | Pilotes mentionnés avec acteurs de robots de livraison (ex. Coco Robotics) |

Early access : intégrations custom déjà ouvertes ; disponibilité générale annoncée pour **janvier 2027**.

---

## 4. Pourquoi cette piste de lecture pour Vision Week ?

Vision-Week-Virtual-Exploration est aujourd’hui un système de **visites immersives** multiplateformes (casque / navigateur / smartphone) avec :
- Client Flutter  
- API REST + WebSocket temps réel  
- Persistance MySQL  
- Indexation vectorielle Qdrant (déjà présente pour similarité visuelle / points d’intérêt)

La piste Vega n’implique **aucune modification immédiate** de ce cœur. Elle sert de **cadre de lecture et de veille** pour trois raisons stratégiques alignées avec l’architecture Dual-Use déjà formalisée ailleurs dans l’atelier :

1. **Localisation partagée humain ↔ machine**  
   Vision Week parle déjà de « points d’intérêt » et de navigation immersive. Vega formalise une façon industrielle de passer d’une visite « jolie » à une visite **métrique et localisable** (où suis-je exactement dans le jumeau ?).

2. **Pont naturel vers les extensions dual-use déjà cartographiées**  
   - Cockpit XR de téléopération rover / satellite (latence Terre-Lune, position fantôme).  
   - Jumeau numérique ROV abyssal + bathymétrie.  
   - Télé-inspection de zones contaminées / dépollution sans exposer d’opérateur.  
   Dans tous ces cas, une neural map + localisation visuelle robuste (même sans GPS) est un brique conceptuelle pertinente — **à étudier**, pas à brancher demain.

3. **Qdrant déjà là**  
   L’index vectoriel existant peut, un jour, stocker des embeddings ou des descripteurs de patches issus de reconstructions ou de requêtes sémantiques (« trouve les zones qui ressemblent à… »). Cela reste une piste, pas un engagement.

### Ce que l’on **ne** fait pas dans cette piste

- On ne prétend pas que Vision Week utilise déjà Vega ou Niantic Spatial.  
- On ne revendique aucune API, aucun contrat, aucun dataset Niantic.  
- On ne transforme pas le mode « Visite VR zoo / musée » en outil industriel.  
- On n’ajoute pas de dépendance runtime à un service propriétaire fermé.

---

## 5. Structure de lecture recommandée (parcours Vision Week)

**Niveau 1 — Comprendre (1–2 h)**  
1. Lire le blog officiel « Introducing Vega ».  
2. Lire « Vega for Localization ».  
3. Parcourir les pages produits Localization et Understanding.  
4. Noter les chiffres de performance **en les marquant explicitement comme revendiqués par l’éditeur**.

**Niveau 2 — Comparer avec Vision Week (atelier)**  
- Lister les briques déjà présentes : Flutter multiplateforme, WebSocket temps réel, Qdrant, points d’intérêt.  
- Pour chaque brique, écrire une phrase « ce que Vega ferait en plus / autrement » sans écrire de code.  
- Identifier les écarts de maturité (visite immersive vs reconstruction métrique + localisation 6DoF < 100 ms).

**Niveau 3 — Dual-use mapping (aligné UbuntuBoost / Streams dual-use missions)**  
- Relier mentalement :  
  - Reconstruction métrique ↔ jumeau pour téléopération / ROV.  
  - Neural map + localisation ↔ position partagée équipage / robot / opérateur.  
  - Understanding sémantique ↔ recherche d’objets ou de zones (extincteur, vanne, débris, sargasses…).  
- Ajouter éventuellement des **missions dual-use** légères dans le catalogue Trinity (lecture, pas implémentation) :  
  - « Lire le blog Vega Localization » → XP + badge « Cartographe Neural ».  
  - « Documenter un cas d’usage GPS-denied pour un scénario Vision Week » → Solar Credits / Bundle Points.  
  - Partage d’un résumé avec un amigo-équipage → wave Nucleus.

**Niveau 4 — Veille continue (après janvier 2027)**  
- Suivre la disponibilité générale et les premiers retours indépendants.  
- Surveiller les formats d’export (USDZ, mesh + splat, neural map) et la possibilité d’hébergement on-prem / air-gapped.  
- Réévaluer uniquement si un besoin client ou une opportunité open-source claire apparaît.

---

## 6. Glossaire rapide pour l’équipe Vision Week

| Terme | Sens opérationnel dans cette piste |
|-------|-------------------------------------|
| **Neural map** | Résumé compact, machine-readable, d’un lieu ; suffit à localiser une nouvelle image sans retenir toutes les photos de mapping |
| **Feed-forward reconstruction** | Prédiction de la scène en un passage (vs optimisation longue par scène) |
| **6DoF pose** | Position (x,y,z) + orientation (roll, pitch, yaw) de la caméra |
| **Map-free relocalization** | Localisation à partir d’une seule image de référence |
| **Real-to-sim** | Reconstruire le vrai site → entraîner / tester en simulation → redéployer sur le même référentiel |
| **VPS** | Visual Positioning System — positionnement par vision plutôt que (ou en complément de) GPS |
| **Mixture-of-experts** | Sous-modules spécialisés (reconstruction, localisation, understanding…) partageant une mémoire de lieu |

---

## 7. Lien avec l’architecture Dual-Use déjà en place

Rappel des couches (UbuntuBoost / Streams dual-use missions) :

- **Couche 0** — Cœur quotidien Vision Week : visites immersives, points d’intérêt, multiplateforme. **Ne pas toucher.**  
- **Couche 1** — Adapters optionnels : un futur `SceneProvider: TelemetryStream` ou `LocalizationProvider` pourrait, un jour, consommer des poses ou des neural maps — uniquement en mode expérimental / simulation.  
- **Couche 2** — Connecteurs scientifiques / industriels : Vega est ici un **objet de lecture**, au même titre qu’Open MCT, ROS 2 ou MARIDA. Pas un connecteur livré.

Toute future expérimentation devra respecter le manifeste déjà formalisé :
1. Daily Human Use sans régression.  
2. Résilience terrestre / écologique.  
3. Adapters marine & space **expérimentaux / simulation uniquement**.

---

## 8. Livrables concrets de cette piste (ce document)

- [x] Bilan de fin d’année Niantic Spatial contextualisé.  
- [x] Présentation complète de Vega (reconstruction, localisation, understanding).  
- [x] Chiffres de performance explicitement attribués à la source éditeur.  
- [x] Cas d’usage industriels listés.  
- [x] Mapping conceptuel vers Vision Week **sans présomption d’intégration**.  
- [x] Parcours de lecture progressif (niveaux 1→4).  
- [x] Glossaire et ancrage Dual-Use.  
- [x] Ouverture gamification légère (missions de lecture / partage amigo) optionnelle.

---

## 9. Prochaines actions possibles (non bloquantes)

1. Créer une issue / RFC « Vision Week — Vega Reading Track » dans le dépôt concerné (si public) avec ce document en pièce jointe.  
2. Ajouter 1–2 entrées dans `dual-use-missions.ts` (lecture + résumé partagé) si l’on souhaite gamifier la veille.  
3. Surveiller janvier 2027 (GA) et les premiers retours terrain indépendants.  
4. Ne rien brancher tant qu’un besoin utilisateur clair (téléopération, inspection, GPS-denied) n’existe pas dans le périmètre produit.

---

*Document rédigé pour servir de référence unique, longue et intégrale.  
Vision Week reste un outil de visite immersive du quotidien.  
Vega est une carte du possible pour demain — lue, comprise, non présumée intégrée.*

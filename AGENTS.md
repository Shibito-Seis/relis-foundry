# RE:LIS — RE: Lost in Space

Système `relis`, [dépôt officiel](https://github.com/Shibito-Seis/relis-foundry), branche `main`. Cible historique Foundry VTT 14.365 sur The Forge. Vérifier la cible effective dans [system.json](system.json) et les décisions du concepteur.

## À chaque reprise

1. Lire les [conventions générales](../../AGENTS.md), le [suivi privé](../../ETAT_PROJET.md), les [protections techniques](docs/conventions-techniques.md) et les consignes locales. Dans un clone autonome, retrouver auprès du concepteur les références privées manquantes. Ne pas déduire une règle ou une validation de leur absence.
2. Vérifier la racine Git, la branche, les remotes, l’index, les modifications et les fichiers non suivis. Comparer HEAD, sources locales, branche distante, dernière Release et différentiels disponibles. Une archive `relis-foundry-update` requiert sa base complète. Examiner les conflits avant intégration.
3. Avant tout lot ou correctif, lire intégralement les sections pertinentes de la dernière Bible validée, historique, addenda, dépendances, roadmap et décisions postérieures. Examiner le code, les tests et les [matrices](docs/). Préserver identité et historique des documents. Ne rien inventer. Soumettre les contradictions importantes avant de modifier une règle.
4. Tenir avec les sources une matrice par lot reliant exigence canonique, implémentation, contrôle automatisé et recette utilisateur. Distinguer implémenté, provisoire, différé avec lot cible et non vérifié. Relire la matrice et la Bible avant clôture. Un test statique ou un correctif validé ne démontre ni le comportement réel ni la couverture d’une fonction absente.

## Livraison technique

Relire [package.json](package.json), [qualité](.github/workflows/quality.yml) et [publication](.github/workflows/release.yml) avant exécution. Adapter les commandes si le dépôt évolue.

- Utiliser Node 24, npm, unzip et zip (tar.exe intégré sous Windows pour la construction). Exécuter `npm ci` puis `npm run package`. Cette commande inclut `npm test`, puis `content:build` et [l’assemblage](tools/package-release.mjs).
- `npm test` enchaîne `content:check` (validation et génération déterministe), `typecheck`, `lint`, `format:check`, `test:unit` (dont non-régressions), `build` (Vite) et `validate:package`. Voir [contenu](tools/personal-content.mjs) et [validation](tools/validate-package.mjs).
- Comparer la version de package.json, les deux champs du paquet racine dans package-lock.json, system.json, [src/config.ts](src/config.ts), [README](README.md), [CHANGELOG](CHANGELOG.md), [déploiement](DEPLOIEMENT_THE_FORGE.md), matrices et URL de téléchargement. Aucun remplacement global dans le verrou ni changement accidentel des dépendances. Vérifier le tag prévu avec `node tools/validate-release-tag.mjs vX.Y.Z` en substituant la version réelle.
- Inspecter les entrées et exécuter `unzip -t` sur chaque ZIP produit, y compris différentiel, sources complètes et installable lorsqu’ils sont fournis. Contrôler le manifeste à la racine du paquet et les packs déclarés. Examiner `git status -sb`, `git diff`, `git diff --cached`, les fichiers non suivis et les contrôles `--check` avant livraison.
- Rapporter les résultats réellement obtenus, échecs, contrôles impossibles et conditions de relance. Ne jamais neutraliser un contrôle, supprimer un test sans justification ou assimiler les automatismes à une validation Foundry.

## Autorisations

Recette bloc par bloc par le concepteur seul en MJ sur The Forge avec données locales supprimables. Aucun tiers avant certification finale, navigateur automatisé, contrôle visuel par navigateur ou simulation Foundry sans demande explicite. Ne pas clore une recette en attente.

Sans autorisation explicite, aucun écrasement local, nettoyage ou reset destructif, push forcé, suppression de branche, publication de Release ou intervention sur le monde hébergé. Exclure les documents privés de l’index et des livrables publics. Présenter le bilan avant publication sauf mandat permanent explicite. Un push de tag `v*` ou le lancement manuel du workflow peut publier ou remplacer un asset GitHub Releases. Le guide de déploiement ne vaut pas autorisation.

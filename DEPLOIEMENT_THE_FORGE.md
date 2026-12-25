# Publication sur GitHub et The Forge

RE:LiS - Origin's · version 0.9.6. Contenu 1.4.3, schéma Item 7.

## Mise à jour 0.9.6 depuis le navigateur uniquement

Cette procédure part du dépôt `main` contenant déjà la v0.9.5. Utiliser un
Codespace, qui reste entièrement dans le navigateur et évite les limites du
glisser-déposer GitHub :

1. Sur la page du dépôt, choisir **Code → Codespaces → Create codespace on main**.
2. Dans l’explorateur du Codespace, téléverser
   `relis-foundry-update-v0.9.6.zip` à la racine du dépôt.
3. Ouvrir le terminal intégré et vérifier la cible avec `git rev-parse --show-toplevel`
   puis `git status --short`.
4. Décompresser la mise à jour dans un répertoire temporaire avec
   `mkdir -p /tmp/relis-update-096 && unzip -q relis-foundry-update-v0.9.6.zip -d /tmp/relis-update-096`.
5. Copier la racine fournie sur le dépôt avec
   `rsync -a /tmp/relis-update-096/relis-foundry/ ./`.
6. Supprimer seulement l’archive téléversée avec
   `rm relis-foundry-update-v0.9.6.zip`, puis contrôler `git status --short`.
7. Exécuter `npm ci && npm run package`, puis `git add -A`,
   `git commit -m "Release 0.9.6 - achats et illustrations"` et `git push origin main`.

L’archive update contient uniquement la différence entre les sources v0.9.5 et
v0.9.6, sous la racine `relis-foundry/`. Cette procédure évite les erreurs HTTP
400/429 du téléversement fichier par fichier.

## 1. Créer le dépôt

Sur le compte `Shibito-Seis`, créer un dépôt public vide nommé `relis-foundry`, avec
la branche principale `main`. Ne pas ajouter de licence automatique : le fichier
`LICENSE` du projet contient la politique « Tous droits réservés ».

Déposer ensuite l’intégralité du contenu du dossier `relis-foundry` à la racine du
dépôt. Le fichier `system.json` doit donc être directement visible à cette adresse :

`https://github.com/Shibito-Seis/relis-foundry/blob/main/system.json`

## 2. Laisser GitHub vérifier le paquet

L’onglet Actions doit exécuter le workflow `Qualité`. Il vérifie TypeScript, le
formatage, les tests unitaires, le build et le manifeste.

## 3. Publier une nouvelle Release

Contrôler le titre, le guide et l’entrée de version dans CHANGELOG.md avec la chaîne qualité. Après synchronisation sans forçage, attendre le succès de Qualité sur le commit exact de main. Vérifier que le tag et la Release sont absents. Créer le tag annoté v0.9.6 sur ce commit et pousser uniquement ce tag. Le workflow Publier une Release Foundry construit et joint relis-v0.9.6.zip. Vérifier le manifeste public et le paquet téléchargé. Ne jamais republier un tag existant.

Ne pas créer manuellement une archive différente : le ZIP automatisé garantit que
`system.json` se trouve à sa racine et que les sources de développement ne sont pas
livrées à Foundry.

## 4. Installer sur The Forge

Utiliser l’URL de manifeste suivante dans le gestionnaire de systèmes :

`https://raw.githubusercontent.com/Shibito-Seis/relis-foundry/main/system.json`

Le manifeste téléchargera alors :

`https://github.com/Shibito-Seis/relis-foundry/releases/download/v0.9.6/relis-v0.9.6.zip`

## 5. Recette 10-D3

1. Créer un monde avec le système `RE:LiS - Origin's`.
2. Ouvrir la console du navigateur et vérifier l’absence d’erreur rouge `relis`.
3. Ouvrir l’ancien Personnage de recette 10-C et confirmer sa conservation.
4. Suivre la recette `RE-LIS_Recette10_D3_v0.9.6.md` fournie avec les
   livrables de développement.
5. Vérifier le chargement, la version, la conservation des inventaires, les 24 compendiums Item et le compendium de 26 Journaux d’Ascendance. Le pipeline, les comptes et les références strictes sont contrôlés par GitHub Actions.
6. Actualiser le navigateur et confirmer la persistance. Le schéma reste 7 et aucune migration de monde n’est ajoutée. Effectuer la recette seul ; ne solliciter aucun autre participant avant la procédure finale.
7. Signaler la version Foundry affichée, les erreurs de console et l’étape exacte
   du premier échec éventuel.

## Recette 0.9.6

Arrêter le monde avant de remplacer le système, puis le relancer après installation. Vérifier 0.9.6 dans le manifeste et les pieds de fiches Actor et Item. Conserver une sauvegarde du monde. L’archive update conserve la racine relis-foundry/ et contient uniquement les fichiers modifiés depuis la v0.9.5 ; l’archive installable construite par GitHub Actions a `system.json` à sa racine. Le schéma reste 7 et aucune migration n’est déclenchée. Ne pas utiliser un remplacement global de version sur package-lock.json.

Exécuter `RE-LIS_Recette10_D3_v0.9.6.md`, reprise en E4 et illustrations puis E6, E7 et F après contrôle de la version installée. Recette seul en MJ, aucune invitation d’un autre utilisateur et aucun contrôle visuel automatisé par navigateur. La clôture de 10-D3 attend la validation explicite.

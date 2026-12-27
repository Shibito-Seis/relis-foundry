# 10-D3 — Matrice de conformité v0.9.7

Base exacte : Bible v172, audit personnel 0.8.4 validé et catalogues canoniques 10-K2-P. 10-D3 reste en recette jusqu’à validation explicite de l’utilisateur.

| Exigence canonique                       | Implémentation v0.9.7                                                                                                                                                 | Contrôle automatisé                                        | Recette |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ------- |
| Douze étapes dans l’ordre validé         | Voie en 5, Attributs en 6, Compétences en 7 ; navigation latérale à icônes et pied fixe                                                                               | `character-creation.test.ts`                               | B1      |
| Brouillon reprenable sans Actor partiel  | Flag utilisateur versionné, sauvegarde automatique/manuelle ; `Actor.create` uniquement à la confirmation                                                             | tests du modèle et inspection de source                    | B2–B3   |
| Création finale idempotente              | `draftId` recherché avant écriture ; double confirmation renvoie l’Actor existant                                                                                     | test du contrat de source                                  | B8      |
| Catalogues réels, aucune liste parallèle | sélecteurs chargés depuis `game.packs`, recherche instantanée accent-insensible, fenêtre redimensionnable, barre verticale visible et lecture ouverte au premier plan | tests de contenu et de sélecteur                           | B4–B7   |
| Attributs de niveau 1                    | Ascendance, Profil standard/marqué, Voie, quatre augmentations distinctes                                                                                             | `character-creation.test.ts`                               | B5      |
| Compétences Qualifiées                   | deux de Profil en étape 4, obligatoires et quota de Voie en 5, puis `1 + Intelligence positive` choix libres en 7 ; Favori purement visuel                            | `character-creation.test.ts`                               | B6      |
| PV et réserves naturelles                | `PV Ascendance + Niveau × (PV Voie + Vigueur)` et profils Mana/Prana/Flux                                                                                             | `character-creation.test.ts`                               | B7      |
| Dotations gratuites                      | matériel de Profil, Voie et Spécialisations choisi par source depuis les vrais compendiums sans toucher au budget personnel                                           | `character-creation.test.ts`                               | B7      |
| Budget et achats                         | 5 000 crédits séparés ; paquetages ou Items isolés niveau 1, quantités ajustables et solde matérialisé en crédit physique                                             | `starting-equipment.test.js`, `character-creation.test.ts` | B7      |
| Création strictement niveau 1            | Niveau visible et verrouillé ; une altération de brouillon bloque la confirmation                                                                                     | `character-creation.test.ts`                               | B6      |
| Contraintes Atouts / Handicaps           | valeurs, relations, effets et choix fermés structurés ; détail narratif attaché à chaque sélection                                                                    | `character-creation.test.ts`, `k2-content.test.js`         | B6–B8   |
| Nature corporelle                        | biologique sauf IAA synthétique ; valeur déduite de l’Ascendance, non choisie librement                                                                               | `k2-content.test.js`                                       | B5      |
| Affectations                             | quatre Postes principaux uniques séparés des sept Postes secondaires, un de chaque à la création                                                                      | tests de règle et de contenu                               | B9      |
| Portrait et Token                        | sélection par `FilePicker`, aperçu, retrait et validation des extensions avant création                                                                               | test de source et validation de règle                      | B10     |
| Échec de finalisation                    | aucun appel de suppression si Foundry n’a retourné aucun Actor                                                                                                        | test du contrat de source                                  | B12     |
| Sélection manuelle proche de PF2e        | loupe de compendium, recherche, référence active et corbeille explicite                                                                                               | `character-build-view.test.js`                             | C1–C4   |
| Données héritées préservées              | doublons diagnostiqués ; aucune Ascendance n’est supprimée automatiquement                                                                                            | `character-build-view.test.js`                             | C2      |
| Remplacement manuel non destructif       | l’ancienne référence devient historique ; seule la corbeille confirmée retire l’Item                                                                                  | `character-build-view.test.js`                             | C4      |
| Construction hors inventaire             | types de construction exclus du bloc `relatedItems`, panneaux Identité/Progression dédiés                                                                             | test de gabarit                                            | C1      |
| Permissions                              | boutons d’écriture rendus avec `data-owner-control`, services revérifiant propriétaire/MJ                                                                             | test de gabarit                                            | C4      |
| Journaux d’Ascendance                    | 26 `JournalEntry` dérivées des descriptions des Ascendances sélectionnables                                                                                           | `ancestry-journals.test.js`, compilation LevelDB           | D1      |
| DialogV2 0.4.1                           | racine `div` nue ; classe portée par l’enfant du navigateur                                                                                                           | test de source et non-régressions existantes               | D3      |
| Schéma et migrations                     | paquet 0.9.7, contenu 1.4.3, schéma Item 7, aucune migration                                                                                                          | manifeste, tests, validation du paquet                     | A/D     |

## Frontières conservées

- 10-D4 conserve progression, choix différés après création et réentraînement.
- 10-D5 conserve plusieurs Corps, Présentations, portraits, Tokens et Garde-Robe complète.
- 10-F conserve l’exécution des Actions, effets passifs en combat et automatismes de rechargement.
- 10-J conserve les comptes bancaires et opérations ; 10-D3 ne crée qu’un Item de crédits physiques lorsque ce choix est explicitement résolu.
- Toute option obligatoire doit être résolue avant finalisation. Un emplacement secondaire réservé ne produit rien.

## Contrôles supplémentaires

| Cas       | Résultat attendu                                              | Contrôle local                                                 | Recette |
| --------- | ------------------------------------------------------------- | -------------------------------------------------------------- | ------- |
| B4        | Lire et fermer une fiche en conservant recherche et sélection | DialogV2 non modal, essai visuel requis                        | B4      |
| D3        | Chaque choix appartient à une source active                   | creation-loadout.test.ts, contrôle du lot et des dépendances   | D3      |
| Catalogue | 761 références reprises, 194 nouvelles, 221 besoins traités   | k2-content.test.js, import en simulation avec --audit-material | D4      |
| Économie  | Huit forfaits et six budgets, quantités physiques             | creation-loadout.test.ts                                       | E1–E5   |
| E6        | Provenance, occurrence, UUID local, relecture et reprise      | verifyOccurrences, essai de panne sur monde jetable requis     | E6      |
| Portage   | Masse des occurrences, seuils du corps si disponibles         | carriedMass et projection                                      | F       |

## Consolidation 0.9.5

| Domaine      | Contrôle automatisé dans consolidation.test.js                                                       | Recette |
| ------------ | ---------------------------------------------------------------------------------------------------- | ------- |
| Catalogue    | 955 diagnostics et hiérarchies, 194 descriptions distinctes, facettes contextualisées                | B       |
| Sources      | 400 compositions des 232 sources, quatre montages optiques, accord MJ du sixième choix               | D       |
| Alimentation | Onze cycles de cellule, refus du double chargeur, remplacement hybride, capacité interne et réserves | D, F    |
| Port         | Anneau, bracelets, écran, plaque, champ, sous-couche et armure                                       | F       |
| Forfaits     | Huit compositions et coûts, à compléter avec les 48 cas économiques de creation-loadout              | E       |

Deux approvisionnements historiques hors création restent à arbitrer. Le laser lourd requiert une cellule spéciale de 120 CE et le lance-flammes un combustible FUEL-8. Aucune référence existante ne les remplace. La vérification des textes contrôle la présence et la diversité. Leur appréciation éditoriale reste humaine.

## Sélecteurs 0.9.5

| Contrôle                                | Couverture locale                                  | Recette personnelle                     |
| --------------------------------------- | -------------------------------------------------- | --------------------------------------- |
| Défilement et recherche                 | character-build-view, structure DialogV2 et styles | B1–B3, dimensions réelles et molette    |
| Filtrer, trier, choisir, effacer        | picker-state, transitions et commandes de ligne    | B4–B9, premier plan et retour           |
| Compétences, choix multiples et sources | picker-state, character-creation, creation-loadout | C et D6, quotas et persistance          |
| Budget et finalisation                  | picker-state, consolidation, creation-transaction  | E et F, annulation et acteurs existants |

Les tests locaux ne mesurent ni la disposition des fenêtres, ni le focus ou la sérialisation des formulaires par Foundry. La recette 0.9.7 reprend en E6, manipulation 7 sur 9.

## État

Le code et les documents sont construits et contrôlés localement. Cela ne vaut pas validation fonctionnelle : 10-D3 demeure ouvert jusqu’au retour explicite sur `RE-LIS_Recette10_D3_v0.9.7.md`.

## 0.9.7 — Finalisation du personnage

- Corriger le refus des installations initiales pendant la création du personnage. Après validation des compatibilités, enregistrer les liens comme une opération interne d’inventaire et préserver la provenance des objets.
- Garder le contrôle des modifications directes et le refus des raccordements partiels. Le test de transaction appelle désormais le contrôle preUpdateItem avec un parent et vérifie le nettoyage, la conservation du brouillon et une nouvelle tentative sans doublon.
- Reprendre en E6, manipulation 7 sur 9, avec le dernier brouillon inachevé du même MJ. Contenu 1.4.3, schéma Item 7, aucune migration. 10-D3 reste ouvert.

### Achats libres et recette 0.9.6

Les dotations restent complètes et gratuites, les huit paquetages complets et remisés. Le catalogue libre ne fournit que la quantité demandée ou le contenu commercial du conditionnement. Les compléments commencent à zéro. Le moteur d’équipement et les règles de munitions déterminent la compatibilité. Le catalogue de création filtre séparément l’admissibilité. Aucune relation ne se déduit d’un nom ou d’une simple absence de restriction. L’Ancrage de parade (138) sans hôte documenté ne devient donc pas un accessoire universel.

Une commande valide ajoute ensemble les lignes facturées et éditables séparément. Aucune installation, liaison ou charge automatique. Une dépendance manquante avertit sans bloquer. Tester l’annulation, les cumuls, le budget, la masse, les quantités déjà acquises et la reprise d’un ancien panier. Couverture par optional-purchases.test.js, creation-loadout.test.ts et illustrations.test.js, puis contrôle graphique et fonctionnel en MJ. Reprise ciblée E4 et images, directement E6 puis F. D3 et ses sous-tests restent reportés. 10-D3 ouvert.

## 0.9.8 — Consolidation de la création

- Réunir les catalogues des 26 Ascendances, contrôler le parent et les prérequis individuels au niveau 1, vérifier la qualification effective du Talent de Profil.
- Prévisualiser les pertes au changement de parcours. Conserver les choix compatibles, les appoints indépendants et les achats payants. Laisser les retraits en surnombre au joueur.
- Charger un carreau de l’arbalète de dotation et laisser deux réserves. Donner un pistolet automatique compact avec deux chargeurs pleins en appoint et deux doses injectables distinctes en Médecine de terrain.
- Compter les crédits physiques à masse nulle, y compris les anciennes piles sans masse, sans modifier la valeur ni les masses personnalisées.
- Contenu personnel 1.4.4, schéma Item 7 conservé. Recette ciblée D3 sur un brouillon, sans migration ni extension de la création après le niveau 1.

§5.195, §117 et §21.8 · character-creation et sélecteurs · tests creation-098, contrôles A et B. Dotations et monnaie · creation-loadout, character-build et ResourceData · tests creation-098 et credit-mass, contrôles C à E. Qualifications des sept Talents d’Ascendance explicitement attributifs contrôlées séparément du quota libre. Persistance et présentation à vérifier en monde. 10-D3 ouvert.

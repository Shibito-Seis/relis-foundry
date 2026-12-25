# Conventions techniques et protections de RE:LIS

Complément aux [instructions du dépôt](../AGENTS.md). Appliquer les décisions canoniques plus récentes. Vérifier les protections déjà présentes dans le périmètre, y compris celles absentes de cette liste. Ajouter à chaque correction un test de régression pertinent si techniquement possible. Distinguer assertions sur les sources, tests comportementaux et recette réelle.

## Architecture et données

- Suivre le typage TypeScript et les conventions existantes. Privilégier les API modernes compatibles avec la cible. En cas de doute, consulter la documentation officielle de cette version. Séparer données canoniques, règles métier, persistance et présentation. Mutualiser seulement les composants compatibles.
- Préserver identifiants, UUID, références, relations et données de monde. Justifier tout changement de schéma. Limiter les migrations au nécessaire, additives, contrôlées, documentées et idempotentes. Maintenir la compatibilité des anciens Items. Diagnostiquer les incohérences héritées, dont les Ascendances multiples, sans suppression ni arbitrage automatique.
- Vérifier les droits MJ et propriétaire dans les services avant écriture, en plus de l’interface. Garder les inventaires PJ et PNJ administrables. Préserver les transactions lors des déplacements et échanges, y compris en cas d’échec. Interdire cycles de conteneurs, pertes et doublons. Contrôler après réouverture inventaire, équipement, sélections et configuration. Isoler les propriétés de chaque Item de celles de sa catégorie.

## Interfaces et régressions

- S’inspirer de l’ergonomie de Pathfinder 2e et, pour les ressources et inventaires, de Starfinder sur Foundry. Conserver l’identité visuelle et mécanique propre au système sans copier code ou graphismes. Travailler chaque onglet au fil du développement. Privilégier CSS et SVG avant la passe graphique finale. Réserver 10-L à l’harmonisation et à la certification.
- Afficher dynamiquement la version depuis `PACKAGE_VERSION`. Conserver les vues PNJ condensée, standard et complète. Maintenir la modification des portraits et utiliser le sélecteur de fichiers Foundry pour les images.
- Pour le contrat Foundry 14 de `DialogV2.input`, conserver le `div` racine sans attribut, les classes sur les enfants et les écouteurs sur le rendu effectif. Préserver le défilement vertical visible et manipulable, le redimensionnement adapté et l’accès aux actions sans débordement horizontal.
- Permettre de comprendre les choix sans lire le code. Séparer narration lisible et données techniques. Distinguer Lire et Sélectionner. Utiliser une loupe pour les compendiums et une icône de suppression explicite. Filtrer dès la frappe, si possible sans distinction de casse ou d’accents. Rendre la fiche ou le Journal avant `bringToFront()`, avec `bringToTop()` seulement en repli compatible. Conserver recherche et sélection dans le navigateur resté ouvert.
- Utiliser listes, traits, sélecteurs et choix multiples bornés pour les valeurs référencées. Réserver le texte libre à la narration et à la personnalisation réelle. Expliquer refus et incompatibilités. Écarter commandes sans effet et champs étrangers à la famille d’Items.

## Organisation cible

Classer par usage même lorsque Foundry emploie le type Item. Identité et progression accueillent Ascendances, Profils, Origines, Voies et Spécialisations. Réserver l’inventaire aux objets physiques. Prévoir des espaces adaptés aux Actions, capacités, talents et systèmes surnaturels selon la Bible. Regrouper anatomie, localisations et blessures dans le biomédical, communications et services numériques dans le Datapad. Respecter les lots planifiés.

Organiser les compendiums par catégories et sous-catégories pertinentes avec références stables, descriptions utiles et données structurées automatisables. Vérifier séparément l’existence de chaque document et l’implémentation de ses effets.

## Création et progression

- Privilégier l’assistant et maintenir la gestion manuelle depuis les fiches. Utiliser les compendiums réels. Montrer conséquences, gains automatiques et choix restants avant validation. Appliquer les gains obligatoires, respecter prérequis, exclusions et quotas. Conserver les choix entre étapes et les choix différés autorisés. Distinguer niveau général et rang de spécialisation.
- Préserver la reprise du brouillon sans Actor partiel et la finalisation idempotente. Ne jamais supprimer un Actor arbitrairement après échec.
- Compétences libres selon `1 + max(0, Intelligence)`, indépendamment des autres sources, avec bonus d’Atouts explicitement structurés et sans doublon.
- Distinguer les dotations gratuites de Profil, Voie et Spécialisations selon leurs règles du budget personnel supplémentaire de 5 000 crédits. Autoriser paquetages prédéfinis et objets individuels admissibles, seuls ou combinés. Conserver le solde et empêcher tout double décompte. Laisser en attente une attribution ambiguë.
- Modifier ces règles uniquement sur décision explicite ou référence canonique plus récente.

## Sélecteurs 0.9.5

Garder les indices de catalogue indépendants de l’ordre des lignes. Après le rendu de DialogV2, lier les commandes aux éléments réellement rendus. Préserver le contexte pendant la lecture. Recontrôler les restrictions au retour des sélecteurs non modaux.

## Création et matériel 0.9.4

Les corrections par identifiant et les ajouts résident dans content/personal/material-rules.json. Comparer les sources avec tools/import-k2-bible.mjs en passant --bible, le chemin du référentiel, --dry-run et --audit-material. Une simulation ne supprime aucun pack. Le contrôle k2-content compare les fiches à material-index.json. Toute modification du catalogue exige de maintenir les trois représentations alignées.

Les options de creation-grants.json sont évaluées en fonction du rôle et de la source. Une clé désigne une référence du registre. Le suffixe *n indique une quantité. Le préfixe @ désigne un droit sans Item. Les dépendances sont développées avant calcul des masses et des tarifs. Les prix monétaires sont unitaires, le conditionnement fixe le nombre d’unités proposées.

Les copies conservent leur propre identifiant et portent une provenance canonique et un identifiant d’occurrence. Le raccordement emploie les UUID embarqués. La suppression compensatoire ne concerne que l’Actor en construction de la tentative courante. Une interruption brutale peut nécessiter un contrôle du MJ.

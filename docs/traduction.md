# Traductions : mode d’emploi

## Chaque fois
1. Écris ou modifie le français.
2. Double-clique sur `traduire.bat`.
3. Colle (Ctrl+V) dans une **nouvelle** conversation Claude.
4. Copie la réponse avec le bouton « Copier », colle-la dans le Bloc-notes ouvert, enregistre, puis appuie sur une touche dans la fenêtre noire.
5. S’il reste des passages, relance `traduire.bat`.
6. Survole avec `npm run dev`, puis fais ton commit, **avec `outils/memoire/`**.

## À savoir
- Un « passage » est un paragraphe entre deux lignes vides. L’anglais doit en avoir autant que le français.
- Dates, tags, statut et liens internes sont recopiés ou convertis par l’outil.
- Contenu nouveau : le slug anglais est demandé à Claude, le fichier est créé tout seul.
- Citation : écris `texte` sans `en`, l’outil s’en charge. `source_en` (titre anglais) reste à ajouter à la main.
- Correction à la main de l’anglais : garde le même découpage en passages.
- Traduction écrite entièrement à la main : `npm run traductions -- valider <clé>`.

## Publication bloquée
`npm run build` affiche le fichier, le problème et quoi faire. La version déjà en ligne ne change pas. Les contrôles portent sur la forme, pas sur le sens.

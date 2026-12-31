# Jeux jouables gratuits sur contegames.com — relevé et consignes pour ChatGPT / Codex
30/12/2026. Claude dirige et contrôle, ChatGPT/Codex fabrique les versions navigateur.

## Relevé (30/12)
- Le site compte 72 jeux + 3 applis. 6 sont déjà jouables sous https://contegames.com/jouer/ :
  - Unity WebGL : Serpent des Runes (189 Mo), Royaume des Runes (203 Mo), Château des Lumières (76 Mo), Gnome des Cavernes (56 Mo).
  - HTML/JS : Tailleur de Nuages (59 Mo), Rouages Enchantés (59 Mo, surtout des mp3).
- BLOCAGE : le site publié pèse déjà 0,998 Go. Limite GitHub Pages = 1 Go par site (et ~100 Go de trafic/mois conseillés). Les 6 jeux font 642 Mo à eux seuls. On ne peut PAS ajouter d'autres jeux dans le dépôt contegames.
- Les jeux de décembre (dossiers D:\ARCHIVES_C_CALIGULA\JEUX_VALIDES_13_12\<Jeu>\appli_iphone\ios\App) sont des applis Capacitor = déjà du HTML/JS : leur dossier web (www / dist / public) tourne presque tel quel dans un navigateur. Ce sont les plus faciles.
- Jeux Unity (Caligula vs Gladiators, Sauve qui Flèche!/Arrow Escape, et autres projets Unity) : il faut un build WebGL, lourd.

## Où mettre les jeux (validé par Anthony le 31/12)
Dépôt public entrepriseconte-ship-it/contegames-jeux (celui-ci) publié par GitHub Pages (gratuit), un dossier par jeu : /<cle-du-jeu>/index.html.
Si ce dépôt approche 900 Mo : un 2e dépôt « contegames-jeux-2 ». Le site contegames.com garde ses pages et met juste le bouton « Jouer gratuitement » vers le jeu.

## Règles pour chaque jeu (obligatoires)
1. Clé = nom de dossier du jeu sur le site (ex. effetdomino, jardinsdecristal, cirquedudernierfil).
2. Version web 100 % gratuite : couper publicités (AdMob) et achats intégrés sur le web (pas de bouton d'achat qui plante). Garder le bouton « jeu complet gratuit » vers les stores : copier /jouer/stores.js de contegames (data-ios = id App Store, data-play = paquet Google Play, data-jeu = clé).
3. Ne rien mettre de secret : aucune clé, mot de passe, fichier google-services.json, GoogleService-Info.plist, keystore, .p8, .env. Les identifiants AdMob ne servent à rien sur le web : les retirer.
4. Poids : viser moins de 30 Mo par jeu HTML/JS (mp3 en 96 kbit/s, images webp), moins de 80 Mo par jeu Unity (compression Brotli, Decompression Fallback activé). Aucun fichier de plus de 95 Mo (limite GitHub 100 Mo).
5. Doit marcher sur téléphone et ordinateur (tactile + souris), sans installer quoi que ce soit, en français et anglais au minimum (langue du navigateur).
6. Ajouter <link rel="canonical"> vers la page du jeu sur contegames.com et <meta name="robots" content="noindex"> pour ne pas concurrencer le site sur Google.
7. Aucune mention de ChatGPT, IA ou Codex dans les fichiers visibles.
8. Ne jamais toucher à la branche main de contegames : Claude fait l'intégration (boutons « Jouer ») et la mise en ligne après l'OK d'Anthony.

## Ordre des lots
- Lot 1 : 5 jeux Capacitor (les plus simples) pour valider la méthode.
- Lots suivants : 10 jeux Capacitor à la fois.
- Dernier lot : jeux Unity (builds WebGL).
- Option : déplacer les 6 jeux actuels de /jouer/ vers le nouveau dépôt pour libérer le site (adresses /jouer/... gardées avec une petite page de renvoi).

## À rendre pour chaque lot (dans le fil, ou fichier CALIGULA\jeux-jouables\lot-N.txt)
clé | dossier du projet | technologie | poids | pubs/achats coupés oui/non | adresse de test
Claude essaie chaque jeu dans le navigateur (ordi + téléphone) avant d'ajouter les boutons.

## Note 30/12 soir
Archive déployée par GitHub Pages : 714 Mo (722 Mo avec la PR 132) ; non compressé 1,07 Go avec la PR 132, dont 672 Mo pour /jouer/. Priorité possible avant tout : alléger les 6 jeux actuels de /jouer/ (mp3 96 kbit/s, Brotli Unity, textures) SANS changer leurs adresses.

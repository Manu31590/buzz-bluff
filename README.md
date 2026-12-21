# Buzz & Bluff : mode d'emploi

Jeu de quiz festif : chaque téléphone devient un buzzer, on répond à voix haute.
3 manches : Buzz Éclair, L'Indice qui descend, Le Compte à rebours.

## 1. Mettre le projet sur GitHub

1. Crée un compte sur https://github.com (gratuit) si tu n'en as pas.
2. Crée un nouveau dépôt (« New repository »), nomme-le `buzz-bluff`.
3. Sur la page du dépôt vide, choisis « uploading an existing file ».
4. Dézippe ce dossier sur ton ordinateur, puis glisse-y TOUT son contenu
   (fichiers `server.js`, `package.json`, `questions.js`, `render.yaml`, `README.md` et le dossier `public`).
5. Valide avec « Commit changes ».

## 2. Le mettre en ligne sur Render (offre gratuite)

1. Crée un compte sur https://render.com (tu peux te connecter avec GitHub).
2. Crée un nouveau « Web Service » et choisis ton dépôt `buzz-bluff`.
3. Réglages : Language = Node, Build Command = `npm install`,
   Start Command = `npm start`, Instance Type = Free.
4. Lance le déploiement. Au bout de quelques minutes, Render te donne une adresse
   du type `https://buzz-bluff-xxxx.onrender.com`.

## 3. Le jour de la soirée

1. Environ 3 minutes avant l'arrivée des invités, ouvre l'adresse sur la TV ou l'ordinateur.
   Sur l'offre gratuite, le serveur se met en veille après 15 minutes sans activité,
   et le réveil prend environ une minute.
2. Clique sur « Ouvrir l'écran principal » : un QR code et un code à 4 lettres s'affichent.
3. Chaque invité scanne le QR code (ou va sur `/play.html` et tape le code), entre son prénom,
   choisit son équipe et le son de son buzzer, et autorise le micro.
4. Clique sur « Lancer la partie ».

## Le son sur la TV

- Branche l'ordinateur à la TV (HDMI) et, dans les réglages de son de l'ordinateur,
  choisis le home cinéma comme sortie audio.
- Sur l'écran principal, choisis la voix de l'animateur dans la liste, puis clique sur « Tester le son ».
  Les voix proposées dépendent de l'ordinateur et du navigateur.
- Le bouton « Répéter la question » relit la question à voix haute.

## Bon à savoir

- Si la reconnaissance vocale ne comprend pas la réponse, les autres joueurs votent « C'est bon » ou « C'est faux ».
  Les boutons ✔ et ✘ de l'écran principal permettent aussi de trancher.
- La reconnaissance vocale dépend du navigateur (Chrome, Safari et Samsung Internet la gèrent en partie).
- Les parties sont gardées en mémoire : si le serveur redémarre, la partie en cours est perdue.
- Un joueur dont le téléphone se met en veille se reconnecte tout seul avec son score.
- Pour ajouter tes questions, modifie `questions.js` (le format est expliqué en haut du fichier).
  Vérifie bien tes réponses avant la soirée.

## Tester sur ton ordinateur (facultatif)

    npm install
    npm start

Puis ouvre http://localhost:3000/host.html

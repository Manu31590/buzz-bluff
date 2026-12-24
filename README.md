# Buzz & Bluff

Jeu festif pour adultes : l'ordinateur branché sur la TV est l'écran principal, chaque téléphone est un buzzer et un micro (on répond à l'oral).

## Les 6 styles de jeu
1. **Buzz Éclair** (culture générale) : +10 au plus rapide, puis 6, 4, 3, 2. Mauvaise réponse : −3.
2. **Devine en 5 indices** : indices du plus dur au plus facile, 5 points à l'indice 1, 4 à l'indice 2… Catégories : personnage, lieu, animal, film, objet.
3. **Le Compte à rebours** (logique) : +15 au plus rapide, puis 10, 7, 5, 3. Mauvaise réponse : −5.
4. **Le Point Commun** : 3 mots, il faut trouver le lien.
5. **Les Enchères** : on surenchérit (+1 / +3) sur le nombre d'éléments qu'on peut citer en 30 s. Celui qui a la plus haute mise doit les citer. S'il réussit il gagne la mise, sinon −5 pour lui et +3 pour chacun des autres.
6. **Photo Zoomée** : un dessin très zoomé se dézoome peu à peu (5 points au début, puis 4, 3, 2, 1).

## Règle commune
Les réponses sont notées **à la fin du temps imparti** : tout le monde joue jusqu'au bout, personne ne sait si les autres ont juste. À la fin du chrono, la bonne réponse est dévoilée, les réponses non reconnues sont soumises au vote des autres joueurs (l'écran principal peut trancher avec ✔/✘).

## Avant la partie
Sur l'écran principal, on choisit **20, 30 ou 40 questions** (répartition automatique entre les styles), puis on peut ajuster le nombre de questions de chaque style (boutons − / +).

## Fin de chaque manche
Le gagnant de la manche (le plus gros gain) déclenche une fanfare, son propre son de buzz joué 2 fois et une pluie d'étoiles multicolores avec son score, sur la TV et sur les téléphones. Le tirage est **sans doublon** : une question déjà posée dans la salle ne revient pas tant qu'il en reste d'autres dans la banque du style. Les sujets déjà vus sont évités autant que possible.

## Joueurs
10 maximum. Le serveur Render gratuit s'endort après 15 min d'inactivité : ouvrir l'adresse ~3 min avant les invités.

## Lancer en local
`npm install` puis `npm start` (port 3000). Variable `FAST=1` : timers accélérés pour les tests.

## Banque de questions (questions.js)
Culture générale 34 · Indices 14 · Logique 26 · Point Commun 18 · Enchères 7 listes · Photo Zoomée 30 (129 questions).
Les faits ont été vérifiés sur au moins 2 sources (décembre 2026). Pour ajouter des questions, suivre le format du fichier ; le champ `top` regroupe les questions d'un même sujet pour qu'elles ne tombent pas dans la même partie.

## Réponse cachée et chrono sonore
Par défaut, la bonne réponse n'est jamais affichée (ni sur la TV ni sur les téléphones) et la photo zoomée reste partiellement zoomée. Une case à cocher du lobby permet de dévoiler la réponse à la fin de chaque question. Un tic-tac qui s'accélère retentit pendant les chronos (case « Son du chrono »).

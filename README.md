# site1exe

Transforme ton site ou une adresse web en application Windows (.exe), depuis une petite fenêtre, sans écrire de code.

## Ce qu'il te faut

- Un PC sous Windows
- [Node.js](https://nodejs.org) (version LTS)
- Internet pour le premier lancement

## Installation

1. Sur cette page, clique sur **Code** puis **Download ZIP**.
2. Décompresse le fichier.
3. Double-clique sur `LANCER.bat`.

La première fois, l'installation peut prendre quelques minutes.

## Créer ton application

1. Donne un nom à ton application (sans accents).
2. Clique sur **Parcourir** et choisis le dossier de ton site, ou colle son adresse (`https://...`).
3. Clique sur **Créer le .exe**.

Ton application se trouve sur le Bureau, dans `MesApplications`.

## Préparer ton site

La page principale doit s'appeler `index.html` :

    mon-site/
      index.html
      style.css
      script.js
      images/

Utilise des chemins comme `images/photo.jpg`, sans `/` au début.

## Limites

- Le PHP ne fonctionne pas depuis un dossier, seulement avec un site déjà en ligne.
- Une application créée à partir d'une adresse web a besoin d'Internet.

## Un problème ?

Ouvre une **Issue** et copie le message affiché dans la fenêtre.

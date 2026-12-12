# Préparation Concours Police Nationale

Outil personnel de révision pour le concours de gardien de la paix : hiérarchie et institution, français, anglais, flashcards et QCM. Le site est en HTML, CSS et JavaScript, sans serveur applicatif.

## Lancer

Depuis ce dossier :

```bash
python3 -m http.server 8000
```

Ouvrir `http://127.0.0.1:8000`. Les modules du site sont de simples scripts : une adresse `http://` permet aussi au service worker de mettre les pages en cache.

## Vérifier le contenu

```bash
node tests/check.js
node --check js/app.js
```

## Enrichir

Les questions, les fiches et les cartes sont dans `js/data/`. Chaque question est un objet du tableau `PN.questions`, avec un thème déjà déclaré dans `js/data/catalogue.js`.

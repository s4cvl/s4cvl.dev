# s4cvl.dev

Le hub personnel servi à l'apex de `s4cvl.dev` : plateformes et projets.
Site 100 % statique, sans build step : HTML + CSS + JS vanilla.

## Structure

```
.
├── index.html          # page unique (intro, en-tête + plateformes, projets, footer)
├── css/style.css       # tous les styles, couleurs en tête de fichier (`--fond` = le vert)
├── fonts/              # police auto-hébergée (woff2) et sa licence OFL
├── js/main.js          # intro câble réseau, copie du pseudo Discord, année du footer
├── favicon.svg
├── og-image.png        # image Open Graph / Twitter Card (1200×630)
├── site.webmanifest
├── _headers            # en-têtes de sécurité et cache des polices
├── wrangler.jsonc      # config du Worker Cloudflare
├── .assetsignore       # fichiers du repo à ne pas publier
├── README.md
└── .gitignore
```

Aucune dépendance externe. La police (DM Sans) est auto-hébergée dans `fonts/`, en version
variable et en sous-ensemble latin.

## Développement local

Ouvrir `index.html` directement dans un navigateur, rien d'autre à faire.

## Style

Trois couleurs : vert, noir, blanc (plus un rouge, réservé aux voyants « offline » de l'intro). Le vert est celui du voyant d'un port réseau actif.
Règle des cartes : **blanc avec ombre dure = cliquable**, **vert clair à plat = non cliquable**.

## Intro

Un écran affiche « offline », un câble réseau se branche sur le routeur, le voyant passe du rouge au vert,
l'écran affiche l'étiquette « s4cvl », qui va se coller à la place du logo.
`js/main.js` est chargé de façon synchrone dans le `<head>` pour poser la classe `.intro` avant le
premier rendu. L'intro :

- dure ~3,1 s (délais réglables en tête de la section intro de `main.js` ; la durée du câble est aussi dans `style.css`) ;
- se passe au clic, à la molette, au toucher ou au clavier ;
- n'est pas jouée si l'URL contient une ancre ;
- avec `prefers-reduced-motion: reduce`, montre les mêmes étapes sans déplacement ;
- disparaît de force au bout de 5 s si quelque chose se passe mal ;
- sans JS, l'écran d'intro n'existe pas : le site s'affiche directement.

## Ajouter un projet

Copier un bloc `<li><article class="card">…</article></li>` dans `.cards`.

- **Projet avec un lien** : ajouter `card--link` à la carte, mettre le titre dans un `<a class="card__link">`
  (toute la carte devient cliquable) et l'action dans `.card__foot` (voir la carte Roblox).
- **Projet privé** : titre en texte simple, « Repo privé » dans `.card__foot`.
- **Projet principal** : `class="cards__wide"` sur le `<li>` (double largeur). Sur grand écran la grille
  a 4 colonnes : garder un total de cases multiple de 4.

## En-têtes de sécurité

Définis dans `_headers`, appliqués par Cloudflare. La CSP n'autorise que les fichiers du site : pas de
`<script>` ni de `style="…"` inline, pas de ressource externe. Toute exception s'ajoute dans ce fichier.

Ouvrir `index.html` directement ne teste pas ces en-têtes. Pour les vérifier :

```
npx wrangler dev
```

## Déploiement

Le site est un **Worker Cloudflare avec assets statiques** (`s4cvl-dev`), configuré dans
`wrangler.jsonc`. Le dossier publié est la racine du repo, moins ce que liste `.assetsignore` :
y ajouter tout nouveau fichier interne.

- Déploiement automatique : dashboard Cloudflare → Worker `s4cvl-dev` → **Settings** → **Builds**.
- Déploiement manuel : `npx wrangler deploy`.

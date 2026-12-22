# s4cvl.dev

Le hub personnel servi à l'apex de `s4cvl.dev` : plateformes et projets.
Site 100 % statique, sans build step : HTML + CSS + JS vanilla.

## Structure

```
.
├── index.html          # page unique (intro, barre du haut + plateformes, projets, footer)
├── css/style.css       # tous les styles, tokens de couleurs en tête de fichier
├── fonts/              # polices auto-hébergées (woff2) et leurs licences OFL
├── js/main.js          # intro terminal, copie du pseudo Discord, année du footer
├── favicon.svg
├── og-image.png        # image Open Graph / Twitter Card (1200×630)
├── site.webmanifest
├── _headers            # en-têtes de sécurité et cache des polices
├── wrangler.jsonc      # config du Worker Cloudflare
├── .assetsignore       # fichiers du repo à ne pas publier
├── README.md
└── .gitignore
```

Aucune dépendance externe. Les polices (Syne, DM Sans, JetBrains Mono) sont auto-hébergées dans
`fonts/`, en version variable et en sous-ensemble latin.

## Développement local

Ouvrir `index.html` directement dans un navigateur, rien d'autre à faire.

## Intro terminal

Une fenêtre de terminal centrée (~2/3 de l'écran) tape `ping s4cvl.dev`, affiche la réponse jusqu'au
« pong. Bienvenue chez moi. », puis disparaît en fondu sur le site.
`js/main.js` est chargé de façon synchrone dans le `<head>` pour poser la classe `.intro` avant le
premier rendu. L'intro :

- dure ~6 s, fondu compris, dont ~2 s de pause sur l'écran final (délais réglables en tête de la section intro de `main.js`) ;
- se passe au clic, à la molette, au toucher ou au clavier ;
- n'est pas jouée si l'URL contient une ancre ;
- avec `prefers-reduced-motion: reduce`, est jouée sans fondu de sortie ni curseur clignotant ;
- disparaît de force au bout de 8 s si quelque chose se passe mal ;
- sans JS, l'écran d'intro n'existe pas : le site s'affiche directement.

## Ajouter un projet

Copier un bloc `<li><article class="project-card">…</article></li>` dans `.project-grid`.

- **Projet public** : mettre le titre dans un `<a class="project-card__link">` (toute la carte devient
  cliquable) et terminer par `<span class="project-card__cta">→ …</span>` (voir la carte Roblox).
- **Projet privé** : titre en texte simple, terminer par le badge `.project-card__private`
  (« repo privé »). La carte n'est pas cliquable et ne réagit pas au survol.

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

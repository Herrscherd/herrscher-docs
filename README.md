# herrscher-docs

Le site de documentation de
[Herrscher](https://github.com/Herrscherd/herrscher) : SvelteKit et MDsveX,
bilingue (FR et EN), diagrammes Mermaid, thème clair et sombre.

## Développement

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build statique

```bash
npm run build    # sort le site dans ./build, via adapter-static
npm run preview  # sert le build localement
```

## Structure

```
src/
├── app.css                 design system (DA inspirée d'Elysia, couleurs Herrscher)
├── lib/
│   ├── nav.js              source unique de la navigation (bilingue)
│   └── components/         Header, Sidebar, Toc, Mermaid (MdLayout), ThemeToggle, LangSwitch
├── content/
│   ├── fr/  overview/ architecture/ plugins/ guide/ reference/   (*.svx)
│   └── en/  (miroir)
└── routes/
    ├── +page.svelte        landing (hero)
    └── [lang]/[...slug]/    rend le .svx correspondant
```

## Ajouter une page

Il faut deux choses, et les deux sont obligatoires.

1. Créer le fichier dans les deux langues :
   `src/content/fr/<section>/<slug>.svx` et `src/content/en/<section>/<slug>.svx`.
2. Référencer le slug dans `src/lib/nav.js`.

`nav.js` est la source unique : il alimente la sidebar, le fil d'Ariane, les
liens précédent et suivant, et la liste des entrées à prérendre. Un slug qui y
figure sans fichier correspondant casse le build.

Un fichier de contenu est du markdown ordinaire qui commence par son titre en
`# Titre`. Pas de frontmatter.

Les liens internes pointent vers une page entière (`/fr/architecture/memory`),
jamais vers une ancre.

## Vérifier avant de pousser

La CI enchaîne ces cinq étapes, dans cet ordre. Les lancer en local évite un
aller-retour.

```bash
npm ci
npm run prepare   # svelte-kit sync
npm run lint      # prettier --check et eslint
npm run check     # svelte-check
npm run build
```

`npm run format` réécrit ce que `npm run lint` refuserait.

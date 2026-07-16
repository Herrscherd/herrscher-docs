# herrscher-docs

Site de documentation de [Herrscher](https://github.com/Herrscherd/herrscher) —
SvelteKit + MDsveX, bilingue (FR / EN), diagrammes Mermaid, thème clair/sombre.

## Développement

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build statique

```bash
npm run build    # sort le site dans ./build (adapter-static)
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

Ajouter une page = créer `src/content/{fr,en}/<slug>.svx` et référencer le slug
dans `src/lib/nav.js`.

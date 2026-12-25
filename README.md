# silicaeditor.com

The landing page for [Silica](https://github.com/dqhieu/Silica), a code editor for macOS.

It is a static [Astro](https://astro.build) site, served by a Cloudflare Worker's static
assets. The glass controls are [Liquid Glass UI](https://liquidglass.onemorethink.dev),
hydrated as React islands.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local development server |
| `npm run check` | Type check |
| `npm run preview` | Build, then serve it with Cloudflare's own runtime |
| `npm run deploy` | Build and deploy (needs `npx wrangler login` once) |

## Where things are

- `src/content/`: the copy and data. `themes.ts` and `shortcuts.ts` are copied from the
  app's source, so update them when the app changes.
- `src/components/liquid-glass/`: the glass library, copied verbatim. Don't edit it;
  update it with `npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/liquid-glass.json`.
- `wrangler.jsonc`: the Worker's name and the domains it serves.

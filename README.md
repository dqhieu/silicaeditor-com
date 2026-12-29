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

- `src/pages/`: the landing page and the changelog. Their sections are in
  `src/components/landing/` and `src/components/changelog/`.
- `src/content/`: the copy and data. `themes.ts` and `shortcuts.ts` follow the app's source,
  so update them when the app changes.
- `src/styles/global.css`: the design system, which is that of [hieudinh.com](https://hieudinh.com):
  neutral grays, one framed column, dashed rules, woven cells, paper labels and keys. `.dark` on
  `<html>` turns on dark mode: `src/layouts/Base.astro` sets it from the system or the visitor's
  choice. `Frame.astro`, `Section.astro` and `Note.astro` in `src/components/` are its layout.
- `src/components/pixels/`: the pixel art, drawn on canvases with ordered dithering
  (`src/lib/dither.ts`). `Scene` is the top of a page, `SandGlass` its end, on the same beach
  (`src/lib/beach.ts`), and `Stage` what the app's windows stand on. A React island has a stage with `<canvas data-stage>`, which the script
  of `Stage.astro` draws, so that component has to be on the page too.
- `src/assets/screenshots/`: windows of the app at 2560 × 1600, or at twice their size if they are
  smaller, with transparent corners and no shadow. Each is there twice, as `-light` and `-dark`. `crops/` holds parts of them.
- `src/assets/art/`: the crystal flower, whose petals are see-through, and the same flower as
  pixels. `flower-bend.webp` says how its petals bend what is behind them, so it goes with this
  flower only. `src/lib/petals.ts` draws the bent words, and `Flower.astro` lets visitors move
  the flower over them.
- `src/components/liquid-glass/`: the glass library, copied verbatim. Don't edit it;
  update it with `npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/liquid-glass.json`.
- `wrangler.jsonc`: the Worker's name, the domains it serves, and the preview links of pull
  requests. `public/_headers` keeps those previews out of search engines.

## When a version of Silica ships

1. Add it to the top of `src/content/changelog.ts`, and set `unreleased` to what is left on main.
   The pill at the top of the landing page follows it.
2. Replace the screenshots of anything that looks different.
3. Set `size` in `src/content/site.ts` to the size of the new DMG.

The download buttons always lead to the newest release, and the number of stars is asked from
GitHub on each build.

## Credits

The language logos are from [Devicon](https://devicon.dev), under the MIT License in
`src/assets/languages/LICENSE`.

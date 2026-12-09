# Lake components docs

A small Vite site that shows one page per Lake component, with the real components.

```bash
pnpm start-docs   # work on the docs, at http://localhost:6007
pnpm build-docs   # build the site in docs/dist
```

## How a page is made

A component gets a page when it has an MDX file next to its code, such as `packages/lake/src/components/LakeButton.mdx`. MDX is Markdown that can also hold components: the words are plain Markdown, and every button on the page is the real `LakeButton`, imported at the top of the file.

- **Front matter** (between the `---` lines): title, address (`slug`), status, kind and the one-line description of the header.
- **Sections**: each `<Section id="…" nav="…">` is a band of the page and an entry of the section nav. Bands alternate between the page colour and white by themselves.
- **Blocks**: the parts of the original "Lake components" pages, used by name (`<Moments>`, `<Tiles>`, `<Anatomy>`, `<Sizes>`, `<StateMatrix>`, `<Gallery>`, `<Steps>`, `<Keys>`, `<Playground>`…), in `docs/src/blocks.tsx` and `docs/src/Playground.tsx`.
- **Markdown**: lists become rule lists, numbered lists numbered rows, tables the page tables (`docs/src/mdx.tsx`).

The anatomy markers find the parts of the component by their `data-part` names (`container`, `icon`, `label`, `pill` on `LakeButton`). The state matrix renders hover and press with the component's `testOnly_hovered` and `testOnly_pressed` props.

## Styles

`docs/src/doc.css` (component pages) and `docs/src/index/index.css` (index) are copied as they are from the "Lake components" pages, so the site looks the same. `docs/src/page.css` and `docs/src/global.css` hold what the site adds. Colours, spacings and fonts are Lake's own, from `main.css`. On these pages, `current` shows as live, or sandbox from the playground.

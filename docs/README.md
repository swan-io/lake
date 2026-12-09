# Lake components docs

A small Vite site that shows one page per Lake component, with the real components.

```bash
pnpm start-docs   # work on the docs, at http://localhost:6007
pnpm build-docs   # build the site in docs/dist
```

## Where each part comes from

A component gets a page when it has a Markdown file next to its code, such as `packages/lake/src/components/LakeButton.md`.

- **Written in the Markdown**: what the component is for and the rules to use it. Each `## ` heading is a section of the page: Overview, Modes, Anatomy, States, Behaviour, Rules, Content, Props, Tracking, Known issues. `### ` headings inside a section become sub-parts, side by side when there are two.
- **Read from the code**: the playground, the modes, the state matrix, the tokens and the props. They follow the component, so they can't go stale.
- **Taken from Storybook**: a line `::example{story="ButtonStates"}` shows that story from `packages/lake/__stories__/<stories>.stories.tsx`.

The front matter at the top of the Markdown sets the page title, status and group, and how the generated parts render the component (`variants`, `examples`, `states`, `anatomy`, `playground`). `anatomyParts` lists, in the order of the Anatomy legend, the `data-part` names the component sets on its parts (`icon-label` marks the gap between two parts). See `LakeButton.md`.

Prop descriptions come from the comments above each prop in the component's types (`/** … */`).

The page layout and styles in `docs/src` come from the "Lake components" doc pages. Colours, spacings and fonts are Lake's own, from `main.css`.

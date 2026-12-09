import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { builtinImporters, builtinResolvers, parse as parseDocgen } from "react-docgen";
import type { Plugin } from "vite";
import { parse as parseYaml } from "yaml";

// Builds the `virtual:lake-docs` module: one entry per component that has a Markdown file
// next to its code (packages/lake/src/components/<Name>.md). Everything a human writes comes
// from the Markdown; props, tokens and hard-coded values are read from the component's code.

const MODULE_ID = "virtual:lake-docs";
const RESOLVED_ID = `\0${MODULE_ID}`;

const root = path.resolve(import.meta.dirname, "../..");
const componentsDir = path.join(root, "packages/lake/src/components");
const storiesDir = path.join(root, "packages/lake/__stories__");

type Subsection = { title: string; html: string };
type Section = { id: string; title: string; intro: string; subsections: Subsection[] };

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// `::example{story="ButtonStates"}` on its own line shows a Storybook story inside the page.
const renderMarkdown = (markdown: string) =>
  marked.parse(
    markdown.replace(
      /^::example\{story="([A-Za-z0-9_]+)"\}\s*$/gm,
      (_, story: string) => `<div data-example="${story}"></div>`,
    ),
    { async: false },
  );

const splitFrontMatter = (source: string) => {
  const match = /^---\n([\s\S]*?)\n---\n?/.exec(source);
  if (match == null) {
    return { meta: {}, body: source };
  }
  return {
    meta: parseYaml(match[1] ?? "") as Record<string, unknown>,
    body: source.slice(match[0].length),
  };
};

const splitSections = (body: string): Section[] =>
  body
    .split(/^## /m)
    .slice(1)
    .map(chunk => {
      const [heading = "", ...rest] = chunk.split("\n");
      const [intro = "", ...subs] = rest.join("\n").split(/^### /m);
      return {
        id: slugify(heading),
        title: heading.trim(),
        intro: renderMarkdown(intro),
        subsections: subs.map(sub => {
          const [subHeading = "", ...subRest] = sub.split("\n");
          return { title: subHeading.trim(), html: renderMarkdown(subRest.join("\n")) };
        }),
      };
    });

// Props, as react-docgen reads them from the component's TypeScript types and JSDoc comments.
const readProps = (file: string, source: string) => {
  try {
    const [component] = parseDocgen(source, {
      filename: file,
      importer: builtinImporters.ignoreImporter,
      resolver: new builtinResolvers.FindExportedDefinitionsResolver(),
    });
    return Object.entries(component?.props ?? {}).map(([name, prop]) => {
      const type = prop.tsType;
      const literals =
        type?.name === "union" && "elements" in type
          ? type.elements.flatMap(element =>
              element.name === "literal" && "value" in element
                ? [String(element.value).replace(/^"|"$/g, "")]
                : [],
            )
          : [];
      return {
        name,
        type: type == null ? "" : "raw" in type && type.raw != null ? type.raw : type.name,
        literals,
        defaultValue: prop.defaultValue?.value ?? null,
        required: prop.required,
        description: prop.description,
      };
    });
  } catch (error) {
    console.warn(`[lake-docs] Could not read the props of ${file}`, error);
    return [];
  }
};

// Every design constant the component reads, such as `colors[color][600]` or `radii[6]`.
const readTokenRefs = (source: string) => {
  const counts = new Map<string, number>();
  const pattern =
    /\b(colors|invariantColors|backgroundColor|radii|spacings|texts|shadows)((?:\.[A-Za-z0-9_]+|\[[^\]\n]+\])+)/g;
  for (const [ref] of source.matchAll(pattern)) {
    counts.set(ref, (counts.get(ref) ?? 0) + 1);
  }
  return [...counts].map(([ref, count]) => ({ ref, count }));
};

// Sizes written as plain numbers inside StyleSheet.create: they have no token.
const SIZE_PROPS = new Set([
  "height",
  "width",
  "minWidth",
  "maxWidth",
  "minHeight",
  "padding",
  "paddingHorizontal",
  "paddingVertical",
  "paddingLeft",
  "paddingRight",
  "paddingTop",
  "paddingBottom",
  "margin",
  "marginTop",
  "marginBottom",
  "marginLeft",
  "marginRight",
  "gap",
  "top",
  "right",
  "bottom",
  "left",
  "borderRadius",
  "borderWidth",
]);

const readHardCodedValues = (source: string) => {
  const start = source.indexOf("StyleSheet.create({");
  if (start === -1) {
    return [];
  }
  const block = source.slice(start, source.indexOf("\n});", start));
  const values: { style: string; property: string; value: string }[] = [];
  let style = "";
  for (const line of block.split("\n")) {
    const styleMatch = /^ {2}([A-Za-z0-9_]+): \{/.exec(line);
    if (styleMatch?.[1] != null) {
      style = styleMatch[1];
      continue;
    }
    const valueMatch = /^ {4}([A-Za-z]+): (-?\d+(?:\.\d+)?),/.exec(line);
    if (valueMatch?.[1] != null && valueMatch[2] != null && SIZE_PROPS.has(valueMatch[1])) {
      values.push({ style, property: valueMatch[1], value: valueMatch[2] });
    }
  }
  return values;
};

const readDocs = () =>
  fs
    .readdirSync(componentsDir)
    .filter(file => file.endsWith(".md"))
    .sort()
    .map(file => {
      const name = file.replace(/\.md$/, "");
      const { meta, body } = splitFrontMatter(
        fs.readFileSync(path.join(componentsDir, file), "utf-8"),
      );
      const componentFile = path.join(componentsDir, `${name}.tsx`);
      const source = fs.readFileSync(componentFile, "utf-8");
      const storiesFile =
        typeof meta.stories === "string"
          ? path.join(storiesDir, `${meta.stories}.stories.tsx`)
          : null;

      return {
        name,
        slug: slugify(typeof meta.title === "string" ? meta.title : name),
        meta,
        sections: splitSections(body),
        props: readProps(componentFile, source),
        tokens: readTokenRefs(source),
        hardCoded: readHardCodedValues(source),
        source: path.relative(root, componentFile),
        componentFile,
        storiesFile: storiesFile != null && fs.existsSync(storiesFile) ? storiesFile : null,
      };
    });

const listComponents = () =>
  fs
    .readdirSync(componentsDir)
    .filter(file => file.endsWith(".tsx"))
    .map(file => file.replace(/\.tsx$/, ""))
    .sort();

export const lakeDocs = (): Plugin => ({
  name: "lake-docs",
  resolveId: id => (id === MODULE_ID ? RESOLVED_ID : undefined),
  load(id) {
    if (id !== RESOLVED_ID) {
      return;
    }
    const docs = readDocs();
    for (const doc of docs) {
      this.addWatchFile(path.join(componentsDir, `${doc.name}.md`));
      this.addWatchFile(doc.componentFile);
    }
    const imports = docs.flatMap((doc, index) => [
      `import * as component${index} from ${JSON.stringify(doc.componentFile)};`,
      doc.storiesFile != null
        ? `import * as stories${index} from ${JSON.stringify(doc.storiesFile)};`
        : "",
    ]);
    const entries = docs.map(
      ({ componentFile: _, storiesFile, ...doc }, index) =>
        `{ ...${JSON.stringify(doc)}, module: component${index}, stories: ${storiesFile != null ? `stories${index}` : "null"} }`,
    );
    return [
      ...imports,
      `export const docs = [${entries.join(",\n")}];`,
      `export const components = ${JSON.stringify(listComponents())};`,
    ].join("\n");
  },
  handleHotUpdate({ file, server }) {
    // A change to a Markdown file, or to the code of a documented component, rebuilds the pages.
    const documented = file.endsWith(".md") || fs.existsSync(file.replace(/\.tsx$/, ".md"));
    if (file.startsWith(componentsDir) && documented) {
      const module = server.moduleGraph.getModuleById(RESOLVED_ID);
      if (module != null) {
        server.moduleGraph.invalidateModule(module);
      }
      server.ws.send({ type: "full-reload" });
      return [];
    }
  },
});

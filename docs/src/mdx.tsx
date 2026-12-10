// How Markdown renders in a docs page: the same classes as the "Lake components" pages.
import {
  Children,
  type ComponentProps,
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";
import * as blocks from "./blocks";
import { Playground } from "./Playground";

type Parent = ReactElement<{ children?: ReactNode; colSpan?: number }>;

const textOf = (node: ReactNode): string =>
  typeof node === "string" || typeof node === "number"
    ? String(node)
    : isValidElement(node)
      ? textOf((node as Parent).props.children)
      : Array.isArray(node)
        ? node.map(textOf).join("")
        : "";

const labelRow = (row: Parent, labels: string[]) => {
  let column = 0;
  return cloneElement(row, {
    children: Children.map(row.props.children, cell => {
      if (!isValidElement(cell)) {
        return cell;
      }
      const label = labels[column] ?? "";
      column += Number((cell as Parent).props.colSpan ?? 1);
      return cloneElement(cell as ReactElement<{ "data-l"?: string }>, { "data-l": label });
    }),
  });
};

export const mdxComponents = {
  ...blocks,
  Playground,
  // Lists are rule lists; numbered lists are numbered rows.
  ul: (props: ComponentProps<"ul">) => <ul className="rl" {...props} />,
  ol: ({ children, ...props }: ComponentProps<"ol">) => (
    <ol className="nl" {...props}>
      {Children.map(children, child =>
        isValidElement(child)
          ? cloneElement(child as ReactElement<{ children?: React.ReactNode }>, {
              children: (
                <span>
                  {(child as ReactElement<{ children?: React.ReactNode }>).props.children}
                </span>
              ),
            })
          : child,
      )}
    </ol>
  ),
  // On phones the table stacks, and each cell shows its column name from data-l.
  table: ({ children, ...props }: ComponentProps<"table">) => {
    const sections = Children.toArray(children).filter(isValidElement) as Parent[];
    const head = sections.find(section => section.type === "thead");
    const headRow = Children.toArray(head?.props.children).find(isValidElement) as
      | Parent
      | undefined;
    // One label per column: a header cell spanning n columns labels all n.
    const labels = (
      Children.toArray(headRow?.props.children).filter(isValidElement) as Parent[]
    ).flatMap(cell => Array<string>(Number(cell.props.colSpan ?? 1)).fill(textOf(cell)));
    return (
      <div className="scroll">
        <table className="t stack" {...props}>
          {sections.map(section =>
            section.type === "thead"
              ? section
              : cloneElement(section, {
                  children: Children.map(section.props.children, row =>
                    isValidElement(row) ? labelRow(row as Parent, labels) : row,
                  ),
                }),
          )}
        </table>
      </div>
    );
  },
  // Code blocks show as plain pre, like the original pages.
  pre: ({ children }: ComponentProps<"pre">) => (
    <pre>
      {isValidElement(children)
        ? (children as ReactElement<{ children?: React.ReactNode }>).props.children
        : children}
    </pre>
  ),
};

// How Markdown renders in a docs page: the same classes as the "Lake components" pages.
import {
  Children,
  type ComponentProps,
  cloneElement,
  isValidElement,
  type ReactElement,
} from "react";
import * as blocks from "./blocks";
import { Playground } from "./Playground";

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
  table: (props: ComponentProps<"table">) => (
    <div className="scroll">
      <table className="t stack" {...props} />
    </div>
  ),
  // Code blocks show as plain pre, like the original pages.
  pre: ({ children }: ComponentProps<"pre">) => (
    <pre>
      {isValidElement(children)
        ? (children as ReactElement<{ children?: React.ReactNode }>).props.children
        : children}
    </pre>
  ),
};

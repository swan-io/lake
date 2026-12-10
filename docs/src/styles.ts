import { useLayoutEffect } from "react";

// Each page brings its own styles, like the separate pages it comes from.
export const useStyles = (...sheets: string[]) => {
  // biome-ignore lint/correctness/useExhaustiveDependencies: sheets are static imports
  useLayoutEffect(() => {
    const elements = sheets.map(css => {
      const element = document.createElement("style");
      element.textContent = css;
      document.head.appendChild(element);
      return element;
    });
    return () => {
      for (const element of elements) {
        element.remove();
      }
    };
  }, []);
};

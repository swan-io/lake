import "../../packages/lake/src/assets/fonts/Inter.css";
import "../../packages/lake/src/assets/fonts/RobotoMono.css";
import "../../packages/lake/src/assets/main.css";
import "./global.css";

import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { ComponentPage } from "./ComponentPage";
import { pages } from "./docs";
import { IndexPage } from "./IndexPage";

// Routes: #/ for the index, #/<slug> for a component page.
const read = () => window.location.hash.replace(/^#\/?/, "").split("/")[0] ?? "";

const useRoute = () => {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onChange = () => {
      // Section links (#overview) scroll; only #/… changes the page.
      if (window.location.hash !== "" && !window.location.hash.startsWith("#/")) {
        return;
      }
      setRoute(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
};

const App = () => {
  const route = useRoute();
  const page = pages.find(item => item.module.frontmatter.slug === route);
  return page == null ? <IndexPage pages={pages} /> : <ComponentPage key={page.path} page={page} />;
};

const root = document.getElementById("docs-root");
if (root != null) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

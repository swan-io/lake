import "../../packages/lake/src/assets/fonts/Inter.css";
import "../../packages/lake/src/assets/fonts/RobotoMono.css";
import "../../packages/lake/src/assets/main.css";
import "./doc.css";
import "./page.css";

import { components, docs } from "virtual:lake-docs";
import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { ComponentPage } from "./ComponentPage";
import { IndexPage } from "./IndexPage";

// Routes: #/ for the index, #/<slug> for a component page.
const read = () => window.location.hash.replace(/^#\/?/, "").split("/")[0] ?? "";

const useRoute = () => {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onChange = () => {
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
  const doc = docs.find(item => item.slug === route);
  return doc == null ? (
    <IndexPage docs={docs} components={components} />
  ) : (
    <ComponentPage key={doc.slug} doc={doc} />
  );
};

const root = document.getElementById("docs-root");
if (root != null) {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

import { SiteRoot } from "./SiteRoot";
import { DocumentationLayout } from "../features/documentation/components/DocumentationLayout";
import {
  createRootRoute,
  createRoute,
  createRouter,
  lazyRouteComponent,
} from "@tanstack/react-router";
import { loadDocument } from "../lib/source";
import { HomePage } from "../pages/HomePage";
import { DocumentPage, MissingPage } from "../pages/DocumentPage";
const root = createRootRoute({ component: SiteRoot, notFoundComponent: MissingPage });
const home = createRoute({ getParentRoute: () => root, path: "/", component: HomePage });
const lumen = createRoute({
  getParentRoute: () => root,
  path: "lumen",
  component: lazyRouteComponent(() => import("../pages/LumenPage"), "LumenPage"),
});
const docs = createRoute({
  getParentRoute: () => root,
  path: "docs",
  component: DocumentationLayout,
});
const docsIndex = createRoute({
  getParentRoute: () => docs,
  path: "/",
  loader: () => loadDocument(),
  component: DocumentPage,
});
const doc = createRoute({
  getParentRoute: () => docs,
  path: "$",
  loader: ({ params }) => loadDocument(params._splat),
  component: DocumentPage,
});
export const router = createRouter({
  routeTree: root.addChildren([home, lumen, docs.addChildren([docsIndex, doc])]),
  scrollRestoration: true,
  defaultPreload: "intent",
});
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

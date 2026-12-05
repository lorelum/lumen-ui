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
const homeEn = createRoute({ getParentRoute: () => root, path: "en", component: HomePage });
const LumenPage = lazyRouteComponent(() => import("../pages/LumenPage"), "LumenPage");
const lumen = createRoute({
  getParentRoute: () => root,
  path: "lumen",
  component: LumenPage,
});
const lumenEn = createRoute({
  getParentRoute: () => root,
  path: "en/lumen",
  component: LumenPage,
});
const docs = createRoute({
  getParentRoute: () => root,
  path: "docs",
  component: DocumentationLayout,
});
const docsIndex = createRoute({
  getParentRoute: () => docs,
  path: "/",
  loader: () => loadDocument(undefined, "zh"),
  component: DocumentPage,
});
const doc = createRoute({
  getParentRoute: () => docs,
  path: "$",
  loader: ({ params }) => loadDocument(params._splat, "zh"),
  component: DocumentPage,
});
const docsEn = createRoute({
  getParentRoute: () => root,
  path: "en/docs",
  component: DocumentationLayout,
});
const docsIndexEn = createRoute({
  getParentRoute: () => docsEn,
  path: "/",
  loader: () => loadDocument(undefined, "en"),
  component: DocumentPage,
});
const docEn = createRoute({
  getParentRoute: () => docsEn,
  path: "$",
  loader: ({ params }) => loadDocument(params._splat, "en"),
  component: DocumentPage,
});
export const router = createRouter({
  routeTree: root.addChildren([
    home,
    lumen,
    docs.addChildren([docsIndex, doc]),
    homeEn,
    lumenEn,
    docsEn.addChildren([docsIndexEn, docEn]),
  ]),
  scrollRestoration: true,
  defaultPreload: "intent",
});
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

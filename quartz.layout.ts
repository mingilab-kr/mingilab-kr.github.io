import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: Component.Footer({
    links: {
      GitHub: "https://github.com/aldzp923-art/aldzp923-art.github.io",
    },
  }),
}

// Explorer sort: tracks in numbered order (01 Reliability → 04 Side Lab),
// then chapters alphabetically with numeric awareness.
// NOTE: serialized with .toString() into the client bundle — keep it self-contained.
const explorerSort = (a: any, b: any) => {
  const order = ["Reliability Engineering", "Data & Statistics", "AI & Automation", "Side Lab"]
  if (a.isFolder !== b.isFolder) return a.isFolder ? -1 : 1
  const ai = order.indexOf(a.displayName)
  const bi = order.indexOf(b.displayName)
  if (ai !== -1 || bi !== -1) {
    if (ai === -1) return 1
    if (bi === -1) return -1
    return ai - bi
  }
  return a.displayName.localeCompare(b.displayName, undefined, { numeric: true, sensitivity: "base" })
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ConditionalRender({
      component: Component.ArticleTitle(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ConditionalRender({
      component: Component.ContentMeta({ showReadingTime: true, showComma: true }),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ConditionalRender({
      component: Component.TagList(),
      condition: (page) => page.fileData.slug !== "index",
    }),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
        { Component: Component.ReaderMode() },
      ],
    }),
    Component.Explorer({
      title: "지식 탐색기",
      // progressive drill-down: all folders start collapsed (4 tracks → chapters → notes)
      folderDefaultState: "collapsed",
      folderClickBehavior: "collapse",
      useSavedState: true,
      sortFn: explorerSort,
    }),
  ],
  right: [
    Component.Graph({
      localGraph: {
        depth: 1,
        scale: 1.05,
        repelForce: 0.6,
        centerForce: 0.3,
        linkDistance: 32,
        fontSize: 0.55,
        opacityScale: 1,
        showTags: false,
      },
      globalGraph: {
        depth: -1,
        scale: 0.85,
        repelForce: 0.35,
        centerForce: 0.25,
        linkDistance: 22,
        fontSize: 0.45,
        opacityScale: 1,
        showTags: false,
      },
    }),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle(), Component.ContentMeta()],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
      ],
    }),
    Component.Explorer({
      title: "지식 탐색기",
      folderDefaultState: "collapsed",
      folderClickBehavior: "collapse",
      useSavedState: true,
      sortFn: explorerSort,
    }),
  ],
  right: [],
}

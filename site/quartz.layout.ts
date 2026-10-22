import { siteLayout } from "./mathstruct/layout"

export const { sharedPageComponents, defaultContentPageLayout, defaultListPageLayout } =
  siteLayout({
    footerLinks: {
      GitHub: "https://github.com/MathStruct/CategoryTheory-ML-Wiki",
      MathStruct: "https://mathstruct.org/",
    },
    // a giscus comment thread on every page (GitHub Discussions, category Announcements)
    comments: {
      repo: "MathStruct/CategoryTheory-ML-Wiki",
      repoId: "R_kgDOUX_6Ew",
      category: "Announcements",
      categoryId: "DIC_kwDOUX_6E84DJXC2",
    },
  })

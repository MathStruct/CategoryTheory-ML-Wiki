import { siteLayout } from "./mathstruct/layout"

export const { sharedPageComponents, defaultContentPageLayout, defaultListPageLayout } =
  siteLayout({
    footerLinks: {
      GitHub: "https://github.com/MathStruct/CategoryTheory-ML-Wiki",
      MathStruct: "https://mathstruct.org/",
    },
  })

import { siteConfig } from "./mathstruct/config"

// The plugins, theme and fixes shared by all MathStruct sites are in the preset
// (https://github.com/MathStruct/quartz, mathstruct/config.ts); this file only says what is
// particular to the wiki.
export default siteConfig({
  pageTitle: "Category Theory Wiki",
  baseUrl: "mathstruct.org/CategoryTheory-ML-Wiki",
  ignorePatterns: ["templates"],
})

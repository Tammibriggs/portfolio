/* global __CASE_STUDY_IDS__ */
// Project ids that have a case-study page. vite.config.js lists them from the
// .mdx files in src/case-studies/ when the site is built.
const ids = __CASE_STUDY_IDS__;

export function hasCaseStudy(projectId) {
  return ids.includes(projectId);
}

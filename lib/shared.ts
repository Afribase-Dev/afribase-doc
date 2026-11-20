import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Afribase Docs';
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://docs.useafribase.app';
export const dashboardUrl = 'https://useafribase.app';
export const apiUrl = 'https://api.useafribase.app';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

// "Edit this page" target. The docs repo has not been pushed anywhere yet:
// set these once it has a home (see REPORT.md).
export const gitConfig = {
  user: process.env.NEXT_PUBLIC_DOCS_REPO_OWNER ?? 'Altris-Product-Systems',
  repo: process.env.NEXT_PUBLIC_DOCS_REPO_NAME ?? 'afribase-docs',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}

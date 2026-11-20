# Afribase Docs

Documentation site for Afribase, built with Next.js (App Router) and Fumadocs. Exported as a static site.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static output in out/
npm run check:links
```

- Pages live in `content/docs/**.mdx`; sidebar order comes from each folder's `meta.json`.
- `content/drafts/` holds pages for unreleased features. It is not read by the build.
- The REST API reference (`content/docs/api-reference/`) is generated from `openapi/openapi.yaml` with `npm run generate:api`.

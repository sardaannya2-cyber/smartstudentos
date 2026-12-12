<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## StudentOS port
- src/studentos/ holds the imported StudentOS app (markup, CSS, vanilla JS) rendered by src/routes/app.tsx; why: faithful migration of a single-file app, behaviour unchanged.
- Workspace data stays in browser localStorage (keys `studentos_v3_*`); why: the original app is device-local with no accounts.

## Public site and SEO
- Public marketing pages (/, /features, /about, /tools and the tool pages listed in src/lib/tools.ts) are React routes using src/components/site/SiteLayout and `pageHead()` from src/lib/seo.ts; the StudentOS workspace lives at /app with noindex; why: only marketing pages may be indexed, the workspace holds personal data.
- Links into /app use `reloadDocument`; why: the vanilla app initialises once per page load.
- Every route sets staticData.sitemap; /sitemap.xml is derived from the router.
- Standalone tool pages keep their data in localStorage keys `studentos_tools_*`, separate from the workspace; why: the vanilla workspace owns `studentos_v3_*`.
- Browser-local tool state reads after mount and tolerates storage write failures; why: stable server rendering and usable controls when storage is unavailable.
- The public header and workspace sidebar import the emblem through a CDN asset pointer, with a matching raster favicon in public/; why: lightweight image delivery and consistent branding.
- Public sharing metadata uses one CDN image pointer through OG_IMAGE in src/lib/seo.ts; why: consistent, share-sized branding across public pages.

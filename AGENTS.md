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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application architecture
- Keep the imported configurator at `src/routes/index.tsx` and presentation screens in `src/components`; TanStack Start owns routing and SSR.
- Keep the supplied fixed demonstration catalogs in `src/data/menuCatalog.ts`; this is sample data, not a growing production inventory.
- Import image URLs from Lovable Assets JSON pointers; source filesystem URLs do not survive publication.
- Store catalog filters in TanStack URL search state so navigation retains filter selections.
- Preserve the source's explicit simulation checkout and user-initiated WhatsApp handoff; never claim payment or delivery confirmation.

- Scope landing colors and cinematic CSS to `intro-*` semantic tokens and selectors so redesigns cannot alter simulator themes; honor reduced motion and keep decorative title animation under five seconds without looping, avoiding a pause control.
- Keep landing action labels in a flexible center column with equal fixed icon columns, fluid card spacing and natural vertical scrolling so narrow screens retain full labels and touch targets.
- Keep offline image-generation manifests under `.lovable/media`, keyed by catalog niche and product ID; do not import generation prompts into runtime bundles.
- Keep generated catalog covers in a niche-keyed map separate from product image constants so replacing a cover never changes individual item photos.

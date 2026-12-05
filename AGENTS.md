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

- Portfolio content lives in src/data/portfolio.ts; components read from it so the owner edits one file. An empty URL renders a disabled button, never a dead link.
- Keep the mobile menu positioned below the sticky header rather than in its flow so anchor clearance stays stable when the menu closes.
- Respect reduced motion with Framer Motion's preference hook and CSS overrides so entrance effects, typing, cursor blinking, and scrolling remain accessible.
- Track the home page's active navigation section from scroll position, not just the URL hash, so manual scrolling and case-study returns highlight the visible section.
- Keep the supplied resume in public at its configured case-sensitive path so native downloads and direct PDF navigation work without app routing.
- Shared portfolio frames support an opt-in plain variant; keep the terminal default so untouched project, contact, and case-study views remain compatible.
- SkillsGrid measures content for row spans and uses wider featured categories on desktop so all original skills remain visible without stretched cards.

# Offtrail demo repo

Small React + Vite app for the Figma SC demo. It is "Starting Point B": the version an engineer built in Claude Code.

## Rules
- Reuse `src/components/ConditionBanner.tsx` for any trail condition UI. Do not rebuild it.
- Match the Offtrail Figma file: dark theme, event background #424857, orange #ff932e, ink #2c3039, light blue #d2edff.
- Labels use Geist Mono, display text uses Workbench, body uses Inter.
- Run `npm run build` before saying the work is done.

## Demo task (MCP step)
Use the Figma MCP server on the frame "2 Report a trail condition" and rebuild `App.tsx`'s "Post a trail update" form as a bottom sheet:
status chips (Clear, Muddy, Flooded, Closed), one "Note for members" textarea, and a full-width "Post update" button.
After posting, show `ConditionBanner` at the top of the event info.

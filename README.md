# Offtrail demo repo

Supports the Figma Solutions Consultant demo for Offtrail. A host shares trail conditions on an event page so members know what to expect.

## Run it
```bash
npm install
npm run dev        # http://localhost:3000
```

## What is here
| File | Role in the demo |
|---|---|
| `src/App.tsx` | Starting Point B. The long-form update page built in Claude Code. Brought into Figma with Code Layers. |
| `src/components/ConditionBanner.tsx` | The real component. Designers see it in Figma, engineers import it. |
| `src/components/ConditionBanner.figma.tsx` | Code Connect mapping. Links the Figma component set to the React component and its props. |
| `CLAUDE.md` | Instructions the coding agent reads. Used in the MCP step. |

## Demo run of show
1. **Gather (Code Layers).** Run `npm run dev`. Bring the localhost page into Figma next to the designer's version (Starting Point A).
2. **Decide (Figma Design).** Compare both on one canvas. Comment on the screen. Pick the bottom-sheet flow.
3. **Refine (Figma Agent).** Apply the feedback to the screen using Offtrail components. Click through the prototype.
4. **Hand off (Dev Mode, Code Connect, MCP).**
   - Dev Mode: mark the screen Ready for dev and inspect `ConditionBanner`.
   - Code Connect: set the node URL in `ConditionBanner.figma.tsx`, then `npx figma connect publish`.
   - MCP: in Claude Code, connect the Figma MCP server and paste the task from `CLAUDE.md`.

## Honest notes
- The Code Connect file is a working template. It only shows in Dev Mode after the Offtrail library is published and `figma connect publish` runs with a Figma token.
- `Offtrail` and its data are fictional and used for the interview demo.

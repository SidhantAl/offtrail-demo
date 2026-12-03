import figma from "@figma/code-connect";
import { ConditionBanner } from "./ConditionBanner";

// Maps the ConditionBanner component set in the Offtrail Figma file to the real React component.
// Replace the URL with the published library node before running `npm run figma:publish`.
figma.connect(
  ConditionBanner,
  "https://www.figma.com/design/eYAoCqyIOQoFg3ZE2ULrhD/Offtrail?node-id=1044418-349",
  {
    props: {
      status: figma.enum("status", {
        clear: "clear",
        muddy: "muddy",
        flooded: "flooded",
        closed: "closed",
      }),
      note: figma.textContent("note"),
      updatedBy: figma.textContent("meta"),
    },
    example: ({ status, note, updatedBy }) => (
      <ConditionBanner status={status} note={note} updatedBy={updatedBy} updatedAt="2h ago" />
    ),
  }
);

# Interactive 360° tour — changed files

Scope starts with replacing the scrolling photo story with the 360° viewer. The earlier `src/components/community-story.tsx` remains preserved for rollback.

## Added for the 360° tour
- `src/components/spaces-tour.tsx` — viewer, markers, information panels and cinematic handoff.
- `src/assets/tour/pano-main-hall.jpg.asset.json` — main hall panorama.
- `src/assets/tour/pano-al-khabia.jpg.asset.json` — الخابية panorama.
- `src/assets/tour/pano-al-hasad.jpg.asset.json` — الحصاد panorama.
- `src/lib/tour-positions.ts` — approved full-photo marker coordinates.
- `src/lib/tour-positions.test.ts` — room geography checks.

## Existing files changed during the 360° work
- `src/routes/index.tsx` — renders SpacesTour instead of the previous scrolling story.
- `src/styles.css` — viewer and marker stylesheets.
- `package.json` and `bun.lock` — viewer, marker, test and animation dependencies.
- `AGENTS.md` — tour architecture rules.
- `roadmap.md` — task checklist.
- `src/integrations/supabase/types.ts` — generated type update appearing in the same history; not part of the tour implementation.

## Added with the cinematic scrolling enhancement
- `src/lib/tour-cinematic.ts` — camera progress and exploration handoff rules.
- `src/lib/tour-cinematic.test.ts` — phase and camera checks.
- `INTERACTIVE-TOUR-CHANGES.md` — this inventory.

No tour files were deleted. Other approved marker positions remain unchanged; الغرس and الخابية have been swapped. Existing uploaded images are used instead of mock URLs, and الغرس/المكتب remain information-only until their panoramas arrive.

## Full-turn doorway storytelling and explicit exploration
- `src/lib/tour-cinematic.ts` and its tests — full 360° turn and five descriptions selected by doorway direction.
- `src/components/spaces-tour.tsx` — glass enter/exit controls, page scrolling preserved, reservation links removed from information panels.
- `AGENTS.md` and `roadmap.md` — updated interaction rules and task checklist.
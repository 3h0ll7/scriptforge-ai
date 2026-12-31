# Project Architecture

- Keep post-generation utilities as focused components rendered by `ScriptOutput`; this preserves the input form as script setup only and keeps result-dependent tools unavailable until generation completes.
- Structure the primary page as fixed top navigation, hero, example film, idea wall, brief with its results, and closing stack. This order takes a visitor from an idea to a finished script.
- The design is "the shooting script": every colour is a script-revision paper defined once as `--sheet-*` (loose pages, same in both themes) or `--ground-*` (full-bleed areas, dark at night) in `index.css`. A platform always owns the same paper, set in `src/lib/papers.ts`. Do not add colours outside this set to the interface.
- Keep `paperHex` in `src/lib/papers.ts` in step with the `--sheet-*` tokens; the 3D scene cannot read CSS variables.
- Load `src/lib/paperScene.ts` (three.js) only through the dynamic import in `PaperSky`, and keep the page complete without it: it is decoration, hidden from assistive technology, with a flat fallback.
- Every string goes through `useAppSettings` in English and Modern Standard Arabic. Never set letter-spacing on Arabic text; it breaks the joins.
- Keep pre-generation starters (hero topic, idea wall) feeding `ScriptForm` through its `preset` prop instead of duplicating form state. A preset with `submit` writes the script straight away.
- Keep the public workspace independent of the auth provider and user-specific history writes; this prevents account state from blocking anonymous generation while preserving existing private records.
- Route script and video-prompt completions exclusively through the shared server-side Groq client; this avoids dependence on Lovable AI credits and keeps credentials out of the browser.
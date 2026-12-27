# AGENTS.md

Operating instructions for coding agents working in this repository, following the [AGENTS.md](https://agents.md) open standard (`agentsmd/agents.md`) and Andrej Karpathy's coding-agent guidelines (`multica-ai/andrej-karpathy-skills`).

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

---

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

## 5. Project Context — TEkno Workspace

### Stack
- Vanilla HTML / CSS / JavaScript (Web Audio API, Web MIDI, Surge XT compiled to WASM via Emscripten)
- Zero-dependency Node.js (v24 ESM) dev tooling (`scripts/dev.mjs`, `scripts/new-app.mjs`)
- Bash build and packaging scripts (`scripts/build-surge.sh`, `scripts/package-app.sh`)

### Commands
- `npm run dev` — start local live-reload dev server for `apps/sequencer` (`http://127.0.0.1:3000`)
- `npm run dev:open` — start dev server and open browser
- `npm run dev -- <app> --port <n>` — serve another app from `apps/<app>`
- `npm run new:app -- <name>` — scaffold a new app in `apps/<name>`
- `npm run process:inbox` — extract, trim, normalize (-1 dBFS), and embed raw audio files from `samples/inbox/` into `samples/` and `apps/sequencer/samples.js`
- `npm run process:vocals` — run local AI vocal stem separation (UVR-MDX-NET-Voc_FT ONNX via `scripts/.vocal-venv/`), save 48 kHz mono stems to `samples/vocals/`, embed into `apps/sequencer/vocals.js`, and archive raw files from `samples/vocals/inbox/` (use `--dry` to skip AI separation or `--setup-only` to bootstrap venv + model)
- `npm run build:touchbar` — compile and ad-hoc codesign `native/touchbar-app/TEknoTouchBar.m` into `~/Desktop/TEkno Sequencer.app`
- `npm run build:surge` — sync `engines/surge-wasm/surge_web.cpp` and `stubs/execinfo.h` to `~/tekno-build`, rebuild `surge_web` with `ninja`, copy `surge_web.js` to `apps/sequencer/`
- `npm run package` — package `apps/sequencer` into `releases/sequencer-YYYYMMDD.zip`
- Syntax check scripts:
  `node --check scripts/dev.mjs && node --check scripts/new-app.mjs && bash -n scripts/build-surge.sh && bash -n scripts/package-app.sh`

### Layout
- `apps/sequencer/` — TEkno FS-16 Found-Sound Step Sequencer + Surge XT panel
- `shared/` — shared JS/CSS/WebAudio modules (served at `/shared/` in dev server)
- `engines/surge-wasm/` — C++ wrapper (`surge_web.cpp`) and `stubs/execinfo.h` (`.toolchain` symlinks to `~/tekno-build`)
- `native/touchbar-app/` — native Objective-C macOS `WKWebView` + Touch Bar desktop app (`TEknoTouchBar.m`)
- `daw/ableton-tekno/` — Ableton Live sets and raw found-sound recordings
- `samples/` (incl. `samples/inbox/`), `docs/`, `releases/`, `scripts/`

### Boundaries / Don'ts
- Do **not** move or delete `~/tekno-build` (contains hardcoded CMake/emsdk paths).
- Do **not** commit `apps/sequencer/surge_web.js` (30 MB build artifact), `releases/*.zip`, `engines/surge-wasm/.toolchain`, `samples/.raw-archive/`, `samples/vocals/.raw-archive/`, `scripts/.vocal-venv/`, `scripts/.vocal-models/`, or `native/touchbar-app/build/`.
- Keep `apps/sequencer/index.html` standalone and offline-openable via `file://` (do not hardcode dev-server reload scripts into source HTML; `scripts/dev.mjs` injects reload dynamically).
- Keep the workspace zero-dependency unless explicitly asked to add npm packages.

### Ongoing Inbox Workflow (`samples/inbox/`)
- Whenever raw audio files are present in `samples/inbox/`, run `npm run process:inbox` to trim silence, normalize to -1 dBFS, export a 48 kHz mono WAV into `samples/`, embed it into `apps/sequencer/samples.js`, and archive the raw file.

### Ongoing Vocals Inbox Workflow (`samples/vocals/inbox/`)
- Whenever raw songs or vocal recordings are present in `samples/vocals/inbox/`, run `npm run process:vocals` (or `npm run process:vocals -- --dry` for already-dry voice recordings) to isolate the vocal stem locally via ONNX (`UVR-MDX-NET-Voc_FT.onnx`), trim silence, normalize to -1 dBFS, export a 48 kHz mono WAV into `samples/vocals/`, embed it into `apps/sequencer/vocals.js`, and archive the raw file to `samples/vocals/.raw-archive/`.

### Ongoing GitHub & README Workflow
- After **every** completed task, update `README.md` (relevant feature/command sections + a new entry in `## Changelog / Fertige Tasks`), commit all changes cleanly, and push to GitHub (`git push origin master`).

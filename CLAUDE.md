# pc-gens — instructions for agents

Public repo of Perchance generators that load live from GitHub. The user works **entirely on mobile**: they never edit code in the Perchance editor, they only open the generator page. You make the changes and push; they refresh.

## How it works

- Each folder is one generator: `lists.txt` + `loader.html` (pasted into Perchance once by the user) and `app.html` (the real app).
- `loader.html` fetches the latest commit id on `main` from the GitHub API, then fetches `<folder>/app.html` at that commit and injects it into the page. **A push to `main` is live within seconds.** There is no staging: anything pushed to `main` is what the user sees on their next refresh.
- The loader shows a small corner tag `<folder> @<short-sha>` after loading (grey = latest commit, yellow = fell back to the cached `main` copy, red = an error).

## Rules

1. **Standard lists panel.** New generators copy `_template/lists.txt` unchanged. It imports both plugins:
   - `ai` — ai-text-plugin
   - `textToImagePlugin` — text-to-image-plugin
   Never require a lists change for a feature. If a generator truly needs a new plugin import, tell the user plainly that they must re-paste `lists.txt` into the lists panel.
2. **Everything lives in `app.html`.** Do not use Perchance list features (`$meta`, `settings` blocks, `[...]` / `{a|b}` templates). Call the plugins directly from JS (`ai({...})`, `await textToImagePlugin({...})`) and keep data in the app's own JS.
3. **Loader constraints on `app.html`:**
   - Only `<style>`, `<link>`, `<meta>` from `<head>` are copied; `<script>` tags in `<head>` are **skipped**. Put all scripts in `<body>`.
   - Scripts run after the DOM already exists, and `DOMContentLoaded` / `load` have already fired: call your init directly at the end of the script.
   - Perchance does not process the fetched HTML, so write `[` `]` literally (no `\[` escapes).
   - External `<script src>` works and loads in order.
4. **Don't change `loader.html` or `_template/loader.html` casually.** The user would have to re-paste it into every generator. If a loader change is really needed, say so and explain why.
5. **Theme:** VSCode dark editor look. Background `#1e1e1e`, surface `#252526`, border `#3c3c3c`, text `#d4d4d4`, dim `#858585`, accent `#569cd6`; font `'Cascadia Code', Consolas, 'Courier New', monospace`; compact, no big headings. Favicon `https://code.visualstudio.com/favicon.ico`.
6. **Mobile first.** Design for a phone screen: tap targets ≥ 36px, no hover-only controls, layouts that work at ~400px wide.
7. Saved data (localStorage / IndexedDB) is per Perchance generator name, not per folder.

## Plugin reference

Plugin docs are in `docs/` (Perchance's own documentation; `docs/md/` is the cleaned-up version, `docs/raw/` the original text). Read the relevant ones before writing plugin code:
- `docs/md/ai-text-plugin.md`, `docs/md/ai-text-plugin-best-practices.md`
- `docs/md/text-to-image-plugin.md`, `docs/md/text-to-image-plugin-best-practices.md`
- `docs/md/perchance-tutorial.md`, `docs/raw/comments-plugin.txt`, `docs/raw/ai-text-system-prompt.txt`

Quick shapes (see `prompt-refiner/app.html` for a working image example):

```js
// Text: returns a stream object; await it for the final result.
window.lastGenerationStreamObj = ai({
  instruction: '...',
  startWith: '',
  onChunk: data => { /* data.textChunk, data.fullTextSoFar */ },
  onFinish: data => { /* data.text, data.stopReason */ },
});
let { countTokens, idealMaxContextTokens } = ai({ getMetaObject: true }); // top level of the script
try { window.lastGenerationStreamObj.stop(); } catch (e) {}              // stop button

// Image
let result = await textToImagePlugin({ prompt, negativePrompt, seed, guidanceScale, resolution });
// result.dataUrl, result.canvas, result.inputs.seed
```

Only use options documented in the plugin docs; don't invent parameters.

## Workflow

1. Edit `<folder>/app.html`.
2. Syntax-check the inline scripts (e.g. extract each `<script>` body and compile with `node`'s `vm.Script`).
3. Commit and push to `main`.
4. Confirm `https://raw.githubusercontent.com/riesegarder/pc-gens/<sha>/<folder>/app.html` returns 200.
5. Tell the user the short sha so they can match it against the corner tag after refreshing.

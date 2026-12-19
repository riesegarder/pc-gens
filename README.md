# pc-gens

Perchance generators, loaded live from this repo.

Each folder is one generator:

| File | Where it goes |
|---|---|
| `lists.txt` | Paste into the Perchance **lists** panel once. Only needs pasting again if a plugin import is added. |
| `loader.html` | Paste into the Perchance **HTML** panel once. |
| `app.html` | The real app. Fetched by the loader at runtime, so edits here go live on the next page load. |

The loader asks GitHub's API for the latest commit id on `main` and fetches `app.html` at that commit, so updates show up within seconds of a push. If the API is unavailable (e.g. rate limit: 60 requests/hour per IP), it falls back to the `main` branch copy, which can be up to ~5 minutes old, and shows a yellow note in the corner. Errors in the app show as a red note in the corner (tap to dismiss).

## Standard

- Every generator uses the **standard lists panel** from `_template/lists.txt`, which imports both plugins (`ai` = ai-text-plugin, `textToImagePlugin` = text-to-image-plugin), whether or not it uses both yet. That way the lists panel never needs re-pasting.
- **Everything else lives in `app.html`.** No Perchance list features (`$meta`, `settings` blocks, `[...]` templates); the app calls the plugins directly from JavaScript and keeps its data in its own code.
- `loader.html` is `_template/loader.html` with `__GEN__` replaced by the folder name.

See `CLAUDE.md` for the full rules agents follow when editing this repo.

## New generator

1. Copy `_template/lists.txt` → `<name>/lists.txt` and `_template/loader.html` → `<name>/loader.html` (set `GEN = '<name>'`).
2. Write `<name>/app.html`.
3. On Perchance: create the generator, paste `lists.txt` into the lists panel and `loader.html` into the HTML panel, save.

## Generators

| Folder | What | Notes |
|---|---|---|
| `prompt-refiner` | Iterative image prompt refinement | Predates the standard: its lists panel imports only `textToImagePlugin`. Re-paste the standard `lists.txt` if it ever needs `ai`. |

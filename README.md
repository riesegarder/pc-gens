# pc-gens

Perchance generators, loaded live from this repo.

Each folder is one generator:

| File | Where it goes |
|---|---|
| `lists.txt` | Paste into the Perchance **lists** panel (once; again only if plugin imports change). |
| `loader.html` | Paste into the Perchance **HTML** panel (once). |
| `app.html` | The real app. Fetched by the loader at runtime, so edits here go live on the next page load. |

The loader asks GitHub's API for the latest commit id on `main` and fetches `app.html` at that commit, so updates show up within seconds of a push. If the API is unavailable (e.g. rate limit: 60 requests/hour per IP), it falls back to the `main` branch copy, which can be up to ~5 minutes old, and shows a yellow note in the corner.

## Generators

- `prompt-refiner` — iterative image prompt refinement (text-to-image-plugin).

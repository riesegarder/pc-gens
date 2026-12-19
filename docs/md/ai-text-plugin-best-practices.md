# AI Text Plugin — Best Practices

Derived from studying the official Perchance reference generators: `ai-text-generator`, `ai-text-rewriter`, `ai-rpg`, `ai-chat`, `story-ai`, `ai-character-chat`.

---

## Token Counter

Get `countTokens` and `idealMaxContextTokens` by calling `ai({getMetaObject:true})` **at the top level of the HTML `<script>` block** (not inside a function):

```js
let { countTokens, idealMaxContextTokens } = ai({getMetaObject:true});
```

- `countTokens(text: string): number` — synchronous, approximate token count
- `idealMaxContextTokens: number` — the model's ideal max context window

**Debounce token count updates at 600ms** on `input` events. Also call once on load via `setTimeout(..., 3000)`:

```js
let tokenCheckDebounce = null;
function updateTokenCount() {
  clearTimeout(tokenCheckDebounce);
  tokenCheckDebounce = setTimeout(() => {
    let count = countTokens(instructionEl.value + "\n" + startWithEl.value);
    tokenCountEl.textContent = `${count} / ${idealMaxContextTokens}`;
  }, 600);
}
instructionEl.addEventListener("input", updateTokenCount);
startWithEl.addEventListener("input", updateTokenCount);
setTimeout(updateTokenCount, 3000);
```

---

## Generation State

Use a `window.currentlyGenerating` guard at the top of the generate function to prevent double-triggers:

```js
async function generate() {
  if(window.currentlyGenerating) return;
  window.currentlyGenerating = true;
  window.userClickedStop = false;

  window.lastGenerationStreamObj = ai({ ... });
  loaderEl.innerHTML = window.lastGenerationStreamObj.loadingIndicatorHtml;
  let data = await window.lastGenerationStreamObj;
  loaderEl.innerHTML = "";

  window.currentlyGenerating = false;
}
```

Store the pending object as `window.lastGenerationStreamObj` so the stop button can always reach it.

---

## Stop Button

- Initially hidden: `style="display:none"`
- Shown in `onStart`: `stopBtn.style.display = "block"`
- Hidden in `onFinish`: `stopBtn.style.display = "none"`
- Self-hides and stops in `onclick`:

```html
<button id="stopBtn"
  onclick="window.userClickedStop = true; window.lastGenerationStreamObj.stop(); this.style.display='none';"
  style="display:none;">🛑 stop</button>
```

Always wrap `.stop()` in `try/catch` since generation may have already ended naturally:

```js
try { window.lastGenerationStreamObj.stop(); } catch(e) {}
```

---

## Button States via `onStart` / `onFinish`

**`onStart`** — disable controls, show loading state:

```js
onStart(data) =>
  window.gotFirstChunk = false;
  window.withheldTrailingNewlines = "";
  generateBtn.disabled = true;
  continueBtn.disabled = true;
  retryBtn.disabled = true;
  generateBtn.textContent = "⌛ loading...";
  stopBtn.style.display = "block";
```

**`onFinish`** — re-enable controls, persist output:

```js
onFinish(data) =>
  generateBtn.disabled = false;
  continueBtn.disabled = false;
  retryBtn.disabled = false;
  generateBtn.textContent = "🔁 regenerate";
  stopBtn.style.display = "none";
  loaderEl.innerHTML = "";
  localStorage.response = responseEl.value;
```

---

## Streaming Output via `onChunk`

The simplest approach: use `outputTo = [responseEl]` to let the plugin handle appending. Then `onChunk` only needs to auto-scroll:

```js
settings
  outputTo = [responseEl]
  onChunk(data) =>
    if(responseEl.scrollTop > responseEl.scrollHeight - responseEl.offsetHeight - 65) {
      responseEl.scrollTop = 99999999;
    }
```

If you need manual control (e.g. append to a textarea yourself), use the **withheld trailing newlines trick** to prevent scroll jank when `trim()` is called in `onFinish`:

```js
onChunk(data) =>
  if(data.isFromStartWith) return; // skip — already visible if hideStartWith=false
  let textChunk = data.textChunk;
  // Inject any buffered trailing newlines from the previous chunk
  textChunk = window.withheldTrailingNewlines + textChunk;
  window.withheldTrailingNewlines = "";
  // Buffer any trailing newlines from this chunk
  let trailingNewlines = textChunk.match(/\n+$/)?.[0];
  if(trailingNewlines) {
    window.withheldTrailingNewlines = trailingNewlines;
    textChunk = textChunk.replace(/\n+$/, "");
  }
  if(textChunk.length > 0) {
    responseEl.appendText(textChunk);
  }
  window.gotFirstChunk = true;
  // Auto-scroll
  if(responseEl.scrollTop > responseEl.scrollHeight - responseEl.offsetHeight - 65) {
    responseEl.scrollTop = 99999999;
  }
```

---

## Continue Functionality

Simplest pattern: `startWith()` returns the existing output when non-empty. The entire current output becomes the startWith, and the AI resumes from the end of it.

```js
settings
  startWith() =>
    if(responseEl.value.trim() === "") return "";
    return responseEl.value;
  hideStartWith() =>
    return responseEl.value.trim() === ""; // hide startWith only on fresh generation
```

The Continue button just calls `generate()` — the `startWith()` function handles the distinction.

---

## Error Handling

Check `data.stopReason !== "error"` after `await` before performing post-generation actions:

```js
let data = await window.lastGenerationStreamObj;
if(data.stopReason !== "error" && !window.userClickedStop) {
  // safe to do post-gen things (e.g. enable rating, save, etc.)
}
```

No generators implement automatic retry — all require user action.

---

## Persistence (localStorage)

Save in multiple places for robustness:

1. **In `onFinish`** — after generation completes
2. **Debounced on `input`** — for manual edits (2000ms debounce)
3. **Immediately on `visibilitychange`** and **`beforeunload`** — for tab switches and closes

```js
// 1. In onFinish:
onFinish(data) =>
  localStorage.response = responseEl.value;
  localStorage.instruction = instructionEl.value;

// 2. Debounced on input:
responseEl.addEventListener("input", function() {
  clearTimeout(window.savDebounce);
  window.savDebounce = setTimeout(() => {
    localStorage.response = responseEl.value;
  }, 2000);
});

// 3. On hide/unload:
document.addEventListener("visibilitychange", () => {
  if(document.hidden) {
    localStorage.response = responseEl.value;
    localStorage.instruction = instructionEl.value;
  }
});
window.addEventListener("beforeunload", () => {
  localStorage.response = responseEl.value;
  localStorage.instruction = instructionEl.value;
});
```

---

## Instruction Building

For instructions that contain user-supplied text, use `literal()` to prevent Perchance from evaluating square/curly brackets in the user's text:

```js
// In lists:
myPrompt
  instruction = [literal(instructionEl.value)]
```

Or pass `instruction` as a function in JS to prevent evaluation:

```js
ai({
  instruction: () => instructionEl.value,
  startWith: () => startWithEl.value,
})
```

Using a function is the safest approach when calling from JS.

---

## `loadingIndicatorHtml`

The plugin exposes a built-in loading spinner. Show it while waiting for the first chunk:

```js
window.lastGenerationStreamObj = ai({ ... });
loaderEl.innerHTML = window.lastGenerationStreamObj.loadingIndicatorHtml;
let data = await window.lastGenerationStreamObj;
loaderEl.innerHTML = "";
```

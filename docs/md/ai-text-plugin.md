# AI Text Plugin

This plugin allows you to generate text with AI. It doesn't run on your actual device like other Perchance plugins because it requires too much computational power, so it runs on server GPUs. For that reason, this plugin is **funded with ads** — an ad will appear on your generator for non-logged-in users if you import this plugin (at the bottom of the screen). The ad disappears if you remove the plugin.

---

## Getting Started

Import the plugin by adding this line to your Lists editor:

```
ai = {import:ai-text-plugin}
```

### Basic Example

```
character
  {mech|demon|cyberpunk} {warrior|minion|samurai}

place
  a retropunk distopia
  a small village
  a mountainous region
  an underwater cavern

season
  winter
  summer

poemPrompt
  instruction = Write a haiku about a [character] in [place] during [season].

output
  [ai(poemPrompt)]
```

You can hover over the little icon at the end of the generated text to see the instruction that was used.

### Passing Instructions Directly

You can pass a string directly into the plugin — it will be interpreted as the instruction:

```
output
  [ai("Explain quantum field theory to a toddler.")]
```

---

## Prompt Options

### `instruction`

Your instruction to the AI on what to write.

```
poemPrompt
  instruction = Write a haiku about a [character] in [place] during [season].
```

### `startWith`

Text that you want the AI's response to start with:

```
storyPrompt
  instruction = Write a {spooky|silly} story involving {a} {import:object}.
  startWith = It was the night before Christmas in
```

### `stopSequences`

The AI will stop writing when it thinks it's finished, but you can also provide words/phrases that force it to stop:

```
myPrompt
  instruction = ...
  stopSequences = THE END
```

### `hideStartWith`

Set to `true` to hide the `startWith` text from the output — only the text generated after it will be shown:

```
myPrompt
  startWith = Once upon a time
  hideStartWith = true
```

### `outputTo`

Output the AI's response into a specific HTML element by its `id`:

```
myPrompt
  instruction = ...
  outputTo = [myCoolElement]
```

(Requires an element with `id="myCoolElement"` in the HTML editor.)

### `style`

CSS styles to apply to the visual display of the output text:

```
marioAffirmationsPrompt
  instruction = Be Mario, and give me 3 positive affirmations with Mario's accent.
  style = text-align:left; color:blue; font-weight:bold; border:2px solid red; display:block; max-width:600px; margin:0 auto; padding:0.5rem;
```

### `endButtons`

Set to `none` to hide the edit/continue buttons at the end of the response:

```
myPrompt
  instruction = ...
  endButtons = none
```

---

## Callback Options

### `onChunk(data)`

Runs after every chunk (usually a word or part of a word) is received:

- `data.textChunk` — the current chunk
- `data.fullTextSoFar` — all text received so far
- `data.isFromStartWith` — whether the chunk is from the `startWith` text

### `onStart(data)`

Runs at the start of the generation process:

- `data.inputs.instruction`
- `data.inputs.startWith`
- etc.

### `onFinish(data)`

Runs at the end of the generation process:

- `data.text` — the full output text (includes `startWith` if specified)
- `data.generatedText` — the text generated after `startWith` (same as `data.text` if no `startWith`)
- `data.liveResponseText` — the current text including any edits the user has made

### `render(data)`

Runs after every chunk. The value you **return** from this function is what actually gets displayed — useful for transforming the AI's output before showing it (e.g. converting `*text*` to bold HTML tags):

- `data.text` — the text so far
- `data.isPartial` — whether the AI is still generating

---

## Multi-line Instructions

You can make `instruction` and/or `startWith` into a list and join the lines using `$output`:

```
catGymPrompt
  startWith
    cat: i umm... *muffled heavy breathing* i am a cat, and i'm calling to ask about your tuesday pilates classes
    kind staff member: sure! i can help you with that, can-
    cat:
    $output = [this.joinItems("\n")]
```

> **Note:** Use `\n` (newline) rather than `<br>` for multi-line AI prompts, since AI models are trained primarily on plain text. Newlines (`\n`) do render as visible line breaks in the output.

---

## Advanced JavaScript Usage

You can use this plugin inside JavaScript functions:

```javascript
async start() =>
  let result = await ai({
    instruction: "write a poem",
    onChunk: function(data) {
      console.log("chunk:", data);
    },
  });
  console.log(result.generatedText, result);
```

- `result.text` — the full output including `startWith`
- `result.generatedText` — the output text after `startWith` only
- `result` is also a `String` equivalent to `result.text`, so `foo.innerHTML = result` works directly

> **Note:** `instruction`, `startWith`, and `stopSequences` can all be functions — return the value you want to use. This is useful to prevent evaluation of square/curly blocks in the instruction text.

---

## Example Generators

| Generator | Description |
|---|---|
| Fantasy Character | Description + image using `onFinish` and `text-to-image-plugin` |
| Prompt Tester | Easily test your prompts; also demonstrates `outputTo` |
| AI Chat | Design and chat with an AI character; uses `stopSequences` and `onFinish` |
| Render Example | Displays `*actions*` like `*smiles smugly*` using `render` |
| Two Character Chat | Makes 2 random game characters chat with one another |
| Short Story | Generates a short story with pictures; uses `render` in an interesting way |
| Story Outline | Generates a story outline (plot, characters, etc.) with a cover image |
| Text-to-Speech | Streams generated text into the `text-to-speech-plugin` |
| Story Writing Helper | Shows use of `onChunk` and `stop()` |
| Multi-Choice Text Adventure | Story where each step has several actions to choose from |
| Hierarchical World Explorer | Similar to the nested-plugin |
| User Input Example | Takes user input as part of the writing instructions for the AI |

---

## Notes

- Text prompt/response data is **not stored** on the server.
- Each user can only have a few concurrent server requests — if you have lots of completions pending on one page, they'll queue up.
- The model may produce NSFW content if prompted with NSFW terms. Prompt responsibly.
- Check out more plugins at `perchance.org/plugins`.

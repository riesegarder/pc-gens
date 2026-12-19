# Text-to-Image Plugin — Best Practices

Derived from studying the official Perchance reference generators: `ai-image-generator`, `ai-photo`, and the workspace generator `imageMatrix`.

---

## Plugin Variants

There are two ways to use image generation in a Perchance generator. Choose one based on how much UI control you need.

### Raw plugin — custom HTML/CSS/JS UI

Use this when you need a fully custom interface (e.g. grids, panels, unusual layouts).

```
image
  {import:text-to-image-plugin}
```

Then call `image(prompt)` or `await image({...})` from JavaScript in `html.html`.

### Framework plugin — automatic UI

Use this when you want a standard gallery-style image generator without writing custom HTML. The framework generates the entire interface from a `settings` block.

```
generateInterfaceHTML = {import:t2i-framework-plugin-v2}
```

`html.html` contains only one line:

```html
[generateInterfaceHTML(settings)]
```

---

## Basic Usage (raw plugin)

### Simplest form — lists.txt only

```
prompt
  a detailed painting of a [character] in [place]

output
  [image(prompt)]
```

Write `[output]` in `html.html` wherever the image should appear.

### `promptData` list — recommended for any real generator

```
promptData
  prompt = a painting of [character] in [place]
  resolution = 512x768
  seed = -1
  guidanceScale = 7
  saveTitle = My Generator
  saveDescription = [prompt]
```

Then generate with: `[image(promptData)]`

The `promptData` list can be named anything. If named `mySettings`, call `[image(mySettings)]`.

---

## Displaying the Prompt

Use `[lastTextToImagePrompt]` to show the most recently used prompt. Do **not** re-evaluate `[prompt]` inline — it randomises again and will differ from what was actually used:

```
output
  [image(promptData)] <br> [lastTextToImagePrompt]
```

To display the prompt **above** the image, evaluate and store it first:

```
output
  [p = prompt.evaluateItem] <br> [image(p)]
```

For `promptData`-based generators, use the list property instead:

```
[promptData.lastUsedPrompt]
```

---

## Available Options

| Option | Default | Notes |
|---|---|---|
| `prompt` | — | Main image description |
| `negativePrompt` | — | What to avoid. Either omit or use ≥70 tokens — see Chroma tips |
| `resolution` | `512x512` | `512x512`, `512x768`, `768x512`, `768x768` |
| `seed` | `-1` | `-1` = random. Same seed + prompt → similar image |
| `guidanceScale` | `7` | How closely to follow the prompt. Range: 1–30 |
| `width` / `height` | auto | Display size in px. One auto-calculates from aspect ratio |
| `size` | auto | Shorthand for both width and height |
| `style` | — | CSS applied to the image element |
| `saveTitle` | first phrase | Filename prefix when saving to gallery |
| `saveDescription` | full prompt | Caption for saved gallery image |
| `hideGalleryButtons` | `false` | Set `true` to remove the save/share hover buttons |

### Inline options

Options can also be embedded inside the prompt string itself:

```
prompt
  [character] in [place] (resolution:::512x768) (seed:::42)
```

Inline format: `(name:::value)`. Always place them at the **end** of the prompt text.

---

## Try-Again Button

When `seed = -1`, a "try again" icon appears on hover automatically. To add your own button, add an `id` to the `promptData` list and reference it:

```
id
  myImageId

promptData
  id = myImageId
  prompt = ...
  seed = -1
```

```html
<button onclick="myImageId.reload()">try again</button>
```

---

## JS Async API (raw plugin)

For full programmatic control, call `image()` from JavaScript in `html.html`:

```js
async function generate() {
  let result = await image({ prompt: "a cute mouse", resolution: "512x768" });
  document.body.append(result.canvas);
  // or: imageEl.src = result.dataUrl;
}
```

Simplified string form (when no extra options are needed):

```js
imageEl.src = await image("a cute mouse");
```

Options as a second argument:

```js
imageEl.src = await image("a cute mouse", { resolution: "512x768", seed: 42 });
```

### Result object properties

| Property | Description |
|---|---|
| `result.canvas` | HTML5 canvas element |
| `result.dataUrl` | Data URL string of the image |
| `result.inputs.prompt` | The prompt that was actually used |
| `result.inputs.negativePrompt` | The negative prompt used |
| `result.inputs.seed` | The seed used |

---

## Framework Plugin (`t2i-framework-plugin-v2`)

### settings structure

```
settings
  pageTitle = 🌌 My Generator 🪄
  introMessage = Add a description, then click <b>generate</b>.
  numImages = [Number(input.numImages)]
  socialFeatures = button after 4 clicks  // 'button', 'enabled', 'disabled', or 'button after N clicks'
  showFeedback = false

  imageOptions        // options for text-to-image-plugin
    prompt = [input.artStyle.prompt]
    negativePrompt = [input.artStyle.negative]
    resolution = [input.shape]
    saveTitle = ([input.artStyle.getName]) [input.description]

  imageButtons
    personality = true
    privateSave = true

  userInputs          // user-facing inputs; accessible as [input.inputName]
    description
      ...
    artStyle
      ...
    shape
      ...

  galleryOptions
    gallery = true
    sort = trending     // 'top', 'recent', 'trending'
    timeRange = 1-week
    hideIfScoreIsBelow = -1
    adaptiveHeight = true
    contentFilter = pg13

  defaultCommentOptions
    width = 100%
    height = 400
```

### `userInputs` — input types and common options

```
userInputs
  description                           // name used as [input.description]
    label = 📝 Description
    tip = Describe what you want to see.
    type = paragraph                    // 'text' (single line), 'paragraph' (multi), 'select' (dropdown)
    remember = true                     // persists across page refreshes
    width = min(750px, 100%)
    height = 40vh
    takesUpFullRow = true
    enterKeyTriggersGeneration = true   // shift+enter still creates a newline
    useVariables = true                 // lets [VARIABLE] syntax from scratchpad work here
    examples = [randomDescription]      // placeholder text that rotates in the box
    random = [randomDescription]        // text added when the 'random' button is clicked
```

### `artStyle` select — defining custom styles

```
userInputs
  artStyle
    label = 🎨 Art Style
    type = select
    remember = true
    options
      meta:import                       // import the default Perchance styles
        from = {import:t2i-styles}
        tagWeights = photo:10           // boost specific style tags

      MTG Card                          // custom style name shown in the dropdown
        prompt = [input.description], magic the gathering card
        negative = [input.negative || ""], low-quality, blurry

      𝗡𝗼 𝘀𝘁𝘆𝗹𝗲
        prompt = [input.description]
        negative = [input.negative || ""]
        meta:position = 5               // fix this option at position 5 in the list
```

Reference the selected style's properties in `imageOptions`:

```
imageOptions
  prompt    = [input.artStyle.prompt]
  negative  = [input.artStyle.negative]
  saveTitle = ([input.artStyle.getName]) [input.description]
```

`[input.artStyle.getName]` returns the human-readable name of the selected option (e.g. `"MTG Card"`).

### `shape` select — resolution picker

```
userInputs
  shape
    label = 🖼️ Shape
    type = select
    remember = true
    options
      Square   = 768x768
      Portrait = 512x768
      Landscape = 768x512
```

Then use `resolution = [input.shape]` in `imageOptions`.

### Progressive disclosure — hiding inputs for new users

Use `visible()` to hide inputs until the user has interacted enough:

```
userInputs
  shape
    ...
    visible() =>
      return Number(localStorage.generateClickCount) > 0;

  numImages
    ...
    visible() =>
      return Number(localStorage.generateClickCount) > 1;
```

`localStorage.generateClickCount` is maintained automatically by the framework.

### Scratchpad input

Always include a scratchpad before other inputs. The `remember` key name is stable — renaming `scratchpad` to something else would lose users' saved text:

```
userInputs
  scratchpad
    label = 🗒️ Scratchpad
    tip = [t2i.defaultText.scratchpadTip]
    type = paragraph
    remember = true
    parseVariables = true     // enables ANIMAL = {dog|cat} syntax inside the box
    width = min(750px, 100%)
    height = 40vh
    takesUpFullRow = true
    foldToggleState = hidden
    visible() =>
      return Number(localStorage.generateClickCount) > 1;
    examples
      [t2i.defaultText.scratchpadPlaceholder]
```

---

## CSS Variables — Raw Plugin UI

All workspace image generators that use a custom UI share this CSS variable system (from `src/imageMatrix/`). Apply it with `:root` and reference throughout:

```css
:root {
  --bg:           #1e1e1e;   /* main background */
  --bg2:          #252526;   /* panel background */
  --bg3:          #2d2d30;   /* inset / cell background */
  --bg4:          #3c3c3c;   /* button / inactive surface */
  --border:       #454545;   /* border color */
  --accent:       #0e639c;   /* primary action color */
  --accent-hover: #1177bb;
  --text:         #d4d4d4;   /* main text */
  --text-dim:     #888;      /* labels, secondary text */
  --text-faint:   #555;      /* very subtle hints */
  --warn:         #cca700;
  --err:          #f44747;
  --ok:           #4ec9b0;
  --font:         'Consolas', 'Courier New', monospace;
}
```

Standard element styles for inputs, buttons, and panels follow the same theme — see `src/imageMatrix/html.html` for the full reference CSS.

---

## Chroma-1 Prompting

The `text-to-image-plugin` uses the Chroma-1 model (a FLUX.1-Schnell–based fine-tune by lodestones). Its training data was captioned by Gemini 1.5 Flash, so it responds best to Gemini-style natural language rather than the tag-soup style common with older models.

### Use Gemini to compose prompts

Because Chroma was trained on Gemini 1.5 Flash captions, using Gemini to write or enrich your prompts produces results that closely match the model's "native" language:

1. Describe your concept in plain English.
2. Paste it into Gemini and ask: *"Write a detailed image caption for this scene, covering the subject, action, setting, lighting, camera/lens, and mood."*
3. Use that output as your Chroma prompt.

This is especially effective for photorealistic output where lighting and camera details matter most.

### Prompt structure

Write full sentences. A reliable structure:

```
(photography/art type). (subject description). (action and pose). (scene and environment). (lighting). (camera/lens details). (quality sentences.) (repeat photography/art type.)
```

**Example — photorealistic portrait:**
```
A RAW DSLR photograph. A young woman with auburn hair sits at a wooden desk, reading a book. She wears a cream-coloured sweater. Soft morning light streams through a window. Shot on a Canon EOS R5 with an 85mm f/1.4 lens, shallow depth of field, crisp focus on the eyes. It's a world-class masterpiece. It has impeccable attention to detail. A RAW DSLR photograph.
```

Two things to note in this example:
- **Lighting appears mid-prompt** and is one of the highest-impact elements for photorealism. If lighting is specified precisely, you may not even need `"this is a photo"` — lighting alone can steer output toward photorealism.
- **The medium/type is repeated at the end.** Chroma responds to repetition — stating the style or medium at both the start and end of the prompt reinforces it.

Append quality/aesthetic sentences at the end to steer the model toward polished output:

- `"It's a world-class masterpiece."`
- `"It's an aesthetically pleasing image."`
- `"It has impeccable attention to detail, and an impressive composition."`

### Style guidance

- **Prefer literal descriptions** of the exact style you want over vague art-term chains. `"A portrait painted in oil on canvas with visible brushwork"` is better than `"oil painting masterpiece trending artstation."` Literal descriptions are also more forwards-compatible with future model versions.
- **Do not use `"photorealistic"`** as a keyword — it names a specific painting style in Chroma's training data and will produce painterly output. Describe photographic realism literally: `"RAW photo"`, `"DSLR photograph"`, `"shot on iPhone"`.
- **Avoid `((double-bracket))` emphasis.** Use natural language instead: `"very cute"`, `"extremely detailed"`. To emphasize a concept, repeat it using synonyms or different sentence structures.
- **Comma-separated tags bias toward cartoon/anime** output. For realistic images, separate any tags with **periods** instead. The general pattern is: natural language sentences first, period-separated tags at the end if needed.
- Chroma does not know most obscure fictional characters or named artist styles (a training-caption gap). For **well-known artists** (e.g. Alphonse Mucha), the style does carry: `"Artwork by Alphonse Mucha: ..."`. For obscure subjects, describe all visible features explicitly.
- **`guidanceScale` affects realism vs. stylization.** Lower values (3–5) produce more photorealistic output; higher values (7+) produce more stylized, artistic output. The plugin default is 7.

### Lighting — the highest-impact element

Specifying lighting conditions precisely is the single most impactful change you can make for photorealistic output. You often don't need `"this is a photo"` at all if the lighting is described correctly.

Common lighting descriptors:

- `"soft natural window light"` / `"golden hour sunlight"` / `"overcast daylight"`
- `"studio lighting with a softbox"` / `"hard rim lighting"` / `"three-point lighting"`
- `"cinematic chiaroscuro"` / `"candlelight"` / `"neon-lit"` / `"blue-tinted moonlight"`

### Camera and film descriptors

Camera, lens, and film details effectively steer output toward a specific photographic aesthetic. **Natural language descriptors tend to outperform simple camera model names alone** — a descriptive quality claim like `"shot on the best, most expensive 8K digital camera"` can be as effective as a specific camera name.

**Camera/lens formula:**
```
Shot on a [camera body] with a [focal length] [aperture] lens. [depth of field/focus description.]
```

Examples:
- `"Shot on a Canon EOS R5 with an 85mm f/1.4 lens, shallow depth of field, crisp focus on the eyes."`
- `"Captured with a Leica M6 on 35mm Cinestill 800T using an 85mm f/1.2 lens."`
- `"Shot on iPhone 11, amateur snapshot, candid."`
- `"Shot on the best, most expensive 8K digital camera."` (natural-language quality claim also works)

**Film stock and camera descriptors tested on Chroma v46:**

| Descriptor | Notes |
|---|---|
| `Kodachrome` | Warm tones, strong saturation — performed well in tests |
| `Cinestill 800T` | Cinematic warm/orange-tinted look |
| `35mm film` | Grain and vintage quality |
| `iPhone 11` | Consumer smartphone, candid style |
| `DSLR` | General professional photo appearance |
| `Shot on 8K digital camera` | Pushes toward ultra-sharp, high-end output |

### Special prompt techniques

- **Phone photo style:** Start the prompt with `"A casual snapshot of ..."` to get an amateur/phone-camera aesthetic.
- **Realistic fictional characters:** Use `"a cosplayer dressed as [character name], ..."` and then describe all visual features explicitly.
- **Photorealism boost:** Appending `"The photograph is a ."` repeatedly (up to 10×) at the end of the prompt can improve photorealism. This exploits a Gemini captioning quirk in the training data.
- **Photorealism prefix:** Adding `"A 35mm high resolution, high quality photo of "` as a prefix steers toward realism — though for anime or fictional subjects, this may override the intended style.
- **Style repetition:** Mention the medium/style at the **beginning and end** of the prompt:
  ```
  A watercolour painting. [subject and scene]. [lighting]. A soft, loose watercolour painting.
  ```
- **Prompt length:** Max **512 T5 tokens**. Check with the [Pixart tokenizer](https://sd-tokenizer.rocker.boo/).

### Negative prompts

- **Either omit negative prompts or make them substantial (≥70 tokens).** Short negative prompts degrade quality.
- **Write negatives as natural language sentences, not tags.** Tags in the negative prompt don't work at full effectiveness in Chroma. Sentence form is more reliable:
  ```
  This is a simple anime-like artwork with discontinuous bodies. This is a low resolution digital painting with a boring composition and weak lighting. The background is a simple flat color. This is a bad photo with distorted proportions and broken anatomy.
  ```
- If you prefer tag-style negatives, a solid set for photorealism:
  ```
  3d, CGI, painting, illustration, cartoon, anime, lowres, made of plastic, fake,
  bad anatomy, missing fingers, extra limbs, malformed hands, twisted hands,
  low quality, ugly, blurry, jpeg artifacts, out of focus
  ```
- Prefer rephrasing negatives as positives: `"an empty room"` works better than `"room, no furniture"`. Chroma is smart enough to understand positive phrasing.

### Aesthetic tag clusters for specific styles

While natural language is generally preferred, a small number of tag clusters work in Chroma's positive prompt for steering aesthetic style — particularly for non-photo output. These are less reliable than full natural-language sentences, but useful as supplements:

**Quality boosters:**
```
aesthetic 10, aesthetic 9, aesthetic 8
```

**Cartoon/illustration style:**
```
belgium cartoon, bright colors, smooth outline
```

**Vintage VHS style:**
```
low lighting, muted color tones, horizontal scan lines, grainy texture, vintage VHS camcorder aesthetic
```

**Oil painting style:**
```
painting, drybrush, thick paint, vivid colors, raised rough course texture, layered paint, vigorous brushstrokes
```

**Anatomy/quality negatives (more tag-reliable than style negatives):**
```
aesthetic 0, aesthetic 1, aesthetic 2, low quality, ugly, bad, plain, blurry, jpeg artifacts, low resolution,
bad anatomy, missing fingers, extra limbs, extra hands, symmetrical face, malformed hands
```

### Unlearn older model habits

| Older model habit | Chroma equivalent |
|---|---|
| `((very cute))` | `"very cute"` or `"extremely cute"` |
| `masterpiece, best quality, 8k` | `"It's a world-class masterpiece."` (sentence form) |
| `photorealistic, hyperrealistic` | `"RAW photo"`, `"DSLR photograph"` |
| Long comma-tag lists | Natural language sentences + period-separated tags at end |
| Short negative prompts | Either omit entirely or write a full ≥70-token negative |
| Tags in the negative prompt | Natural language sentences in the negative |
| Style mentioned only at the start | Repeat style/medium at both start and end of prompt |
| `guidanceScale = 7` for all uses | 3–5 for realism; 7+ for stylized/artistic output |

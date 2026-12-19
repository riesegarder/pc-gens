# Text to Image Plugin

> **New Model Notes**
>
> - **Expect bugs and issues for the next few days.** This new image model is still training. It's currently worse than the previous one at some things. It'll steadily improve in quality and gain new knowledge over the next few months.
> - It's an open source model (based on FLUX.1-schnell) that you'll hear about soon if you haven't already. r/StableDiffusion is currently the best place to stay up to date on new open source models (including non-StableDiffusion-based models).
> - **Prompting tips:** Use a variety of aesthetic sentences like *"It's a world-class masterpiece."*, *"It's an aesthetically pleasing image."*, *"It has impeccable attention to detail, and an impressive composition."* etc. This model prefers **literal descriptions** of exactly the style you want, rather than vibe-based soups of random/conflicting art terms. The latter may work to some extent, but it'll be less "forwards-compatible" with future model iterations — i.e. it'll make your style "unstable".
> - You'll probably need to **reduce reliance on bracket emphasis** like `((cute))`. Instead try `"very cute"` or `"extremely cute"`. You can repeat things a few different ways (same concept, different synonyms/sentence structure) as a form of emphasis.
> - You may need to **reduce reliance on negative prompts** — they don't work as well. This model is smart enough to give you an empty room for *"A room without any elephants."* so consider re-wording negative prompts into positive ones instead.
> - It may help to find images you like and ask ChatGPT/Gemini/Claude to identify the art terminology you should use to capture that style.
> - **It's slower than the previous model.** Improvements are being worked on.
> - **For generator authors:** A new `768x768` resolution option is now available. Note that t2i-styles has not been properly updated yet — those styles may not be very good for now, but an update is coming.
> - Send feedback and report bugs using the feedback box on the generator page.

---

This plugin allows you to input some text and get an image out. It doesn't run on your actual device because it requires too much computational power (and would require a ~3GB download), so it runs on server GPUs. For that reason, this plugin is **funded with ads** — an ad will appear on your generator for non-logged-in users if you import this plugin (at the bottom of the screen). The ad disappears if you remove the plugin.

---

## Getting Started

Import the plugin by adding this line to your Lists editor:

```
image = {import:text-to-image-plugin}
```

### Basic Example

```
character
  a {mech|demon|cyberpunk} {warrior|minion|samurai}

place
  soviet russia
  a small village
  a mountainous region
  an underwater cavern

season
  winter
  summer

prompt
  detailed painting of [character] in [place], [season]

output
  [image(prompt)]
```

Then write `[output]` in the HTML editor wherever you want the image to appear.

You can hover over the image (or long-press on mobile) to see the prompt that was used.

---

## Displaying the Prompt

Use the special `lastTextToImagePrompt` variable to display the most recently used prompt:

```
output
  [image(prompt)] <br> [lastTextToImagePrompt]
```

`[lastTextToImagePrompt]` always reflects the prompt used for the **most recent** image. If you write `[image(prompt)] … [prompt]` instead, the hover-prompt and the displayed text could differ because `[prompt]` re-randomises on each evaluation.

### Displaying the Prompt Before the Image

To place the prompt text above the image, evaluate and store it first:

```
output
  [p = prompt.evaluateItem] <br> [image(p)]
```

---

## Prompt Options

Options can be set in two ways.

### Method 1: `promptData` list

```
promptData
  prompt = painting of [character] in [place], [season]
  seed = 123
  size = 400
  style = border:4px solid blue; margin-top:20px;
```

Then generate with: `[image(promptData)]`

Use `[promptData.lastUsedPrompt]` to get the prompt that was actually used (instead of `[lastTextToImagePrompt]`).

### Method 2: Inline options in the prompt text

```
prompt
  [character] in [place] (size:::400) (seed:::123)

output
  [image(prompt)]
```

Options should always be at the **end** of the prompt text and follow the `(name:::value)` format.

---

## Available Options

### `seed`

Any integer like `3834329`. A seed of `-1` (default) means "choose a random seed". Using the same seed and prompt should generate a very similar image.

> **Note:** When ML models are upgraded, the image a seed+prompt combination produces may change.

When `seed = -1` (default), a "try again" icon appears on hover. To add your own button:

```html
<button onclick="yourImageId.reload()">try again</button>
```

Add `id=yourImageId` to your `promptData` list to enable this.

### `resolution`

Valid values: `512x512`, `512x768`, `768x512`, `768x768`

```
promptData
  prompt = ...
  resolution = 512x768
```

### `size` / `width` / `height`

Control the display size of the image. If only `width` or `height` is set, the other is auto-calculated based on aspect ratio.

```
promptData
  prompt = ...
  resolution = 512x768
  width = 400
```

### `negativePrompt`

Tell the AI what you **don't** want in the image:

```
promptData
  prompt = ...
  negativePrompt = blur, blurry image, motion blur
```

### `guidanceScale`

Controls how closely the output image matches the prompt. Higher values = closer match, but less realism. Default: `7`, min: `1`, max: `30`.

### `style`

CSS styles applied to the image element:

```
promptData
  prompt = ...
  style = border:4px solid blue; margin-top:20px;
```

### `saveTitle` / `saveDescription`

Set the title and description used when saving an image to the gallery:

```
promptData
  prompt = ...
  saveTitle = My Cool Image
  saveDescription = A painting of a cyberpunk warrior
```

If omitted, the title defaults to the text before the first `.`, `,`, `?`, or `!` in the prompt, and the description is the full prompt.

### `hideGalleryButtons`

Set to `true` to hide the save/gallery buttons that appear on hover:

```
promptData
  prompt = ...
  hideGalleryButtons = true
```

---

## Gallery

### Displaying an Inline Gallery

To display a gallery on your page (rather than requiring users to click a button), use a `galleryOptions` list:

```
galleryOptions
  gallery = true
  sort = top                  // or 'recent' or 'trending'
  timeRange = 1-week          // 1-day, 3-day, 1-week, 1-month, 1-year, all-time
  hideIfScoreIsBelow = -2
  adaptiveHeight = true
  style = ...
  defaultGalleryNames = characters,memes,chat
```

Then in the HTML editor:

```
[image(galleryOptions)]
```

### Gallery Moderation

You can ban users and prompt phrases from the gallery:

```
galleryOptions
  gallery = true
  bannedUsers
    263efb15c47c2d2f398e91bf169f50d4a0ca69251638c9d0eb5823c0e4fba538
  bannedPromptPhrases
    pg13:blood
    /twin.?towers?/
    pg13:/\b(gore|blood)\b/i
  bannedNegativePromptPhrases
    pg13:wearing clothes
```

- Click the settings button at the top of the gallery and type `admin` to toggle admin mode.
- In admin mode, banned images show with a red border instead of being hidden.
- Double-click any image to get the creator's user ID.

### Custom Gallery Buttons

Add a custom button to each gallery image:

```
galleryOptions
  gallery = true
  customButton
    emoji = ⭐
    onClick(data) =>
      // data.imageId, data.imageUrl, data.userId, data.isNsfw,
      // data.prompt, data.negativePrompt, data.guidanceScale,
      // data.seed, data.galleryName
      console.log(data);
```

You can define up to two custom buttons: `customButton` and `customButton2`.

---

## Advanced JavaScript Usage

```javascript
async start() =>
  let result = await image({prompt:"a cute mouse"});
  document.body.append(result.canvas);
  imageEl.src = result.dataUrl;
  console.log("prompt used:", result.inputs.prompt);
  console.log("all inputs used:", result.inputs);
```

### Simplified form

```javascript
async start() =>
  imageEl.src = await image("a cute mouse");
```

### With options as a second argument

```javascript
imageEl.src = await image("a cute mouse", {resolution: "512x768", removeBackground: true});
```

The result object returned by the plugin is a `String` with extra properties:

| Property | Description |
|---|---|
| `result.canvas` | HTML5 canvas element |
| `result.dataUrl` | Data URL of the image |
| `result.inputs.prompt` | The prompt that was used |
| `result.inputs.negativePrompt` | The negative prompt used |
| `result.inputs.seed` | The seed used |

### Via the iframe

```javascript
iframe.textToImagePluginOutput.canvas
iframe.textToImagePluginOutput.dataUrl
iframe.textToImagePluginOutput.inputs.prompt
iframe.textToImagePluginOutput.inputs.seed
```

---

## Notes

- Images are **not stored** on the server unless the user explicitly saves them to the gallery.
- Each user can only have a few concurrent server requests — if you have many images on one page, they'll queue up.
- The model can produce NSFW results if prompted with NSFW terms. Add `NSFW` and `nudity` to `negativePrompt` to reduce this risk, and consider adding `"fully clothed"` to your prompt where appropriate.
- The quality of the output can change dramatically based on prompt wording.
- The `promptData` list can be named anything — e.g. if called `promptSettings`, use `[image(promptSettings)]`.
- Check out more plugins at `perchance.org/plugins`.

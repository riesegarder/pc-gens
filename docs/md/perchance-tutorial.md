# Perchance Tutorial

Perchance is all about lists. You simply create lists of different things and then reference the lists from one another. For example, we could create a list of animals, and a list of sentences, and then use the animals list within the sentences list like so:

```
animal
	pig
	cow
	zebra

sentence
	That [animal] is very sneaky.
	I befriended a wild [animal] yesterday.
```

Pretty easy, right? In each sentence, `[animal]` gets replaced by a random item from the animal list. As you can see, list items are indented from the list name. You must use **one tab or two spaces** to indent your list items.

Note that the visual aspect of a Perchance generator is completely customisable, and there are many templates which you can use to make a nice-looking generator, fast.

We could easily add another list called `adjective` and use `[adjective]` within our sentences to make them more random and complex:

```
adjective
  sneaky
  happy
  furry

sentence
  That [animal] is very [adjective].
  I befriended a very [adjective] [animal] yesterday.
```

We could also create another list called `paragraph` like so:

```
paragraph
	[sentence] [sentence] [sentence]
```

Here we've made a list called `paragraph` that has a single item made of 3 sentences separated by spaces. Perchance has a nice shortcut for single-item lists:

```
paragraph = [sentence] [sentence] [sentence]
```

There are also some important differences between these two different ways of creating a "single-item list", which you'll learn about further along in this tutorial.

---

## Probability

So you can see that Perchance is all about lists of items, and random selections of those items. But what if we want certain items in a list to be more likely than others? Let's imagine we're building a "random meal generator":

```
description
	It's a [adjective] dish with [type] [main].
	The [adjective] [main] is paired with a [size] serving of [condiment]-covered [side].
	A [main] with a bit of [condiment] and some [adjective] [side] on the side.

adjective
	vegan
	Indonesian
	Italian
	delicious

main
	risotto
	pie
	stir-fry
	curry

side
	bowl of rice
	salad
	fries
	fried mushrooms
	pumpkin soup

type
	a [size] serving of
	well-cooked
	unusually fresh
	roasted

size
	small
	large
	tiny

condiment
	pepper
	salt
	chilli flakes
	oregano
```

### Changing Item Likelihood

The `^` character (above the number 6 on your keyboard) allows you to change the likelihood that an item will be selected. `^2` makes it twice as likely, `^100` makes it 100 times more likely compared to the others. All items have a default odds of 1.

```
condiment
	pepper ^2
	salt
	chilli flakes
	oregano
```

You can also make an item **less** likely:

```
condiment
	pepper ^2
	salt
	chilli flakes ^0.1
	oregano
```

This makes "chilli flakes" quite unlikely — pepper is 20 times more likely than chilli flakes, and salt is 10 times more likely. The number after `^` is the item's "odds" or "weight" during the random selection process. You can use fractions like `^1/10` instead of `^0.1` if that's easier for you.

---

## Shorthand Lists

Sometimes you'll just want to randomly choose between a few items, and creating a whole list just for that isn't desirable. In this case we can use **curly bracket** shorthand notation:

```
sentence
	That's a {very|extremely} {tiny|small} [animal]!
	I {think|believe} that you are a {liar|thief}.
	I'd be so {rich|poor} if not for that person.
```

Inside the curly brackets, you separate items with a vertical bar (`|`) character. When the Perchance engine "evaluates" the text it replaces the "curly block" with a randomly selected item from within that block. It's essentially a way to embed "mini lists" within an item.

Just as we can change the likelihood of normal list items, so we can change the likelihood of shorthand "curly" list items. Given the curly block `{big|large|massive}`, we can make "large" 3 times as likely by writing: `{big|large^3|massive}`.

You can also put square blocks inside a curly block:

```
The country is known to contain many species of {[animal]|[plant]}
```

> **Note:** Spaces matter in curly blocks, so `{hi|hello}` is different to `{ hi | hello }`. In square blocks, spaces are ignored — `[animal]` is the same as `[ animal ]`.

### Special Curly Blocks

- **`{a}`** — Automatically chooses the correct article ("a" or "an") based on what follows it.
  ```
  I'm {a} [animal].
  ```
- **`{s}`** — Intelligently pluralises the preceding word.
  ```
  I have {1|2|3} banana{s}.
  ```
- **`{1-3}`** — Chooses a random number in the given range. Works for letters too: `{a-z}`, `{A-Z}`.

---

## Properties

A square bracket block like `[animal]` chooses a random item from the "animal" list, but square blocks have more tricks up their sleeves. Consider the following:

```
animal
	pig
	zebra
	cow

sentence
	There are so many [animal] here.
	I've befriended this [animal].
	[animal] are very agile.
```

`[sentence]` would evaluate to something like "There are so many cow here." — which isn't correct. We can fix this with `[animal.pluralForm]`:

```
sentence
	There are so many [animal.pluralForm] here.
	I've befriended this [animal].
	[animal.pluralForm] are very agile.
```

You can chain multiple properties together using a period (`.`):

```
[animal.pluralForm.titleCase]
```

### Available Properties

| Property | Description |
|---|---|
| `singularForm` | Converts to singular form |
| `pluralForm` | Converts to plural form |
| `pastTense` | Converts to past tense |
| `presentTense` | Converts to present tense |
| `futureTense` | Converts to future tense |
| `upperCase` | Converts to uppercase |
| `lowerCase` | Converts to lowercase |
| `sentenceCase` | Capitalises the first letter |
| `titleCase` | Capitalises each word |

> **Note:** The `singularForm`, `pluralForm`, `pastTense`, `presentTense` and `futureTense` properties may not work properly for all words (especially rare ones). In cases where 100% accuracy is required, it's best to create separate lists for the variations.

---

## The Editor

The Perchance generator editor includes 4 panels:

| Lists | Preview |
|---|---|
| **Tester** | **HTML** |

### Panel Descriptions

- **Lists** — You'll spend the majority of your time here writing lists. You can add comments using `//`:
  ```
  // this is a comment
  ```
  Use `Tab` to indent multiple selected lines, and `Shift+Tab` to un-indent.

- **Tester** — A helpful panel that allows you to test out your lists and general Perchance expressions. Type something like `[animal]` to see an evaluated result.

- **HTML** — Where you write the webpage for your generator. Pre-built templates are available, so you don't need to learn HTML to get started. An AI helper in the editor can also create or adjust the HTML for you.

- **Preview** — Where you see and test your generator for real. It live-updates as you type. A "fullscreen" button in the bottom-left takes you to your generator's actual webpage so you can copy and share the link.

### Saving and Accounts

- Save with `Ctrl+S` (`Cmd+S` on Mac) or via the "save" button.
- When logged in, use the "settings" button to change your generator's URL, and the "account" button to manage your generators and credentials.
- The **community** button leads to `lemmy.world/c/perchance` — the official community forum.

---

## Storing Text

This section covers a fundamental feature of the Perchance engine. Consider this example:

```
flower
	rose
	lily
	tulip

sentence
  Oh you've got me a [flower]! Thank you, I love [flower.pluralForm].
```

The problem here is that a **different** flower would likely be selected each time, producing something like "Oh, you've got me a lily! Thank you, I love roses!" To use the same flower choice twice, use the `=` (assignment) syntax:

```
sentence
  Oh you've got me a [f = flower.selectOne]! Thank you, I love [f.pluralForm].
```

What we're doing here is selecting one item from `[flower]` and storing it in `f` — a variable. The equals sign inside square brackets allows you to "store things" under a unique identifier. The identifier can use any letters and numbers, but cannot start with a number.

> **Important:** If your list contains items with curly blocks like `{red|pink} rose`, you should write `[f = flower.evaluateItem]` instead of `[f = flower.selectOne]`, since `evaluateItem` evaluates the curly blocks before storing the result in `f`.

Here's another example:

```
name
  Addison
  Alex
  Alexis

lastName
	Smith
	Johnson
	Williams

sentence
  Her name was [n = name.selectOne]. [n.titleCase] [lastName.titleCase], if I recall correctly.
```

### Aliases vs. Stored Values

Writing `[f=flower]` makes `f` a **reference** (alias) to the entire `flower` list, so `[f]` would return a new random flower each time. To store a single selected item, always use `[f = flower.selectOne]`.

You can also reassign a variable mid-sentence:

```
sentence
  I think her name was [n = name.selectOne.titleCase]? [n] [l = lastName.titleCase]? Wait, no, it was [n = name.selectOne]. Yeah, that's right, [n] [l].
```

> **Caution:** Square brackets should not be used inside square brackets.
> - Correct: `[n = name.selectOne]`
> - Incorrect: `[n = [name].selectOne]`

---

## Repeating Things

The `selectMany` property lets you select multiple items from a list:

```
character = {{a-z}|{A-Z}|{0-9}}
tenCharacters = [character.selectMany(10)]
```

`selectMany` requires parentheses with a number specifying how many items to select. The above produces something like `"j63iJY90qm"`.

You can also select a **random number** of items:

```
[character.selectMany(3,10)]
```

This selects between 3 and 10 characters (inclusive).

### Joining Selected Items

Use `joinItems` to join selected items with a separator:

```
sentence
  My favourite fruits are: [fruit.selectMany(5).joinItems(", ")] and [fruit].
```

Text-based inputs to `joinItems` must be wrapped in quotation marks.

You can also use a variable as the count:

```
num = {3-6}
sentence
  My favourite fruits are: [fruit.selectMany(num).joinItems(", ")] and [fruit].
```

> **Pro tip:** `[fruit.joinItems(", ")]` joins **all** items in a list in the order they're defined — handy for "multi-line items".

> **Reminder:** List names should only contain letters, numbers, and underscores. They must not start with a number. List names are case-sensitive.

### Selecting Without Duplicates

`selectUnique` works just like `selectMany`, except it never selects the same item twice:

```
sentence
  My favourite fruits are [fruit.selectUnique(3).joinItems(", ")].
```

---

## Unique Selections

`[animal.selectUnique(5)]` selects 5 unique items from the `animal` list. `[animal.selectUnique(3,20)]` selects a random number of unique animals between 3 and 20.

### Consumable Lists

For more control over unique selections spread throughout text, use a **consumable list**. When you randomly select an item from a consumable list, that item disappears and cannot be chosen again.

```
[cl = animal.consumableList]
```

This creates `cl` as a consumable copy of the `animal` list. Whenever `[cl]` is evaluated, it outputs an animal and removes it from the list.

**Example:**

```
topic
  trans rights
	animal rights
	science
	mathematics

sentence
  She mostly writes about [t = topic.consumableList] and [t].
```

This produces something like "She mostly writes about science and **animal rights**." — two different topics guaranteed.

**More complex example:**

```
sentence
  She mostly writes about [t = topic.consumableList] and [a = t.selectOne]. Her last post was about [a].
```

Output: "She mostly writes about mathematics and animal rights. Her last post was about animal rights."

> **Note:** `[t = topic.consumableList]` also outputs and consumes the first item immediately. To create the list without outputting the first item yet, write: `[t = topic.consumableList, ""]`.

---

## Commas In Square Blocks

Commas have a special meaning within square blocks — they allow you to execute multiple actions at once:

```
[a=animal.selectOne, b=a.pastTense, c=a.futureTense]
```

Only the **last** item gets displayed; the rest are executed silently behind the scenes.

To execute actions and output **nothing**, make the last item an empty pair of quotes:

```
[a=animal.selectOne, ""]
```

You can also output specific text:

```
[a=animal.selectOne, "blah blah blah"]
```

Which is equivalent to:

```
[a=animal.selectOne, ""]blah blah blah
```

---

## Bolding, Underlining, Etc.

Perchance uses HTML tags for text formatting:

| Effect | Syntax |
|---|---|
| **Bold** | `<b>text</b>` |
| *Italic* | `<i>text</i>` |
| Underline | `<u>text</u>` |
| ~~Strikethrough~~ | `<s>text</s>` |
| Line break | `<br>` |

**Example:**

```
Kindness and <b>compassion</b> are underrated.
```

```
My first paragraph.<br><br>My second paragraph.
```

### Long Single-Item Lists

If a list has one very long item, you can split it across multiple lines using `$output`:

```
listWithOneLongItem
  $output = [this.joinItems(" ")]
  This is a really long line.
  This is the second sentence of the really long line.
  And this is the third sentence.
  And this is the fourth sentence.
  And this is the fifth sentence.
```

Adding that `$output = ...` item causes the list to output all items joined together instead of a random one. To display each sentence on its own line, use `joinItems("<br>")` instead.

---

## Hierarchical Lists

Perchance allows you to create "lists of lists" by indenting your items:

```
animal
	mammal
		kangaroo
		pig
		human
	reptile
		lizard
		crocodile
		turtle
	insect
		spider
		beetle
		ant
```

- `[animal]` returns "mammal", "reptile" or "insect" with equal likelihood.
- `[animal.mammal]` returns "kangaroo", "pig" or "human".
- `[animal.selectOne]` selects a random **sub-list** and evaluates it — so it returns a random animal (e.g. "kangaroo"), not just a type name.

These two are equivalent:

```
[animal.selectOne]
{[animal.mammal]|[animal.reptile]|[animal.insect]}
```

You can nest to an arbitrary depth:

```
[planet.country.town.house.room]
```

### Hierarchical Lists with Properties

```
race
	dwarf
		height = {7-15}0cm
		name = Dwarf
		type
			Mountain Dwarf
			Aleithian Dwarf
	elf
		height = {12-20}0cm
		name = Elf
		type
			High Elf
			Night Elf

output
  Yes, a [r = race.selectOne, r.name] of that description passed through here several months ago. {A} [r.type] if I recall correctly. About [r.height] tall.
```

To get a random dwarf height specifically: `[race.dwarf.height]`.

---

## Importing and Exporting

Each generator on Perchance has a unique name visible in its URL: `perchance.org/name`. You can import other generators using their name.

```
sentence = The {import:noun} is sitting on my {import:noun}.
```

To use properties on an imported generator:

```
noun = {import:noun}
sentence = The [noun.pluralForm] are sitting on my [noun].
```

You can also build lists from multiple imports:

```
livingThing
	{import:animal}
	{import:plant}
	{import:bacteria}
```

### Importing Specific Sub-lists

If a generator called `animal-lists` has separate `mammal`, `reptile` and `insect` lists:

```
animalLists = {import:animal-lists}
sentence
  That's definitely not {a} [animalLists.mammal]. It's {a} [animalLists.reptile].
  {A} [animalLists.insect] is much smaller than a {a} [animalLists.mammal].
```

### The `$output` List

To control what importers receive when they import your generator, add a `$output` list:

```
$output
	[mammal]
	[reptile]
	[insect]
```

Or as a single-item shorthand:

```
$output = [description]
```

Without a `$output` property, importers get the name of one of your top-level lists (e.g. "adjective", "thing", or "description") rather than a generated value.

---

## The "or" Operator

The `||` operator means "or" and is used to provide a fallback value:

```
output
  {A} [a = animal.selectOne] is covered in [a.body || "fur"].

animal
  bird
    body = feathers
  lizard
    body = scales
  dog
  cat
  moose
```

If `a.body` doesn't exist (e.g. for `dog`, `cat`, or `moose`), then `"fur"` is used as a backup. Quotation marks are required when referring to literal text rather than a list or variable name.

You can use a variable as a fallback:

```
defaultBody = fur
output
  {A} [a = animal.selectOne] is covered in [a.body || defaultBody].
```

You can also chain multiple fallbacks:

```
[a || b || c || ...]
```

The first one that exists will be output.

---

## The Equals Sign

There is an important difference between these two ways of writing a "single-item list":

```
veg1 = {celery|spinach}

veg2
  {celery|spinach}
```

- **`veg2`** is a proper list with one item: `{celery|spinach}`. When you write `[v = veg2.selectOne]`, `v` stores the unevaluated item `{celery|spinach}`, so `[v]` will be random each time.
- **`veg1`** is a direct reference to `{celery|spinach}`. When you write `[v = veg1.selectOne]`, selectOne evaluates directly and `v` stores either "celery" or "spinach" — always the same value for the rest of the evaluation.

**Demonstration:**

```
veg1 = {celery|spinach}
veg2
  {celery|spinach}

output1
  [v = veg1.selectOne] [v] [v] [v]
  // Result: "celery celery celery celery" (or all "spinach")

output2
  [v = veg2.selectOne] [v] [v] [v]
  // Result: "celery spinach spinach celery" (random each time)
```

If you have a list like `veg2` but you want to store a resolved value in `v`, write:

```
[v = veg2.selectOne.selectOne]
```

---

## The `evaluateItem` Command

Consider this code:

```
output
  [f = fruit.selectOne]?! [f] is way too many!

fruit
  {10-20} apples
  {30-70} pears
```

This produces something like "13 apples?! 16 apples is way too many!" — because `fruit.selectOne` stores the unevaluated item like `{10-20} apples`, which re-evaluates each time. Use `evaluateItem` to evaluate and lock in the value:

```
output
  [f = fruit.selectOne.evaluateItem]?! [f] is way too many!
```

Now the result will be something like "50 pears?! 50 pears is way too many!"

---

## A Taste of Dynamic Odds

You can change the probability of items in a list based on previously selected variables. Odds enclosed in square brackets are **dynamic** — re-computed every time an item is selected.

```
score = {1-4}

output
  Your score is [s = score.selectOne] which is [adjective]!

adjective
  not great ^[s == 1]
  good ^[s == 2]
  great ^[s > 2]
```

- `==` means "is equal to"
- `>` means "is greater than"
- `^[s == 1]` means "only allow this if `s` equals 1"

### Dynamic Odds with Sub-lists

```
output
  The dragon's scales were [c = color.selectOne]. More specifically, [shade.selectOne].

color
  blue
  red
  green
  yellow

shade
  blue ^[c == "blue"]
    cyan
    navy blue
    teal
    turquoise
  red ^[c == "red"]
    maroon
    cherry
```

The color chosen first restricts which shade sub-list is selected. Note that **text values** inside square brackets must be wrapped in quotes (`"blue"`), while **numeric values** do not need quotes.

---

## Tips and Notes

- **Naming lists:** Use only letters, numbers, and underscores. Don't start with a number. List names are case-sensitive.
- **Comments:** Use `//` to add comments in the Lists panel — anything after `//` on that line is ignored by the engine.
- **Saving:** `Ctrl+S` (`Cmd+S` on Mac).
- **Undo mistakes:** Use `Ctrl+Z`, or click the **revisions** button to restore a previous version.
- **Privacy:** By default, generators are publicly listed on `perchance.org/generators`. You can make a generator private via the settings button.
- **Sharing:** Others can view your code via the "edit" button, but saving their edits creates a new copy — your original is unaffected.
- **Embedding:** You can embed your generator in a webpage using an iframe:
  ```html
  <iframe src="https://null.perchance.org/my-generator-name"></iframe>
  ```
- **JavaScript:** Everything inside square brackets is actually JavaScript (with added Perchance magic). Plugins are also coded in JavaScript.
- **Plugins:** There are many plugins to extend Perchance's functionality, including a markdown plugin, a layout-maker plugin, and a download-button plugin.
- **Offline use:** You can download your generator via the settings menu to use it offline.

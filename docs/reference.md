# DialKit reference

[Quick start](https://github.com/joshpuckett/dialkit#quick-start) · [Timeline guide](https://github.com/joshpuckett/dialkit/blob/main/docs/timeline.md)

Import APIs and types from the entry for your adapter: `dialkit`, `dialkit/solid`, `dialkit/svelte`, `dialkit/vue`, or `dialkit/vanilla`.

## Controls

A `DialConfig` maps keys to control definitions. Keys become labels, with camelCase converted to words. Nested objects become folders; their values retain the same paths.

### Sliders

```ts
import type { DialConfig } from "dialkit";

const config = {
  radius: [24, 0, 64],       // [default, min, max]
  spacing: [16, 0, 64, 2],   // [default, min, max, step]
  angle: [0, 0, 90, 1, "°"], // [default, min, max, step, unit]
  scale: 1.2,               // Infer the range and step
} satisfies DialConfig;
```

When a tuple omits its step, DialKit uses `0.01` for ranges up to 1, `0.1` up to 10, `1` up to 100, and `10` above 100. Bare numbers use these ranges:

| Starting value | Minimum | Maximum | Step |
| --- | --- | --- | --- |
| 0–1 | 0 | 1 | 0.01 |
| Greater than 1, up to 10 | 0 | Value × 3 | 0.1 |
| Greater than 10, up to 100 | 0 | Value × 3 | 1 |
| Greater than 100 | 0 | Value × 3 | 10 |
| Negative | Value × 3 | −Value × 3 | 1 |

A unit shows after the value in a dimmer tone. Word units such as `s` or `px` get a small gap; signs such as `°`, `×`, or `%` sit against the number. The value stays a plain number.

Click or drag to adjust a slider. Focus it and press Enter to type a value, or hover over its number briefly and click. Values are clamped to the range.

Double-click a slider to put back its default. When the app gives the control no reset value (see `DialStore.setResetValues`), the slider goes back to the value it started on: the last one that came from the app, not from a person's edit. `DialStore.getStartValue(panelId, path)` reads that value. A `Slider` you draw yourself takes `resetTo`, a function that returns the value to put back.

### Text and selects

```ts
import type { DialConfig } from "dialkit";

const config = {
  title: "Hello",
  notes: { type: "text", default: "", placeholder: "Add a note…" },
  layout: {
    type: "select",
    options: [
      { value: "stack", label: "Stacked" },
      { value: "grid", label: "Grid" },
    ],
    default: "stack",
  },
} satisfies DialConfig;
```

Text fields grow up to five lines, then scroll. Enter inserts a line break. Use the explicit `text` form when a string should remain text, including strings that look like colors.

Select options accept strings or `{ value, label }` objects. The default is the first option's value, or `""` for an empty list. Empty selects are disabled.

An option that names an order can show it: `tiles` draws a small square grid before the label in the dropdown and in the closed row. It holds one number per tile, row by row, from 0 (first) to 1 (last). The first tile is solid and the last one faint, and the grid plays the order while the option or the closed row is hovered or focused. `tilesReversedWhen` turns every grid around while a rule about another control holds, such as `{ field: "reverse", is: true }`. A `multiple` select shows labels only.

```ts
const config = {
  order: {
    type: "select",
    options: [
      { value: "rows", label: "Row by row", tiles: [0, 0, 0, 0.5, 0.5, 0.5, 1, 1, 1] },
      { value: "columns", label: "Column by column", tiles: [0, 0.5, 1, 0, 0.5, 1, 0, 0.5, 1] },
    ],
  },
} satisfies DialConfig;
```

Set `display: "segmented"` to show a short list in one row instead of a dropdown. With `hideLabel: true`, the options fill the row and the label becomes the group's accessible name. An option's `icon` replaces its text in the row: SVG path data in a 24 × 24 box, as a string or an array of paths. The label remains its accessible name and tooltip.

```ts
const config = {
  ratio: {
    type: "select",
    options: ["1:1", "4:3", { value: "fill", label: "Fill", icon: "M4 4H20V20H4Z" }],
    display: "segmented",
    hideLabel: true,
  },
} satisfies DialConfig;
```

### Colors

```ts
import type { DialConfig } from "dialkit";

const config = {
  accent: "#a78bfa",
  highlight: "oklch(0.7 0.2 145 / 0.8)",
  background: { type: "color", default: "color(display-p3 1 0.35 0.15)" },
} satisfies DialConfig;
```

Hex, RGB, HSL, OKLCH, and Display P3 strings are detected automatically. Hex accepts 3, 4, 6, or 8 digits. Use an explicit color config for `transparent`.

The picker offers Hex, RGB, HSL, OKLCH, and Display P3 modes. Its color field follows the mode: saturation and brightness in Hex, RGB, and Display P3, saturation and lightness in HSL, chroma and lightness in OKLCH; the hue strip below it shows every hue at the handle's place. Each mode has a field per channel: type a value, drag the channel's letter (or the `%` after opacity), or use Up/Down to step it to the next step of the channel, ten steps with Shift. Hex is written in capitals. Hues wrap and OKLCH chroma has no upper bound; other channels stop at their range. A value keeps its format, so an `hsl()` value is edited in HSL. Converting to a smaller gamut reduces chroma while preserving lightness and hue. Where the browser supports the EyeDropper API, a button beside the fields picks a color from the screen. Named colors, CSS variables, relative colors, and `calc()` expressions are not parsed.

A host can let the user save colors. Every picker, including the pickers inside backgrounds, then shows them as swatches:

```ts
import { setColorHost, setSavedColors } from "dialkit";

setSavedColors([{ id: "a1", color: "#00aa77" }]);      // colors the user saved
setColorHost({
  saveColor: async color => await api.saveColor(color), // returns { id, color }
  deleteColor: async id => { await api.deleteColor(id); },
});
```

A click uses the color, opacity included, and keeps the picker's mode. Save color, above the row, calls `saveColor`, and the button on a saved swatch calls `deleteColor`; each is hidden while its hook is missing. An error either one throws shows under Save color. The host keeps the list: DialKit stores no color itself. Without a host, the picker has no swatches.

### Images

```ts
import type { DialConfig } from "dialkit";

const config = {
  cover: {
    type: "image",
    options: [
      { value: "/images/coast.jpg", label: "Coast" },
      { value: "/images/mountains.jpg", label: "Mountains" },
    ],
  },
  avatar: { type: "image" },
} satisfies DialConfig;
```

Options accept URLs or `{ value, label }` objects. `default` selects the initial URL; otherwise the first option is selected. An image control without options starts empty. Removing an image returns `""`.

Upload or drop an image up to 10 MB. DialKit reads it locally as a data URL and sends nothing to a server. Uploaded choices last for the control's lifetime. The selected value can be saved in a preset or persisted, subject to browser storage limits.

### XY pads

```ts
import type { DialConfig } from "dialkit";

const config = {
  position: { type: "pad" },
  timing: {
    type: "pad",
    x: [0.3, 0.1, 1, 0.01],
    y: [0.2, 0, 1, 0.01],
    labels: { x: "Duration", y: "Bounce" },
  },
  spread: {
    type: "pad",
    x: [1, 0.1, 3, 0.01],
    y: [1, 0.1, 3, 0.01],
    labels: { x: "Spread X", y: "Spread Y" },
    hideLabel: true,
    dragLabels: true,
  },
} satisfies DialConfig;
```

Each axis uses `[default, min, max, step?]`. Omitted axes default to `[0, -1, 1, 0.01]`; an explicit tuple without a step divides its range into 200 intervals. Values are clamped and snapped to the step. Labels do not change the returned `{ x, y }` keys.

X increases to the right; Y increases upward. Clicks near grid intersections snap to them. Hold Shift while dragging to lock an axis. Home or a double-click restores the configured defaults; Escape cancels an active drag.

`hideLabel: true` removes the label box beside the axis fields, so the two fields fill the row; the label still names the pad for assistive technology. `dragLabels: true` lets you drag an axis label left or right to change its value by one step per pixel, or ten with Shift; Escape cancels the drag. Clicking the label without dragging still opens the number for typing, and Up/Down arrows in the number step it.

`mapping: "centered"` puts each axis's default in the middle of the square: min to default fills one half, default to max the other. Use it when the default is not halfway between min and max, such as a scale from 0.1 to 3 with a default of 1.

Set `_pad` on a folder of two numbers to show them as one pad while each keeps its own path: X drives the first number and Y the second, and `values.spread.h` stays a number. `_pad: true` uses the defaults; an object takes `labels`, `mapping`, `hideLabel` and `dragLabels`. The pad's default is each number's reset value. A folder without two numbers ignores `_pad` and logs a warning.

```ts
const config = {
  spread: { _pad: { labels: { x: "H", y: "V" }, mapping: "centered" }, h: [1, 0.1, 3, 0.01], v: [1, 0.1, 3, 0.01] },
} satisfies DialConfig;
```

### Trackball

```ts
const config = {
  angle: {
    _trackball: { decimals: 1, trim: true },
    turn: [0, -180, 180, 0.01, "°"],
    tilt: [0, -90, 90, 0.01, "°"],
    roll: [0, -180, 180, 0.01, "°"],
  },
} satisfies DialConfig;
```

Set `_trackball` on a folder of two or three angles, in the order turn, tilt, roll, to show a small ball beside their fields. The names of the keys are free, and each number keeps its own path. `turn` is the camera's compass angle around the scene, `tilt` how far above it the camera is, and `roll` how far the picture turns counterclockwise. `_trackball: true` uses the defaults; an object takes `decimals` and `trim`, as `_fields` does. Set `turns: 'object'` when the angles turn a thing in front of the camera instead: `turn`, `tilt` and `roll` are then its Y, X and Z rotations, in the Euler order XYZ, and a drag to the right adds to `turn`. The folder's label has no row of its own: it names the control for screen readers. The React package draws the ball; the others show a plain folder. Any other folder ignores `_trackball` and logs a warning.

Drag the ball to turn and tilt; its surface follows the pointer. Drag the ring to roll; the part between its top and its dot is highlighted. Hold Shift to lock the ball to one direction, or to snap the ring to 15 degrees. Escape cancels the drag, and a double-click resets the ball or the ring. Arrow keys move by one degree, or ten with Shift. An angle with a full circle of range or more goes around; any other stops at its ends. The ring of an object that faces away is mirrored, so the object still rolls with the pointer.

`--dial-trackball-size`, `--dial-trackball-dot`, `--dial-trackball-line` and `--dial-trackball-back` set the size of the square, the dots and the lines, and how strong the lines behind the ball show.

### Anchors

```ts
import type { DialConfig } from "dialkit";

const config = {
  Alignment: {
    position: { type: "anchor", default: { x: "left", y: "top" } },
  },
} satisfies DialConfig;
```

An anchor is one row with its name and nine dots, a 3 × 3 grid of positions. One click sets both axes, and a drag moves the pick from dot to dot. Its value is `{ x, y }`, where `x` is `"left"`, `"center"`, or `"right"` and `y` is `"top"`, `"center"`, or `"bottom"`. Omitted default axes are `"center"`.

Arrow keys move the selection one cell at a time; Home and End select the top-left and bottom-right cells. Invalid or missing axes fall back to the default.

With `default: null`, the anchor starts with no cell picked: its value is `null`, the grid highlights no cell, and a click on any cell, the middle one included, picks it. The first arrow key picks the middle cell. Writing `null` clears the pick again, and a reset to a `null` default does too. The resolved type is `AnchorValue | null` for such an anchor and `AnchorValue` otherwise.

### Field rows

```ts
import type { DialConfig } from "dialkit";

const config = {
  scale: {
    _fields: true,
    uniform: false,
    x: [1.25, 0.1, 3, 0.01],
    y: [1.25, 0.1, 3, 0.01],
    z: [1.25, 0.1, 3, 0.01],
  },
} satisfies DialConfig;
```

`_fields: true` shows a folder's numbers side by side, labelled by their keys. The values stay ordinary sliders: `values.scale.x` is a number, and presets and `setValues` work as they do in any folder. Shortcuts assigned to a field's path still adjust it, but the row shows no shortcut hint. A row has no header to fold, so `_collapsed` has no effect on it. A row holds two to four numbers and at most one boolean; any other folder ignores `_fields` and logs a warning.

`_fields: { decimals: 0 }` shows each field with at most that many decimals, for values such as world positions where a whole number is precise enough to read. Only the display rounds: the value keeps its precision, and a click on the number opens it with every decimal its step has.

`_fields: { trim: true }` shows each value without trailing zeros: `1` instead of `1.00`, `1.5` instead of `1.50`, and never `-0`. With `decimals` as well, `decimals` still caps the count. It is off by default.

Drag a field's label to scrub one step per pixel, or ten with Shift. A value is a button: click it, or press Enter or Space on it, to type a value, step it with Up and Down, then press Enter to commit or Escape to cancel. Leaving the field also commits. Values are clamped and snapped to their step.

Once any value in the row, the lock included, differs from its default, a reset appears beside the label. It puts the row's values back to their defaults and hides again; if it had focus, focus moves to the first field.

The boolean is the row's lock. While it is on, editing one field scales every field by the same ratio, so `[1, 2, 0.5]` becomes `[1.5, 3, 0.75]` when X moves to 1.5. When the edited field starts at 0, the others move by the same amount instead. The change stops where the first field reaches its min or max, and dragging back moves it again right away. Values set from code or shortcuts are written as given.

### Rows

```ts
const config = {
  type: {
    _row: true,
    _inlineLabels: { weight: "" },
    weight: { type: "select", options: ["Regular", "Bold"] },
    size: [40, 1, 1000, 1],
  },
} satisfies DialConfig;
```

`_row: true` shows a folder's first two controls side by side, with no folder header. Each value keeps its own path: `values.type.size` is a number. The theme variable `--dial-row-label-style` picks where the labels sit: `2` (the default) inside the controls, as a full row has them, and `1` as a title above each control. With labels inside, `_inlineLabels` maps a child key to a shorter name, or to `""` to show only the value; the title above keeps the full name. A segmented select fills its half of the row. `--dial-row-column-gap` sets the space between the two halves.

### Layer lists

```ts
import { parseLayerAction } from "dialkit";

const config = {
  layers: {
    type: "layers",
    default: { items: [{ id: "title", label: "Title" }], selected: "title" },
    addLabel: "+ Text",
    empty: "No text yet.",
  },
} satisfies DialConfig;

useDialKit("Text", config, {
  onAction: (action) => {
    const row = parseLayerAction("layers", action);
    if (row?.kind === "add") addLayer();
    if (row?.kind === "duplicate") duplicateLayer(row.id!);
    if (row?.kind === "delete") deleteLayer(row.id!);
  },
});
```

A layer list shows a wide add button, then one row per layer, top first. Its value is `{ items, selected }`: each item has an `id`, a `label`, and optionally `hidden` and `offCanvas` (a reason the layer is not on the canvas, shown as the row's hint and with a dimmer eye). The app owns the layers and writes the whole value. The list writes back the three things a user changes in place: the selection, a row's eye, and the order (drag a row, or Alt+Up and Alt+Down). Add, duplicate and delete create or remove layers, so they arrive as actions: `parseLayerAction(path, action)` reads them, and `layerAction(path, kind, id?)` builds one. `addDisabled: true` turns the add button off, and `--dial-layer-row-height` sets the row height. `normalizeLayersValue` makes any value valid: rows without an id or label drop, a repeated id keeps its first row, and a selection that names no row becomes `null`.


### Backgrounds

```ts
import { backgroundGradientCss, type DialConfig } from "dialkit";

const config = {
  backdrop: {
    type: "background",
    default: {
      mode: "gradient",
      gradient: { shape: "radial", stops: [{ at: 0, color: "#2b1055" }, { at: 100, color: "#7597de" }] },
    },
  },
} satisfies DialConfig;

// In your component:
const { backdrop } = values;
const background = backdrop.mode === "gradient" ? backgroundGradientCss(backdrop.gradient) : backdrop.color;
```

A background returns `{ mode, color, gradient, media, mediaDisplay }`. `mode` is `"solid"`, `"gradient"`, or `"media"`, and the other fields keep their values while another mode is on. Colors are any CSS color the color control accepts. Omitted or invalid default fields fall back to black, a black-to-white linear gradient, and no media.

A gradient has a `shape` (`"linear"`, `"radial"`, `"angular"`, or `"diamond"`), `stops` of `{ at, color }` with `at` from 0 to 100, and `handles`: a linear gradient runs from `start` to `end`; the other shapes are centred on `start`, with `end` setting the main radius and `width` the radius across it, as fractions of the box. Flip reverses the stops; Rotate turns the gradient a quarter turn clockwise. Each stop row shows the stop's position, its color, and its opacity; the opacity field sets the color's own alpha, the same value as the picker's Opacity track, and writes it in the color's format. Click the strip to add a stop there and drag it, drag a stop off the strip to remove it, and drag a row's grip (or press Alt with Up or Down) to reorder the colors while the positions stay. `backgroundGradientCss` writes the gradient as a CSS image, exact for a square box, and for angular only while `width` is as far from the centre as `end`, since CSS sweeps a circle; on other boxes, linear and angular angles drift. CSS has no diamond gradient either, so `paintGradient(canvas, gradient)` draws every shape exactly at any size.

Save gradient adds the current gradient to the panel's saved gradients, shown under every background in the panel; click one to use it. They stay in memory, and persist with the panel when it opts into `persist`. `DialStore.saveGradient`, `DialStore.deleteGradient`, and `DialStore.getSavedGradients` take the panel ID.

Media is `{ src, kind }`, where `kind` is `"image"` or `"video"`. Without an `upload` function, a picked or dropped file up to 10 MB is read locally as a data URL. With one, DialKit hands it the file and keeps the URL it returns:

```ts
backdrop: { type: "background", upload: async file => (await uploadToCdn(file)).url },
```

Click the preview to choose how the media fills its box; the preview, a 16:9 box, shows the media cropped to its ratio, with the sizing, zoom, and position. `mediaDisplay` holds `fit` (`"fill"`, `"fit"`, `"stretch"`, or `"tile"`), `ratio` (`"16:9"`, `"4:3"`, `"1:1"`, `"4:5"`, `"3:4"`, `"9:16"`, or `"source"`), `zoom` from 1 to 3, `tileSize` (one tile's height as a share of the box, 0.05 to 1), and `position`, the part kept in view when the media is cropped, as `{ x, y }` with `x` `"left"`, `"center"`, or `"right"` and `y` `"top"`, `"center"`, or `"bottom"`.

`backgroundMediaCss(media, mediaDisplay)` returns the CSS properties the preview uses, keyed by their CSS names (`"background-size"`, `"object-fit"`), for an element that fills a box with `overflow: hidden`: an image becomes the element's background, and a video takes them on the `<video>` itself. Tile repeats an image; a video fills its box instead. The ratio is the box's shape, so set the box's `aspect-ratio` to it, or to the media's own for `"source"`:

```ts
const { media, mediaDisplay } = backdrop;
const css = media ? backgroundMediaCss(media, mediaDisplay) : {};
// "16:9" becomes "16 / 9"; for "source", use the media's own width / height.
const aspectRatio = mediaDisplay.ratio === "source" ? mediaRatio : mediaDisplay.ratio.replace(":", " / ");
```

Solid and Vue style objects take these names as they are; elsewhere, set or join them:

```ts
// Solid: <div style={css} />   Vue: <div :style="css" />
// Svelte: <div style={cssText}></div>
const cssText = Object.entries(css).map(([name, value]) => `${name}: ${value}`).join("; ");
// Vanilla
for (const [name, value] of Object.entries(css)) element.style.setProperty(name, value);
// React style objects take camelCase names
const style = Object.fromEntries(Object.entries(css).map(([name, value]) => [name.replace(/-./g, s => s[1].toUpperCase()), value]));
```

`setValues` takes partial backgrounds: `{ backdrop: { mode: "solid" } }` changes only the mode.

### Transitions

```ts
import type { DialConfig } from "dialkit";

const config = {
  spring: { type: "spring", visualDuration: 0.3, bounce: 0.2 },
  physics: { type: "spring", stiffness: 200, damping: 25, mass: 1 },
  easing: { type: "easing", duration: 0.3, ease: [0.25, 0.1, 0.25, 1] },
} satisfies DialConfig;
```

All three definitions open the same transition editor:

| Mode | Parameters |
| --- | --- |
| Easing | Duration, **Intensity**, and four Bézier coordinates; handles can be dragged or edited by keyboard |
| Time | `visualDuration` and `bounce` |
| Physics | `stiffness`, `damping`, and `mass` |

The mode tabs sit above the curve. In Easing mode, the four fields (X1, Y1, X2, Y2) edit the handles directly: drag a field to scrub it, click it to type a value, or use the Up and Down arrows. Typing all four values into one field, such as `0.25, 0.1, 0.25, 1`, sets the whole curve. **Intensity** scales how far both handles reach from their endpoints: 50% is the curve as you left it, 0% is linear, and 100% doubles the reach. It stops where a handle would leave the editable range (X from 0 to 1, Y from -1 to 2), so the curve keeps its shape. Any other edit to the curve becomes the new 50%.

Switching modes restores the previous edits for that mode while the editor remains mounted. The returned type is `TransitionConfig`, a union of `SpringConfig` and `EasingConfig`, because users can switch between them.

The **Presets** folder's header shows the name of the preset in use, or **Custom**. It has two tabs. **Defaults** lists named curves in Easing mode and named springs in Time and Physics; picking a curve keeps the duration. Each built-in preset has a `description`: a short description of how it moves. **Custom** lists the transitions saved with **Save current curve** or **Save current spring**, per mode. Saved transitions are shared by every transition control and stay in memory; when a panel [persists](#persistence) its presets, they are also kept in that panel's storage under `dialkit:transition-presets`. The list scrolls past `--dial-preset-list-height` (156px, four rows) and fades at an edge while more presets sit beyond it. Read or change them from code:

```ts
DialStore.getTransitionPresets();                 // [{ id, name, mode, value }]
DialStore.getDefaultTransitionPresets("easing");  // [{ name, description, value }]
DialStore.saveTransitionPreset(value, "easing");  // saved as "Custom 1", "Custom 2", …
DialStore.deleteTransitionPreset(id);
DialStore.subscribeTransitions(listener);
```

Hovering, focusing, or tapping the **···** in a transition's header slides out **Copy** and **Paste**. Copy takes its value and mode; Paste stays disabled until something is copied, then applies both in any transition control. `DialStore.copyTransition(value, mode)`, `getCopiedTransition()`, and `clearCopiedTransition()` drive the same clipboard from code.

The built-in curves are 12 named ones (Glide, Sweep, Settle, Flip, Natural, Coast, Elastic, Slow, Vive, Anticipate, Snappy Out, Swift Out), then Linear and the classic families: Ease, Sine, Quad, Cubic, Quart, Quint, Expo, Circ, and Back, each In, Out, and In Out. The springs are React Spring's configs, Crisp (its `default`), Gentle, Wobbly, Stiff, Slow, and Molasses, then Buoyant, Elegant, Bob, Fling, Swift, Float, Drift, Snap, and Stern.

### Actions and folders

```tsx
const values = useDialKit("Card", {
  replay: { type: "action", label: "Replay animation" },
  shadow: {
    _collapsed: true,
    blur: [12, 0, 40],
    reset: { type: "action" },
  },
}, {
  onAction(path) {
    if (path === "replay") replayAnimation();
    if (path === "shadow.reset") resetShadow();
  },
});
```

Actions call `onAction` with their full dot path. They are not writable values. Action buttons stack vertically, including inside `ButtonGroup`.

Folders can nest. `_collapsed: true` starts a folder closed; it is UI metadata and is omitted from resolved values. Use `defaultCollapsed` in panel options to close the entire panel.

```tsx
const values = useDialKit("Card", {
  shadow: { _reset: true, blur: [12, 0, 40], spread: [0, 0, 20] },
}, { id: "card" });
```

`_reset: true` shows a reset button beside the folder title while any value inside, nested folders included, differs from its default. It restores only that folder and saves to the active version like any other edit. Clicking it springs the folder's sliders back; sliders inside spring and easing editors move at once. From code, `DialStore.resetFolder("card", "shadow")` resets without the spring, and `DialStore.isFolderChanged("card", "shadow")` reports whether the button shows.

Spring and easing controls draw a folder of their own, and its header gets the same button without `_reset`: it shows once the curve or its mode differs from the default, and restores both. A background's folder gets it too, and restores the default background. The store methods take the control's path, as in `DialStore.resetFolder("card", "enter")` for an `enter` spring.

`_hints` maps the keys of a folder's controls, nested folders included, to a short sentence. Hold H over a control, or with it focused, to show its hint; the rest of the panel dims. Like `_collapsed`, it is omitted from resolved values.

### Conditional controls

```tsx
import { withVisibility } from "dialkit";

const values = useDialKit("Card", {
  outline: true,
  outlineWidth: withVisibility([2, 0, 8], { field: "outline", is: true }),
  shadow: withVisibility({ blur: [12, 0, 40] }, { field: "outline", not: true }),
});
```

`withVisibility(control, rule)` wraps any control or folder. It shows while the control at `field` has (`is`) or lacks (`not`) one of the given values; both take a value or a list. `field` is a full dot path, such as `"shadow.enabled"`. Hidden controls keep their values, appear in resolved values, and ignore keyboard shortcuts. A folder whose controls are all hidden is hidden too. A rule that watches a missing control logs a warning once when the panel registers or its config changes.

`DialStore.getControl(panelId, path)` returns a control's metadata, including one hidden by its visibility rule.

## Controllers

Use `useDialKitController` in React and Vue, or `createDialKitController` in Solid, Svelte, and vanilla. Vanilla's `createDialKit` is an alias for its controller factory.

| Member | Behavior |
| --- | --- |
| `values` | Resolved values: object in React/Svelte, accessor in Solid, computed ref in Vue, snapshot getter in vanilla |
| `getValues()` | Read the latest resolved snapshot |
| `setValue(path, value)` | Update one control using a dot path |
| `setValues(values)` | Apply a nested partial object in one update |
| `resetValues()` | Restore current config defaults and clear the active preset |
| `setOpen(open)` | Open or close this panel; opening also reveals its containing root |
| `getOpen()` | Read open state; `undefined` means the root default has not been initialized |

Programmatic edits are host writes: they change the panel and notify its subscribers, but are not saved into the active preset (or the base values when V1 is selected), are not persisted, and do not reach `subscribeUserChanges`. Pass `{ source: "user" }` as the last argument of `setValue`, `setValues` or `resetValues` for an edit a person made through your own control; it is then saved like an edit in the panel. `setValues` does not trigger actions.

### Write source

Every write to the store has a source. DialKit's own controls (sliders, toggles, pads, reset buttons, keyboard shortcuts, timeline drags and the clip popover) write with `{ source: "user" }`. Any other write, including `DialStore.updateValue(panelId, path, value)` with no options, is a host write. Only a user write is saved into the active preset or the base values and persisted.

```ts
DialStore.updateValue(panelId, "radius", 12);                      // host: the app's own state
DialStore.updateValue(panelId, "radius", 12, { source: "user" });  // a person's edit

const stop = DialStore.subscribeUserChanges(panelId, ({ changes, activePresetId }) => {
  // Only user writes, after the panel's subscribers. `activePresetId` is the
  // preset the edit was made on (null for the base values).
});
DialStore.subscribeUserChanges("*", listener); // every panel
```

`resetFolder`, `resetPaths` and `resetValues` take the same option. Update an XY pad as a pair: `setValue("position", { x: 0.5, y: -0.25 })`.

### Vanilla lifecycle

Vanilla controllers additionally expose:

| Member | Behavior |
| --- | --- |
| `id` | The registered panel ID |
| `subscribe(callback, immediate?)` | Receive snapshots; calls immediately by default and returns an unsubscribe function |
| `updateConfig(config)` | Reconcile new definitions while retaining compatible edits |
| `destroy()` | Release this registration and its subscriptions; safe to call twice |

Snapshots are plain objects. Read them again after updates or use a subscription. Destroying a root removes the UI; destroy its controllers separately to release their registrations.

## Persistence

Pass a stable `id` to reconnect to a panel across mounts. Multiple registrations with the same ID share values. Keep their configs consistent.

`persist: true` saves values, presets, and the active preset to `localStorage` under `dialkit:${id}`. Use the object form to customize storage:

```tsx
const values = useDialKit("Card", { radius: [24, 0, 64] }, {
  id: "card",
  persist: {
    key: "my-app:card",
    storage: "sessionStorage",
    presets: false,
  },
});
```

`storage` defaults to `"localStorage"`; `presets` defaults to `true`. With `presets: false`, only values are persisted. Saved transition presets are shared by every panel, so they are kept under `dialkit:transition-presets` in the storage of each panel that persists presets. Each of those storages keeps its own copy, so saving or deleting a transition updates the storages of the panels persisting presets at that moment. Open state is retained in memory for stable IDs but is never written to storage.

**Save version** saves and selects a new version. Selecting **V1** restores the editable base values. Hover a thumbnail to delete it. **Copy** places the values and a configuration-update instruction on the clipboard. With `versions="menu"` on the root, the toolbar shows the classic version menu instead; it can also rename, lock, delete, and reorder saved versions. A locked version ignores edits and cannot be deleted. Timelines always use the menu, and name new versions **Sequence 2**, **Sequence 3**, and so on. Panel versions are **V1**, **V2**…; the panel option `versionPrefix` names them with another word, so `versionPrefix: "Version"` gives **Version 1** for the base version and **Version 2** for the next.

For custom preset interfaces, use `DialStore.savePreset`, `loadPreset`, `deletePreset`, `renamePreset`, `reorderPresets`, `setPresetLocked`, `getPresets`, `getActivePresetId`, and `clearActivePreset`. `renamePreset(id, null, name)` renames V1.

### Version thumbnails

By default, panels show versions as captured thumbnails with a **Save version** button and a toggle for the all-versions grid. With `persist`, thumbnails are stored under `${key}:thumbnails` in the same storage; otherwise they last for the session. Elements with `data-dialkit-ignore` are left out of captures. Reduced motion skips the capture flight and the grid zoom.

To place the gallery yourself, render `VersionGallery` with a `panelId`, or `mountVersionGallery(host, { panelId })` in vanilla.

## Panel state

`defaultOpen` on the root supplies the initial state. A panel's `defaultCollapsed` overrides it when specified. Use `setOpen` for later changes.

For code that only has a panel ID:

```ts
import { DialStore } from "dialkit";

DialStore.setPanelOpen("card", true);
DialStore.togglePanelOpen("card");
DialStore.getPanelOpen("card");
```

`DialStore.getDefaultValues("card")` returns the panel's config defaults, keyed by path like its values.

With the panel option `onClose`, the X in an open panel's header calls it instead of closing the panel to a small button, so the host can remove the panel, as a selection panel does when it clears the selection. `toolbar: false` drops the versions and copy buttons from the panel's header. Both apply to a panel drawn on its own, not to a section of a shared shell. React only for now.

### Panel groups

By default, one panel shows on its own and two or more share one "DialKit" shell, each as a section. The panel option `group` gives panels a shell of their own: panels with the same `group` are sections of a shell titled by the group, apart from the "DialKit" shell. Shells stack in one column in the order their first panel registered (`--dial-panel-stack-gap` sets the space between them). In a group, `groupHeader: true` puts that panel's toolbar (versions and copy) in the group shell's header instead of a section of its own. A group of one panel that is not its `groupHeader` shows that panel on its own, so its title shows once; it still stays apart from the "DialKit" shell.

`beside` names a group, or the one panel without a group, that a panel opens next to: out of the column, toward the middle of the screen, level with the root's top edge (`--dial-panel-beside-gap` sets the space). On a narrow screen it goes under the column. A panel whose `beside` names nothing that is shown, or that sits in an inline root, shows as a shell of its own; a panel with `beside` never joins the "DialKit" shell, and a panel in a group stays in its group.

`DialRoot`'s `include` draws only some panels, so several roots can share one store: `include={{ ungrouped: true }}` draws the panels without a group, `include={{ groups: ["Scene"] }}` the panels in the listed groups, and both together draw both. React only for now.

`DialRoot`'s `toolbarActions` adds the host's own buttons at the end of each panel's toolbar, after DialKit's. It is called with `{ panelId, place }` on every draw of a toolbar, where `place` is `"panel"` (the panel's own header), `"group-header"` (a group shell's header, for its `groupHeader` panel), `"group-section"` (a section in a group shell) or `"shell-section"` (a section in the "DialKit" shell); return nothing to leave that toolbar as it is. A panel with `toolbar: false` has no toolbar, so it gets no buttons. React only for now.

```tsx
<DialRoot toolbarActions={({ panelId, place }) => place === 'shell-section' ? null : <SaveButton panelId={panelId} />} />
```

`Folder` also accepts controlled `open` and `onOpenChange` (`@open-change` in Vue), or an initial `defaultOpen`. Inline roots fill their container, ignore `position`, and disable collapse-to-icon interaction.

## Keyboard

| Control | Keys |
| --- | --- |
| Panel or folder | Enter or Space toggles the focused header |
| Slider | Arrows adjust one step; Shift + Arrow or Page Up/Down adjusts ten; Home/End goes to the bounds |
| Numeric editor | Enter opens it from a slider; Enter commits, Escape cancels, Tab commits and advances |
| XY pad | Arrows adjust axes; Shift + Arrow adjusts ten steps; Home resets; Escape cancels a drag |
| Anchor | Arrows move the selection one cell in any direction; Home/End selects the top-left/bottom-right cell |
| Field row | Up/Down adjusts one step; Shift + Up/Down or Page Up/Down adjusts ten; Enter commits, Escape cancels |
| Select or preset menu | Enter, Space, or Up/Down opens; arrows, Home/End, and typing navigate; Enter/Space selects; Escape closes |
| Segmented control | Arrows select a segment; Home/End selects the first/last |
| Transition copy and paste | Focusing **···** shows Copy and Paste; Enter or Space toggles them; they sit before it, so Shift + Tab reaches them and Tab moves on; Escape closes |
| Background strip | Arrows move the focused stop one step, Shift by ten; Home/End move it to 0 or 100; Delete removes it |
| Background stop row | Up/Down steps the position or opacity, Shift by ten; Alt + Up/Down on the grip moves the color |
| Background media options | Arrows move the position selection; Escape closes |
| Color picker | Tab moves between controls; arrows adjust the focused control; Up/Down steps a channel field, Shift by ten; Escape closes |
| Image picker | Arrows move through images; Enter/Space selects; Escape closes |
| Bézier handles | Arrows move by 0.01; Shift + Arrow by 0.1; Escape cancels a drag |
| Bézier fields | Up/Down adjust by 0.01, Shift by 0.1; Enter commits; Escape cancels |
| Hints | Hold H over a control, or with a control focused, to show its hint |

Menus return focus to their trigger on selection or Escape. Tab and Shift + Tab resume the owning panel's tab order.

### Assigned shortcuts

Shortcut keys use control paths, including nested paths such as `"shadow.blur"`:

```ts
const shortcuts = {
  radius: { key: "r", mode: "fine" },
  "shadow.blur": { key: "b", modifier: "alt", interaction: "drag" },
  visible: { key: "v" },
};
```

| Option | Values | Default |
| --- | --- | --- |
| `key` | A trigger key; optional for `scroll-only` | — |
| `modifier` | `"alt"`, `"shift"`, `"meta"` | None |
| `interaction` | `"scroll"`, `"drag"`, `"move"`, `"scroll-only"` | `"scroll"` |
| `mode` | `"fine"`, `"normal"`, `"coarse"` | `"normal"` |

For sliders, hold the key and scroll, drag horizontally, or move the pointer according to `interaction`. `scroll-only` needs no key. Arrow keys also adjust a slider while its assigned key is held. Toggles flip on the assigned key press.

`normal` uses the slider's step. `fine` uses 1% of its range; `coarse` uses 10%. Shortcut badges show the assigned key and interaction. Shortcuts are disabled while an input, button, or keyboard-operated control has focus.

## Custom layouts

Adapters export individual controls, including `Slider`, `Toggle`, `TextControl`, `SelectControl`, `ColorControl`, `ImageControl`, `DialPad`, `AnchorControl`, `BackgroundControl`, `TransitionControl`, `Folder`, and `ButtonGroup`. `BackgroundControl` also takes the `panelId` whose saved gradients it shows, and has no visible title of its own; panels place it in a folder named by its label. `ControlRenderer` renders a control metadata tree; pass `openFolder` and `onOpenFolderChange` (`@open-folder-change` in Vue) to control its top-level folders as an accordion. Keep custom controls inside an element with `class="dialkit-root"` and set `data-theme` to `"system"`, `"light"`, or `"dark"`. Without a `DialRoot` or `DialTimeline` mounted, text fields also show the focus ring when clicked, a clicked folder header keeps the focus, and a slider's number input keeps a fixed width. Hints work here with no extra setup: `ControlRenderer` passes `_hints` to its controls, and each control takes a `hint` prop. Hold H over one to read it while the rest of its root dims.

`Section` draws rows from one or several panels inside one folder. `Section` and `ControlRenderer` take two more options, React only for now:

- `dice` shows a dice in each folder's header while the pointer or the focus is in the folder. A click gives the folder's sliders, toggles, colors, pads, anchors and single selects random values, in one write. Pass a function, `(title, roll) => void`, to run the roll yourself, for example as one step of your undo. Set `_dice: false` on a folder to keep its controls out of every dice.
- `locks` shows a lock beside each control's label. A locked control keeps its value through every edit made in the panel, a reset and the dice. Each number of a `_trackball` folder has a lock of its own. Host writes and a version switch still change a locked value. `DialStore.setLocked(panelId, paths, locked)` and `DialStore.isLocked(panelId, path)` do the same from code.

A host can show a hint without the key, for example once the pointer has rested on an element for a moment: `HintStore.show(text, element)` shows `text` above `element`, which must sit inside a `.dialkit-root`, and `HintStore.hide(element)` hides it. The host picks the delay. Holding the key over another control replaces the hint, and the hint also hides when the pointer leaves the window.
In vanilla, each control takes a host element and props:

```js
import { mountSlider } from "dialkit/vanilla";
import "dialkit/vanilla/styles.css";

const host = document.querySelector(".dialkit-root");
const props = { label: "Radius", value: 24, min: 0, max: 64, step: 1, onChange };
const slider = mountSlider(host, props);

function onChange(value) {
  props.value = value;
  slider.update(props);
}

// When removing the control: slider.destroy();
```

The matching component name (`Slider` here) aliases the mount function in vanilla. For global assigned shortcuts in a custom vanilla layout without a root, mount `mountShortcutListener()` and destroy it with the layout.

Vue also exports `vDialKit` for mounting a root with a directive, such as `<aside v-dial-kit="'inline'" />`.

## Types

Types are exported from the same entry as the adapter. TypeScript infers values from inline configs; use `satisfies` to preserve types for a separate config:

```ts
import type { DialConfig, ResolvedValues } from "dialkit";

const config = {
  radius: [24, 0, 64],
  position: { type: "pad" },
} satisfies DialConfig;

type Values = ResolvedValues<typeof config>;
```

The public types include control configs, `TransitionConfig`, `DialKitController`, `DialKitValueUpdates`, `ControlMeta`, `PanelConfig`, `Preset`, `VisibleWhen`, `VisibleWhenValue`, and `ControlWithVisibility`. Timeline config and value types are exported alongside them.

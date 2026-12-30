"use client";
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  AnchorControl: () => AnchorControl,
  BASE_VERSION: () => BASE_VERSION,
  BackgroundControl: () => BackgroundControl,
  ButtonGroup: () => ButtonGroup,
  ColorControl: () => ColorControl,
  ControlRenderer: () => ControlRenderer,
  DialPad: () => DialPad,
  DialRoot: () => DialRoot,
  DialStore: () => DialStore,
  DialTimeline: () => DialTimeline,
  EasingVisualization: () => EasingVisualization,
  Folder: () => Folder,
  GRADIENT_SHAPES: () => GRADIENT_SHAPES,
  HintStore: () => HintStore,
  HintTip: () => HintTip,
  HintTooltip: () => HintTooltip,
  ImageControl: () => ImageControl,
  LayerListControl: () => LayerListControl,
  PictureListControl: () => PictureListControl,
  PresetManager: () => PresetManager,
  Section: () => Section,
  SelectControl: () => SelectControl,
  ShortcutsMenu: () => ShortcutsMenu,
  Slider: () => Slider,
  SpringControl: () => SpringControl,
  SpringVisualization: () => SpringVisualization,
  TextControl: () => TextControl,
  TimelineStore: () => TimelineStore,
  Toggle: () => Toggle,
  Trackball: () => Trackball,
  TransitionControl: () => TransitionControl,
  TransitionCopyMenu: () => TransitionCopyMenu,
  VersionActions: () => VersionActions,
  VersionGallery: () => VersionGallery,
  VersionPictures: () => VersionPictures,
  backgroundGradientCss: () => backgroundGradientCss,
  backgroundMediaCss: () => backgroundMediaCss,
  defaultBackgroundValue: () => defaultBackgroundValue,
  defaultGradientHandles: () => defaultGradientHandles,
  dragGradientCentre: () => dragGradientCentre,
  dragGradientEnd: () => dragGradientEnd,
  dragGradientWidth: () => dragGradientWidth,
  findPictureFamily: () => findPictureFamily,
  forgetPictureFamily: () => forgetPictureFamily,
  formatClock: () => formatClock,
  formatGizmoAngle: () => formatGizmoAngle,
  formatLabel: () => formatLabel,
  getActivePictureFamily: () => getActivePictureFamily,
  getBackgroundHost: () => getBackgroundHost,
  getColorHost: () => getColorHost,
  getPictureHost: () => getPictureHost,
  getSavedColors: () => getSavedColors,
  getSavedGradients: () => getSavedGradients,
  getShownPictureFamily: () => getShownPictureFamily,
  gizmoAngle: () => gizmoAngle,
  gizmoPoints: () => gizmoPoints,
  gradientFrame: () => gradientFrame,
  gradientParamAt: () => gradientParamAt,
  hasBackgroundHost: () => hasBackgroundHost,
  layerAction: () => layerAction,
  legacyGradientHandles: () => legacyGradientHandles,
  mountGradientGizmo: () => mountGradientGizmo,
  normalizeBackgroundValue: () => normalizeBackgroundValue,
  normalizeLayersValue: () => normalizeLayersValue,
  normalizePictureFamilies: () => normalizePictureFamilies,
  normalizePicturesValue: () => normalizePicturesValue,
  observeScrollEdges: () => observeScrollEdges,
  openVersionPicturesGrid: () => openVersionPicturesGrid,
  paintBackgroundPreview: () => paintBackgroundPreview,
  paintGradient: () => paintGradient,
  parseLayerAction: () => parseLayerAction,
  parsePictureAction: () => parsePictureAction,
  pictureAction: () => pictureAction,
  rotateGradientHandles: () => rotateGradientHandles,
  setActivePictureFamily: () => setActivePictureFamily,
  setBackgroundHost: () => setBackgroundHost,
  setColorHost: () => setColorHost,
  setPictureHost: () => setPictureHost,
  setSavedColors: () => setSavedColors,
  setSavedGradients: () => setSavedGradients,
  showPictureFamily: () => showPictureFamily,
  stopPlacement: () => stopPlacement,
  stopPositionAt: () => stopPositionAt,
  subscribeActivePictureFamily: () => subscribeActivePictureFamily,
  subscribeBackgroundHost: () => subscribeBackgroundHost,
  subscribeColorHost: () => subscribeColorHost,
  subscribePictureFamily: () => subscribePictureFamily,
  subscribePictureHost: () => subscribePictureHost,
  switchGradientShape: () => switchGradientShape,
  useDialKit: () => useDialKit,
  useDialKitController: () => useDialKitController,
  useDialTimeline: () => useDialTimeline,
  versionOfPicture: () => versionOfPicture,
  versionPictureId: () => versionPictureId,
  wheelZoomFactor: () => wheelZoomFactor,
  withVisibility: () => withVisibility
});
module.exports = __toCommonJS(index_exports);

// src/hooks/useDialKit.ts
var import_react2 = require("react");

// src/numeric.ts
function decimalsForStep(step, min = 0, max = 0) {
  return Math.min(100, Math.max(...[step, min, max].map((value) => {
    const [coefficient, exponent = "0"] = String(value).toLowerCase().split("e");
    return Math.max(0, (coefficient.split(".")[1]?.length ?? 0) - Number(exponent));
  })));
}
function roundValue(value, step, min, max) {
  const lower = min ?? -Infinity;
  const upper = max ?? Infinity;
  const clamped = Math.max(lower, Math.min(upper, value));
  if (clamped === lower || clamped === upper || !Number.isFinite(step) || step <= 0) return clamped;
  const origin = min ?? 0;
  const snapped = origin + Math.round((clamped - origin) / step) * step;
  return Math.max(lower, Math.min(upper, Number(snapped.toPrecision(14))));
}
function isWordUnit(unit) {
  return /^\p{L}/u.test(unit);
}

// src/color.ts
var clamp = (n, min = 0, max = 1) => Math.max(min, Math.min(max, n));
var wrapHue = (h) => (h % 360 + 360) % 360;
var multiply = (m, v) => m.map((row) => row.reduce((n, x, i) => n + x * v[i], 0));
var linearize = (v) => Math.abs(v) <= 0.04045 ? v / 12.92 : Math.sign(v) * ((Math.abs(v) + 0.055) / 1.055) ** 2.4;
var encode = (v) => Math.abs(v) <= 31308e-7 ? 12.92 * v : Math.sign(v) * (1.055 * Math.abs(v) ** (1 / 2.4) - 0.055);
var RGB_XYZ = [[0.4123907993, 0.3575843394, 0.1804807884], [0.2126390059, 0.7151686788, 0.0721923154], [0.0193308187, 0.1191947798, 0.9505321522]];
var P3_XYZ = [[0.4865709486, 0.2656676932, 0.1982172852], [0.2289745641, 0.6917385218, 0.0792869141], [0, 0.0451133819, 1.0439443689]];
var XYZ_RGB = [[3.2409699419, -1.5373831776, -0.4986107603], [-0.9692436363, 1.8759675015, 0.0415550574], [0.0556300797, -0.2039769589, 1.0569715142]];
var XYZ_P3 = [[2.4934969119, -0.9313836179, -0.4027107845], [-0.8294889696, 1.7626640603, 0.0236246858], [0.0358458302, -0.0761723893, 0.956884524]];
function rgbToColor(rgb, a = 1, space = "srgb") {
  const xyz = multiply(space === "p3" ? P3_XYZ : RGB_XYZ, rgb.map(linearize));
  const [l, m, s] = multiply([[0.819022438, 0.3619062601, -0.1288737815], [0.0329836539, 0.9292868616, 0.0361446664], [0.0481771894, 0.2642395318, 0.6335478285]], xyz).map(Math.cbrt);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const c = Math.hypot(A, B);
  return { l: clamp(L), c: c < 1e-7 ? 0 : c, h: c < 1e-7 ? 0 : wrapHue(Math.atan2(B, A) * 180 / Math.PI), a: clamp(a) };
}
function colorToRgb(color, space = "srgb") {
  const a = color.c * Math.cos(color.h * Math.PI / 180);
  const b = color.c * Math.sin(color.h * Math.PI / 180);
  const lms = [
    (color.l + 0.3963377774 * a + 0.2158037573 * b) ** 3,
    (color.l - 0.1055613458 * a - 0.0638541728 * b) ** 3,
    (color.l - 0.0894841775 * a - 1.291485548 * b) ** 3
  ];
  const xyz = multiply([[1.2268798734, -0.5578149966, 0.2813910502], [-0.0405757626, 1.1122868294, -0.0717110667], [-0.0763729497, -0.421493324, 1.5869240244]], lms);
  return multiply(space === "p3" ? XYZ_P3 : XYZ_RGB, xyz).map(encode);
}
function inGamut(color, space = "srgb") {
  return colorToRgb(color, space).every((n) => n >= -1e-5 && n <= 1.00001);
}
function fitGamut(color, space = "srgb") {
  if (inGamut(color, space)) return color;
  let lo = 0;
  let hi = color.c;
  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) / 2;
    if (inGamut({ ...color, c: mid }, space)) lo = mid;
    else hi = mid;
  }
  return { ...color, c: lo };
}
function maxChroma(l, h, space = "srgb") {
  if (l <= 0 || l >= 1) return 0;
  return fitGamut({ l, c: 0.5, h, a: 1 }, space).c;
}
function colorFormat(value) {
  const text = value.trim();
  return /^oklch\(/i.test(text) ? "oklch" : /^color\(display-p3\s/i.test(text) ? "p3" : /^rgba?\(/i.test(text) ? "rgb" : /^hsla?\(/i.test(text) ? "hsl" : "hex";
}
var formatGamut = (format) => format === "oklch" || format === "p3" ? "p3" : "srgb";
var round = (v, digits = 4) => Number(v.toFixed(digits));
function formatColor(color, format) {
  const alpha = color.a < 1 ? ` / ${round(color.a)}` : "";
  if (format === "oklch") return `oklch(${round(color.l)} ${round(color.c)} ${round(color.h, 2)}${alpha})`;
  if (format === "hsl") {
    const [h, s, l] = colorChannels(color, "hsl");
    return `hsl(${round(h, 2)} ${round(s, 2)}% ${round(l, 2)}%${alpha})`;
  }
  const rgb = colorToRgb(fitGamut(color, formatGamut(format)), formatGamut(format));
  if (format === "p3") return `color(display-p3 ${rgb.map((n) => round(clamp(n), 5)).join(" ")}${alpha})`;
  const bytes = rgb.map((n) => Math.round(clamp(n) * 255));
  if (format === "rgb") return `rgb(${bytes.join(" ")}${alpha})`;
  if (color.a < 1) bytes.push(Math.round(color.a * 255));
  return ("#" + bytes.map((n) => n.toString(16).padStart(2, "0")).join("")).toUpperCase();
}
var hueChannel = (digits) => ({ name: "H", label: "Hue", max: 360, step: 1, digits, wrap: true });
var rgbChannels = (max, step, digits) => ["Red", "Green", "Blue"].map((label) => ({ name: label[0], label, max, step, digits }));
var COLOR_CHANNELS = {
  rgb: rgbChannels(255, 1, 0),
  hsl: [hueChannel(0), { name: "S", label: "Saturation", max: 100, step: 1, digits: 0 }, { name: "L", label: "Lightness", max: 100, step: 1, digits: 0 }],
  oklch: [{ name: "L", label: "Lightness", max: 1, step: 0.01, digits: 3 }, { name: "C", label: "Chroma", max: Infinity, step: 5e-3, digits: 3 }, hueChannel(1)],
  p3: rgbChannels(1, 0.01, 3)
};
var clampChannel = (channel, n) => channel.wrap ? wrapHue(n) : clamp(n, 0, channel.max);
function colorChannels(color, format) {
  if (format === "oklch") return [color.l, color.c, color.h];
  const rgb = colorToRgb(fitGamut(color, formatGamut(format)), formatGamut(format)).map((n) => clamp(n));
  if (format === "p3") return rgb;
  if (format === "rgb") return rgb.map((n) => n * 255);
  const max = Math.max(...rgb), d = max - Math.min(...rgb), l = max - d / 2;
  if (d < 1e-6) return [color.h ? grayHslHue(color.h) : 0, 0, l * 100];
  return [rgbHue(rgb, max, d), Math.min(100, d / (1 - Math.abs(2 * l - 1)) * 100), l * 100];
}
function colorToHsv(color, space = "srgb") {
  const rgb = colorToRgb(fitGamut(color, space), space).map((n) => clamp(n));
  const max = Math.max(...rgb), d = max - Math.min(...rgb);
  if (d < 1e-6) return [color.h ? grayHslHue(color.h) : 0, 0, max];
  return [rgbHue(rgb, max, d), d / max, max];
}
function hsvToColor(h, s, v, a = 1, space = "srgb") {
  const f = (n) => {
    const k = (n + h / 60) % 6;
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  const color = rgbToColor([f(5), f(3), f(1)], a, space);
  return color.c ? color : { ...color, h: grayHue(h) };
}
function rgbHue([r, g, b], max, d) {
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return wrapHue(h * 60);
}
function channelsToColor(values, format, a = 1) {
  const [x, y, z] = values.map((n, i) => clampChannel(COLOR_CHANNELS[format][i], n));
  if (format === "oklch") return { l: x, c: y, h: z, a: clamp(a) };
  if (format === "hsl") return hslToColor(x, y / 100, z / 100, a);
  return format === "rgb" ? rgbToColor([x / 255, y / 255, z / 255], a) : rgbToColor([x, y, z], a, "p3");
}
function hslToRgb(h, s, l) {
  const a = s * Math.min(l, 1 - l);
  const f = (n) => {
    const k = (n + h / 30) % 12;
    return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [f(0), f(8), f(4)];
}
var grayHue = (h) => rgbToColor(hslToRgb(h, 0.5, 0.5)).h;
function grayHslHue(h) {
  const offset = grayHue(0), target = wrapHue(h - offset);
  let lo = 0, hi = 360;
  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) / 2;
    if (wrapHue(grayHue(mid) - offset) < target) lo = mid;
    else hi = mid;
  }
  return lo;
}
function hslToColor(h, s, l, a) {
  const color = rgbToColor(hslToRgb(h, s, l), a);
  return color.c ? color : { ...color, h: grayHue(h) };
}
var NUMBER = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?(%|deg|grad|rad|turn)?$/i;
function number(value, percentScale = 1, hue = false) {
  const match = value.match(NUMBER);
  if (!match) return null;
  const n = parseFloat(value);
  if (!Number.isFinite(n)) return null;
  const unit = match[1]?.toLowerCase();
  if (hue) return unit === "rad" ? n * 180 / Math.PI : unit === "turn" ? n * 360 : unit === "grad" ? n * 0.9 : !unit || unit === "deg" ? n : null;
  return unit === "%" ? n * percentScale / 100 : !unit ? n : null;
}
function parseColor(value) {
  const text = value.trim().toLowerCase();
  if (text === "transparent") return { l: 0, c: 0, h: 0, a: 0 };
  if (/^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/.test(text)) {
    let hex = text.slice(1);
    if (hex.length <= 4) hex = [...hex].map((c) => c + c).join("");
    const bytes = hex.match(/../g).map((c) => parseInt(c, 16) / 255);
    return rgbToColor(bytes.slice(0, 3), bytes[3] ?? 1);
  }
  const match = text.match(/^(oklch|rgb|rgba|hsl|hsla|color)\(([^()]*)\)$/);
  if (!match) return null;
  const kind = match[1];
  let body = match[2].trim();
  const p3 = kind === "color";
  if (p3) {
    if (!body.startsWith("display-p3 ")) return null;
    body = body.slice(11).trim();
  }
  const legacy = body.includes(",");
  if (legacy && (p3 || kind === "oklch" || body.includes("/"))) return null;
  const parts = legacy ? body.split(",").map((x) => x.trim()) : body.split(/\s*\/\s*/);
  if (!legacy && parts.length > 2) return null;
  const channels = legacy ? parts.slice(0, 3) : parts[0].split(/\s+/);
  if (channels.length !== 3 || legacy && parts.length !== 3 && parts.length !== 4) return null;
  if (legacy && kind.startsWith("rgb") && channels.some((c) => c.endsWith("%")) && !channels.every((c) => c.endsWith("%"))) return null;
  const alphaText = legacy ? parts[3] : parts[1];
  const alpha = alphaText === void 0 ? 1 : number(alphaText);
  if (alpha === null) return null;
  if (kind === "oklch") {
    const l = number(channels[0]);
    const c = number(channels[1], 0.4);
    const h = number(channels[2], 1, true);
    return l === null || c === null || h === null ? null : { l: clamp(l), c: Math.max(0, c), h: wrapHue(h), a: clamp(alpha) };
  }
  if (kind.startsWith("hsl")) {
    const h = number(channels[0], 1, true);
    const s = number(channels[1]);
    const l = number(channels[2]);
    if (h === null || s === null || l === null || !channels[1].endsWith("%") || !channels[2].endsWith("%")) return null;
    return hslToColor(wrapHue(h), clamp(s), clamp(l), alpha);
  }
  const values = channels.map((c) => number(c, p3 ? 1 : 255));
  if (values.some((n) => n === null)) return null;
  return rgbToColor(values.map((n) => p3 ? n : clamp(n / 255)), alpha, p3 ? "p3" : "srgb");
}
function shownColorValue(value) {
  return /^#[\da-f]+$/i.test(value.trim()) ? value.trim().toUpperCase() : value;
}

// src/dial-pad.ts
function padFraction(value, axis, mapping = "linear") {
  const { min, max, default: middle } = axis;
  if (mapping === "centered" && middle > min && middle < max) {
    return value <= middle ? 0.5 * (value - min) / (middle - min) : 0.5 + 0.5 * (value - middle) / (max - middle);
  }
  return (value - min) / (max - min);
}
function padValueAt(fraction, axis, mapping = "linear") {
  const { min, max, default: middle } = axis;
  if (mapping === "centered" && middle > min && middle < max) {
    return fraction <= 0.5 ? min + fraction * 2 * (middle - min) : middle + (fraction - 0.5) * 2 * (max - middle);
  }
  return min + fraction * (max - min);
}
var PAD_GRID_DIVISIONS = 6;
function padGridIntersection(x, y, width, height) {
  if (width <= 0 || height <= 0) return void 0;
  const column = Math.round(x / width * PAD_GRID_DIVISIONS);
  const row = Math.round(y / height * PAD_GRID_DIVISIONS);
  if (column < 1 || column >= PAD_GRID_DIVISIONS || row < 1 || row >= PAD_GRID_DIVISIONS) return void 0;
  const target = { x: column / PAD_GRID_DIVISIONS * width, y: row / PAD_GRID_DIVISIONS * height };
  return Math.abs(x - target.x) <= 8 && Math.abs(y - target.y) <= 8 ? target : void 0;
}
function resolvePadAxis(config = [0, -1, 1, 0.01]) {
  const [initial, min, max, suppliedStep] = config;
  const step = suppliedStep ?? (max - min) / 200;
  if (![initial, min, max, step, max - min].every(Number.isFinite) || max <= min || step <= 0) {
    throw new RangeError("DialPad axes need finite [default, min, max, step?] values, min < max, and a positive step.");
  }
  const axis = { default: initial, min, max, step };
  axis.default = snapPadAxis(initial, axis);
  return axis;
}
function snapPadAxis(value, axis) {
  if (!Number.isFinite(value)) return axis.default;
  const clamped = Math.max(axis.min, Math.min(axis.max, value));
  if (clamped === axis.min || clamped === axis.max) return clamped;
  const snapped = axis.min + Math.round((clamped - axis.min) / axis.step) * axis.step;
  return Math.max(axis.min, Math.min(axis.max, Number(snapped.toPrecision(12))));
}
function normalizePadValue(value, config = {}) {
  const axes = { x: resolvePadAxis(config.x), y: resolvePadAxis(config.y) };
  const input = typeof value === "object" && value !== null ? value : {};
  return {
    x: typeof input.x === "number" ? snapPadAxis(input.x, axes.x) : axes.x.default,
    y: typeof input.y === "number" ? snapPadAxis(input.y, axes.y) : axes.y.default
  };
}
function padValueFromPoint(x, y, config = {}) {
  const horizontal = resolvePadAxis(config.x);
  const vertical = resolvePadAxis(config.y);
  return {
    x: snapPadAxis(padValueAt(x, horizontal, config.mapping), horizontal),
    y: snapPadAxis(padValueAt(1 - y, vertical, config.mapping), vertical)
  };
}
function padValueFromKey(value, key, shift, config = {}) {
  const axis = key === "ArrowLeft" || key === "ArrowRight" ? "x" : key === "ArrowUp" || key === "ArrowDown" ? "y" : void 0;
  if (!axis) return void 0;
  const range = resolvePadAxis(config[axis]);
  const direction = key === "ArrowRight" || key === "ArrowUp" ? 1 : -1;
  return { ...value, [axis]: snapPadAxis(value[axis] + direction * range.step * (shift ? 10 : 1), range) };
}
function padValueFromDrag(value, distance, shift, config) {
  const axis = resolvePadAxis(config);
  return Math.max(axis.min, Math.min(axis.max, value + distance * axis.step * (shift ? 10 : 1)));
}
function padAxisLabel(label, name) {
  const axis = name.toLowerCase();
  const pad = label.toLowerCase();
  return axis === pad || axis.startsWith(`${pad} `) ? name : `${label} ${name}`;
}

// src/control-keyboard.ts
function sliderKeyValue(key, value, min, max, step, shift = false) {
  if (key === "Home") return min;
  if (key === "End") return max;
  const direction = ["ArrowRight", "ArrowUp", "PageUp"].includes(key) ? 1 : ["ArrowLeft", "ArrowDown", "PageDown"].includes(key) ? -1 : 0;
  if (!direction) return void 0;
  if (!(step > 0) || max <= min) return min;
  const amount = key.startsWith("Page") || shift ? 10 : 1;
  const position = (value - min) / step;
  const nextStep = direction > 0 ? Math.floor(position + 1e-9) + amount : Math.ceil(position - 1e-9) - amount;
  const next = min + nextStep * step;
  return Math.max(min, Math.min(max, Number(next.toPrecision(14))));
}
function handleSliderKey(event, value, min, max, step, change, edit) {
  if (event.target !== event.currentTarget || event.altKey || event.metaKey || event.ctrlKey) return;
  const next = sliderKeyValue(event.key, value, min, max, step, event.shiftKey);
  if (next === void 0 && event.key !== "Enter") return;
  event.preventDefault();
  event.stopPropagation();
  if (next === void 0) edit();
  else change(next);
}
function activateOnKey(event, activate) {
  if (event.target !== event.currentTarget || !["Enter", " "].includes(event.key)) return;
  event.preventDefault();
  event.stopPropagation();
  activate();
}
function optionKeyIndex(key, index, count, wrap = false) {
  if (!count) return void 0;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  const delta = ["ArrowRight", "ArrowDown"].includes(key) ? 1 : ["ArrowLeft", "ArrowUp"].includes(key) ? -1 : 0;
  if (!delta) return void 0;
  return wrap ? (index + delta + count) % count : Math.max(0, Math.min(count - 1, index + delta));
}
function handleSegmentKey(event) {
  if (event.altKey || event.metaKey || event.ctrlKey) return;
  const group = event.currentTarget;
  const buttons = Array.from(group.querySelectorAll(".dialkit-segmented-button:not(:disabled)"));
  const next = optionKeyIndex(event.key, buttons.indexOf(event.target), buttons.length, true);
  if (next === void 0) return;
  event.preventDefault();
  event.stopPropagation();
  buttons[next].focus({ preventScroll: true });
  buttons[next].click();
}
var labelId = 0;
function labelSegmentedControl(group) {
  if (group.hasAttribute("aria-label") || group.hasAttribute("aria-labelledby")) return;
  const label = group.closest(".dialkit-labeled-control")?.querySelector(".dialkit-labeled-control-label");
  if (!label) {
    group.setAttribute("aria-label", "Options");
    return;
  }
  label.id || (label.id = `dialkit-segment-label-${++labelId}`);
  group.setAttribute("aria-labelledby", label.id);
}
function openDropdownOnKey(event, open) {
  if (!["ArrowDown", "ArrowUp"].includes(event.key) || event.altKey || event.metaKey || event.ctrlKey) return;
  event.preventDefault();
  event.stopPropagation();
  open();
}
function adjacentTabStop(trigger, backwards = false) {
  const candidates = Array.from(trigger.ownerDocument.querySelectorAll('a[href], button, input, select, textarea, [tabindex], [contenteditable="true"]'));
  const stops = candidates.filter((el) => el === trigger || el.tabIndex >= 0 && !el.matches(":disabled") && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden" && !el.closest('[inert], [aria-hidden="true"], .dialkit-select-dropdown, .dialkit-preset-dropdown, .dialkit-shortcuts-dropdown, .dialkit-color-popover'));
  const index = stops.indexOf(trigger);
  return index < 0 ? void 0 : stops[index + (backwards ? -1 : 1)];
}

// src/anchor.ts
var ANCHOR_COLUMNS = ["left", "center", "right"];
var ANCHOR_ROWS = ["top", "center", "bottom"];
function oneOf(options, value, fallback) {
  return options.includes(value) ? value : fallback;
}
function normalizeAnchorValue(value, config = {}) {
  if (value === null || config.default === null && (typeof value !== "object" || Array.isArray(value))) return null;
  const input = typeof value === "object" && value !== null ? value : {};
  return {
    x: oneOf(ANCHOR_COLUMNS, input.x, oneOf(ANCHOR_COLUMNS, config.default?.x, "center")),
    y: oneOf(ANCHOR_ROWS, input.y, oneOf(ANCHOR_ROWS, config.default?.y, "center"))
  };
}
function anchorLabel({ x, y }) {
  const text = x === "center" && y === "center" ? "center" : `${y} ${x}`;
  return text[0].toUpperCase() + text.slice(1);
}
function anchorValueFromKey(value, key) {
  const column = ANCHOR_COLUMNS.indexOf(value.x);
  const row = ANCHOR_ROWS.indexOf(value.y);
  const vertical = key === "ArrowUp" || key === "ArrowDown";
  const horizontal = key === "ArrowLeft" || key === "ArrowRight";
  const nextColumn = vertical ? column : optionKeyIndex(key, column, ANCHOR_COLUMNS.length);
  const nextRow = horizontal ? row : optionKeyIndex(key, row, ANCHOR_ROWS.length);
  if (nextColumn === void 0 || nextRow === void 0) return void 0;
  return { x: ANCHOR_COLUMNS[nextColumn], y: ANCHOR_ROWS[nextRow] };
}

// src/layers.ts
var ACTION_SEPARATOR = ":";
function layerAction(path, kind, id) {
  return id === void 0 ? `${path}${ACTION_SEPARATOR}${kind}` : `${path}${ACTION_SEPARATOR}${kind}${ACTION_SEPARATOR}${id}`;
}
function parseLayerAction(path, action) {
  const prefix = `${path}${ACTION_SEPARATOR}`;
  if (!action.startsWith(prefix)) return null;
  const rest = action.slice(prefix.length);
  const cut = rest.indexOf(ACTION_SEPARATOR);
  const kind = cut === -1 ? rest : rest.slice(0, cut);
  if (kind === "add") return cut === -1 ? { kind } : null;
  if ((kind === "duplicate" || kind === "delete") && cut !== -1 && cut < rest.length - 1) {
    return { kind, id: rest.slice(cut + 1) };
  }
  return null;
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function normalizeLayersValue(value, fallback = { items: [], selected: null }) {
  if (!isRecord(value) || !Array.isArray(value.items)) return { items: fallback.items.map((item) => ({ ...item })), selected: fallback.selected };
  const seen = /* @__PURE__ */ new Set();
  const items = [];
  for (const raw of value.items) {
    if (!isRecord(raw) || typeof raw.id !== "string" || raw.id === "" || typeof raw.label !== "string" || seen.has(raw.id)) continue;
    seen.add(raw.id);
    const item = { id: raw.id, label: raw.label };
    if (raw.hidden === true) item.hidden = true;
    if (typeof raw.offCanvas === "string" && raw.offCanvas !== "") item.offCanvas = raw.offCanvas;
    items.push(item);
  }
  const selected = typeof value.selected === "string" && seen.has(value.selected) ? value.selected : null;
  return { items, selected };
}
function sameLayersValue(a, b) {
  if (!isRecord(a) || !isRecord(b) || !Array.isArray(a.items) || !Array.isArray(b.items)) return false;
  if (a.selected !== b.selected || a.items.length !== b.items.length) return false;
  return a.items.every((item, i) => {
    const other = b.items[i];
    return isRecord(item) && isRecord(other) && item.id === other.id && item.label === other.label && !!item.hidden === !!other.hidden && (item.offCanvas ?? "") === (other.offCanvas ?? "");
  });
}
function moveLayer(value, from, to) {
  const items = value.items.slice();
  const [moved] = items.splice(from, 1);
  if (moved) items.splice(to, 0, moved);
  return { items, selected: value.selected };
}

// src/pictures.ts
var ACTION_SEPARATOR2 = ":";
var PICK = "pick";
function pictureAction(path, id) {
  return `${path}${ACTION_SEPARATOR2}${PICK}${ACTION_SEPARATOR2}${id}`;
}
function parsePictureAction(path, action) {
  const prefix = `${path}${ACTION_SEPARATOR2}${PICK}${ACTION_SEPARATOR2}`;
  if (!action.startsWith(prefix) || action.length === prefix.length) return null;
  return { id: action.slice(prefix.length) };
}
function findPictureFamily(families, id) {
  if (id === null) return null;
  return families.find((family) => family.items.some((item) => item.id === id))?.id ?? null;
}
function isRecord2(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
var nonEmpty = (value) => typeof value === "string" && value !== "";
function normalizePictureFamilies(value) {
  if (!Array.isArray(value)) return [];
  const familyIds = /* @__PURE__ */ new Set();
  const itemIds = /* @__PURE__ */ new Set();
  const families = [];
  for (const raw of value) {
    if (!isRecord2(raw) || !nonEmpty(raw.id) || typeof raw.label !== "string" || familyIds.has(raw.id)) continue;
    familyIds.add(raw.id);
    const items = [];
    for (const rawItem of Array.isArray(raw.items) ? raw.items : []) {
      if (!isRecord2(rawItem) || !nonEmpty(rawItem.id) || typeof rawItem.label !== "string" || itemIds.has(rawItem.id)) continue;
      itemIds.add(rawItem.id);
      const item = { id: rawItem.id, label: rawItem.label };
      if (nonEmpty(rawItem.hint)) item.hint = rawItem.hint;
      items.push(item);
    }
    const family = { id: raw.id, label: raw.label, items };
    if (nonEmpty(raw.hint)) family.hint = raw.hint;
    if (nonEmpty(raw.empty)) family.empty = raw.empty;
    const button2 = raw.button;
    if (isRecord2(button2) && nonEmpty(button2.id) && nonEmpty(button2.label) && !itemIds.has(button2.id)) {
      itemIds.add(button2.id);
      family.button = { id: button2.id, label: button2.label };
      if (nonEmpty(button2.hint)) family.button.hint = button2.hint;
    }
    families.push(family);
  }
  return families;
}
function normalizePicturesValue(value) {
  return nonEmpty(value) ? value : null;
}

// src/easing-geometry.ts
var clampY = (value) => Math.max(-1, Math.min(2, value));
var easingPresets = {
  linear: [0, 0, 1, 1],
  easeIn: [0.42, 0, 1, 1],
  easeOut: [0, 0, 0.58, 1],
  easeInOut: [0.42, 0, 0.58, 1]
};
function parseEase(text) {
  const parts = text.split(",").map((part) => part.trim());
  if (parts.length !== 4 || parts.some((part) => !/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(part))) return null;
  const values = parts.map(Number);
  if (!values.every(Number.isFinite) || values[0] < 0 || values[0] > 1 || values[2] < 0 || values[2] > 1) return null;
  values[1] = clampY(values[1]);
  values[3] = clampY(values[3]);
  return values;
}
function normalizeEase(ease) {
  return ease.map((value, index) => {
    const finite2 = Number.isFinite(value) ? value : index < 2 ? 0 : 1;
    return index % 2 === 0 ? Math.max(0, Math.min(1, finite2)) : finite2;
  });
}
function fitEasingGraph(ease, width, height) {
  const value = normalizeEase(ease);
  const padding = Math.min(12, width / 4, height / 4);
  const radiusY = Math.max(0.5, Math.abs(value[1] - 0.5), Math.abs(value[3] - 0.5));
  const unit = Math.min(width - padding * 2, (height / 2 - padding) / radiusY);
  const scale = { x: unit, y: unit };
  const project = (x, y) => ({
    x: width / 2 + (x - 0.5) * scale.x,
    y: height / 2 - (y - 0.5) * scale.y
  });
  return { scale, start: project(0, 0), end: project(1, 1), handles: [project(value[0], value[1]), project(value[2], value[3])] };
}
function moveEasingHandle(ease, handle, dx, dy, scale) {
  const next = [...ease];
  if (!Number.isFinite(scale.x) || !Number.isFinite(scale.y) || scale.x <= 0 || scale.y <= 0) return next;
  const index = handle * 2;
  const x = ease[index] + dx / scale.x;
  const y = ease[index + 1] - dy / scale.y;
  if (dx !== 0) next[index] = Number(Math.max(0, Math.min(1, x)).toFixed(2));
  if (dy !== 0 && Number.isFinite(y)) next[index + 1] = Number(clampY(y).toFixed(2));
  return next;
}
function easingHandleFromKey(ease, handle, key, shift) {
  const delta = shift ? 0.1 : 0.01;
  const scale = { x: 1, y: 1 };
  if (key === "ArrowLeft") return moveEasingHandle(ease, handle, -delta, 0, scale);
  if (key === "ArrowRight") return moveEasingHandle(ease, handle, delta, 0, scale);
  if (key === "ArrowUp") return moveEasingHandle(ease, handle, 0, -delta, scale);
  if (key === "ArrowDown") return moveEasingHandle(ease, handle, 0, delta, scale);
}
function easingGuideEnd(start, handle, radius = 5) {
  const dx = handle.x - start.x;
  const dy = handle.y - start.y;
  const distance = Math.hypot(dx, dy);
  if (distance <= radius) return { ...start };
  return { x: handle.x - dx / distance * radius, y: handle.y - dy / distance * radius };
}
function scaleEase(ease, scale) {
  const k = Math.max(0, scale);
  if (k === 1) return [...ease];
  const [x1, y1, x2, y2] = ease;
  const x = (value) => Number(Math.max(0, Math.min(1, value)).toFixed(3));
  const y = (value) => Number(Math.max(-1, Math.min(2, value)).toFixed(3));
  return [x(k * x1), y(k * y1), x(1 + k * (x2 - 1)), y(1 + k * (y2 - 1))];
}
function createEaseIntensity() {
  let base = [0, 0, 1, 1];
  let shown;
  let percent = 50;
  const read = (ease) => {
    if (!shown || shown.some((part, index) => part !== ease[index])) {
      base = [...ease];
      shown = [...ease];
      percent = 50;
    }
    return percent;
  };
  return {
    read,
    /** The curve at `next` percent, each coordinate within its range. */
    apply(ease, next) {
      read(ease);
      percent = Math.max(0, Math.min(Math.round(next), 100));
      shown = scaleEase(base, percent / 50);
      return [...shown];
    }
  };
}

// src/transition-presets.ts
var easingCurves = [
  // Named
  { name: "Glide", description: "Starts gently and glides to a long, soft stop.", ease: [0.33, 0, 0, 1] },
  { name: "Sweep", description: "Slow at both ends, with a fast sweep through the middle.", ease: [0.7, 0.101, 0.3, 0.899] },
  { name: "Settle", description: "Starts and ends softly, with a quick middle.", ease: [0.8, 0.27, 0.2, 0.75] },
  { name: "Flip", description: "A light ease in and out that arrives a little early.", ease: [0.333, 0, 0.571, 1] },
  { name: "Natural", description: "Slow at both ends and fast in the middle.", ease: [0.8, 0, 0.2, 1] },
  { name: "Coast", description: "Starts softly, then slows over a long, gentle stop.", ease: [0.4, 0, 0, 1] },
  { name: "Elastic", description: "Pulls back, overshoots the target and comes back.", ease: [0.6, -0.85, 0, 1.65] },
  { name: "Slow", description: "Fast at first, then a long, slow stop.", ease: [0, 0, 0, 1] },
  { name: "Vive", description: "Starts very slowly and speeds up to a sudden stop.", ease: [1, 0, 1, 1] },
  { name: "Anticipate", description: "Pulls back a little, then moves to the target.", ease: [1, -0.4, 0.35, 0.95] },
  { name: "Snappy Out", description: "Jumps out fast and settles slowly into place.", ease: [0.19, 1, 0.22, 1] },
  { name: "Swift Out", description: "Starts fast and overshoots the target a little.", ease: [0.175, 0.885, 0.32, 1.1] },
  // Classic
  { name: "Linear", description: "The same speed from start to end.", ease: easingPresets.linear },
  { name: "Ease In", description: "Starts slowly and speeds up.", ease: [0.33, 0, 1, 1] },
  { name: "Ease Out", description: "Starts fast and slows down to the end.", ease: [0, 0, 0.67, 1] },
  { name: "Ease In Out", description: "Slow at both ends, faster in the middle.", ease: [0.33, 0, 0.67, 1] },
  { name: "Sine In", description: "A light ease in.", ease: [0.36, 0, 0.64, 0.48] },
  { name: "Sine Out", description: "A light ease out.", ease: [0.33, 0.52, 0.64, 1] },
  { name: "Sine In Out", description: "A light ease in and out.", ease: [0.36, 0, 0.63, 1] },
  { name: "Quad In", description: "A soft ease in.", ease: [0.26, 0, 0.6, 0.2] },
  { name: "Quad Out", description: "A soft ease out.", ease: [0.4, 0.8, 0.74, 1] },
  { name: "Quad In Out", description: "A soft ease in and out.", ease: [0.48, 0.04, 0.52, 0.96] },
  { name: "Cubic In", description: "A medium ease in.", ease: [0.4, 0, 0.68, 0.06] },
  { name: "Cubic Out", description: "A medium ease out.", ease: [0.32, 0.94, 0.6, 1] },
  { name: "Cubic In Out", description: "A medium ease in and out.", ease: [0.66, 0, 0.34, 1] },
  { name: "Quart In", description: "A strong ease in.", ease: [0.52, 0, 0.74, 0] },
  { name: "Quart Out", description: "A strong ease out.", ease: [0.26, 1, 0.48, 1] },
  { name: "Quart In Out", description: "A strong ease in and out.", ease: [0.76, 0, 0.24, 1] },
  { name: "Quint In", description: "A very strong ease in.", ease: [0.64, 0, 0.78, 0] },
  { name: "Quint Out", description: "A very strong ease out.", ease: [0.22, 1, 0.36, 1] },
  { name: "Quint In Out", description: "A very strong ease in and out.", ease: [0.84, 0, 0.16, 1] },
  { name: "Expo In", description: "Almost still at first, then very fast.", ease: [0.66, 0, 0.86, 0] },
  { name: "Expo Out", description: "Very fast at first, then almost still.", ease: [0.14, 1, 0.34, 1] },
  { name: "Expo In Out", description: "Almost still at both ends, very fast in the middle.", ease: [0.9, 0, 0.1, 1] },
  { name: "Circ In", description: "Starts slowly and speeds up sharply at the end.", ease: [0.54, 0, 1, 0.44] },
  { name: "Circ Out", description: "Starts very fast and stops softly.", ease: [0, 0.56, 0.46, 1] },
  { name: "Circ In Out", description: "Slow at both ends, with a sharp middle.", ease: [0.88, 0.14, 0.12, 0.86] },
  { name: "Back In", description: "Pulls back a little before it moves.", ease: [0.6, -0.28, 0.73, 0.04] },
  { name: "Back Out", description: "Overshoots a little, then settles back.", ease: [0.17, 0.89, 0.32, 1.27] },
  { name: "Back In Out", description: "Pulls back at the start and overshoots at the end.", ease: [0.68, -0.55, 0.27, 1.55] }
];
var springPresets = [
  { name: "Default", description: "Smooth, no bounce, almost one second.", physics: { stiffness: 150, damping: 30, mass: 1 }, time: { visualDuration: 0.83, bounce: 0 } },
  // React Spring
  { name: "Crisp", description: "Quick and firm, no bounce.", physics: { stiffness: 170, damping: 26, mass: 1 }, time: { visualDuration: 0.4, bounce: 0 } },
  { name: "Gentle", description: "Soft, with a little bounce.", physics: { stiffness: 120, damping: 14, mass: 1 }, time: { visualDuration: 0.5, bounce: 0.35 } },
  { name: "Wobbly", description: "Quick, with a lot of bounce.", physics: { stiffness: 180, damping: 12, mass: 1 }, time: { visualDuration: 0.4, bounce: 0.55 } },
  { name: "Stiff", description: "Fast and tight, with a short bounce.", physics: { stiffness: 210, damping: 20, mass: 1 }, time: { visualDuration: 0.35, bounce: 0.3 } },
  { name: "Slow", description: "Slow and smooth, no bounce.", physics: { stiffness: 280, damping: 60, mass: 1 }, time: { visualDuration: 1.05, bounce: 0 } },
  { name: "Molasses", description: "The slowest: about two seconds, no bounce.", physics: { stiffness: 125, damping: 55, mass: 1 }, time: { visualDuration: 2.2, bounce: 0 } },
  // More named springs
  { name: "Buoyant", description: "Heavy, with a large bounce.", physics: { stiffness: 900, damping: 80, mass: 10 }, time: { visualDuration: 0.52, bounce: 0.6 } },
  { name: "Elegant", description: "Smooth, with a small, soft bounce.", physics: { stiffness: 150, damping: 19, mass: 1.2 }, time: { visualDuration: 0.46, bounce: 0.3 } },
  { name: "Bob", description: "Very short and light, with a quick bounce.", physics: { stiffness: 131.1, damping: 2.3, mass: 0.1 }, time: { visualDuration: 0.14, bounce: 0.7 } },
  { name: "Fling", description: "Fast and heavy, with a small bounce.", physics: { stiffness: 800, damping: 80, mass: 4 }, time: { visualDuration: 0.37, bounce: 0.3 } },
  { name: "Swift", description: "Very fast, no bounce.", physics: { stiffness: 280, damping: 18, mass: 0.3 }, time: { visualDuration: 0.21, bounce: 0 } },
  { name: "Float", description: "Light, with a large bounce.", physics: { stiffness: 290, damping: 15, mass: 2 }, time: { visualDuration: 0.42, bounce: 0.7 } },
  { name: "Drift", description: "Loose and slow to settle, with almost no bounce.", physics: { stiffness: 26.7, damping: 4.1, mass: 0.2 }, time: { visualDuration: 0.46, bounce: 0.1 } },
  { name: "Snap", description: "Very fast, with a tiny bounce.", physics: { stiffness: 320, damping: 20, mass: 0.4 }, time: { visualDuration: 0.19, bounce: 0.1 } },
  { name: "Stern", description: "Fast and firm, with a clear bounce.", physics: { stiffness: 550, damping: 30, mass: 1.2 }, time: { visualDuration: 0.25, bounce: 0.4 } }
];
var TRANSITION_HINTS = {
  presets: "Ready-made curves to pick from, and the ones you saved.",
  intensity: "How strong the curve is. 50 is the curve itself, 0 is a straight line."
};
function defaultTransitionPresets(mode) {
  if (mode === "easing") {
    return easingCurves.map(({ name, description, ease }) => ({ name, description, value: { type: "easing", duration: 0.3, ease } }));
  }
  return springPresets.map(({ name, description, physics, time }) => ({
    name,
    description,
    value: { type: "spring", ...mode === "simple" ? time : physics }
  }));
}
var close = (a, b) => a !== void 0 && b !== void 0 && Math.abs(a - b) < 5e-3;
function sameTransition(a, b, mode) {
  if (mode === "easing") {
    return a.type === "easing" && b.type === "easing" && a.ease.every((part, index) => close(part, b.ease[index]));
  }
  if (a.type !== "spring" || b.type !== "spring") return false;
  const keys = mode === "simple" ? ["visualDuration", "bounce"] : ["stiffness", "damping", "mass"];
  return keys.every((key) => close(a[key], b[key]));
}
function transitionPresetName(value, mode, saved) {
  const matches = (preset) => sameTransition(preset.value, value, mode);
  return defaultTransitionPresets(mode).find(matches)?.name ?? saved.find((preset) => preset.mode === mode && matches(preset))?.name ?? "Custom";
}
function applyTransitionPreset(current2, preset, mode) {
  if (mode === "easing") {
    const duration = current2.type === "easing" ? current2.duration : 0.3;
    return { type: "easing", duration, ease: [...preset.ease] };
  }
  const spring = preset;
  return mode === "simple" ? { type: "spring", visualDuration: spring.visualDuration, bounce: spring.bounce } : { type: "spring", stiffness: spring.stiffness, damping: spring.damping, mass: spring.mass };
}

// src/background.ts
var GRADIENT_SHAPES = ["linear", "radial", "angular", "diamond"];
var MEDIA_FITS = ["fill", "fit", "stretch", "tile"];
var MEDIA_RATIOS = ["16:9", "4:3", "1:1", "4:5", "3:4", "9:16", "source"];
var MIN_GRADIENT_STOPS = 2;
var MAX_GRADIENT_STOPS = 8;
var MEDIA_ZOOM = { min: 1, max: 3, step: 0.1 };
var MEDIA_TILE_SIZE = { min: 0.05, max: 1, step: 0.01 };
var MODES = ["solid", "gradient", "media"];
var POINT_RANGE = { min: -10, max: 11 };
var COLUMNS = ["left", "center", "right"];
var ROWS = ["top", "center", "bottom"];
var isRecord3 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var oneOf2 = (options, value, fallback) => options.includes(value) ? value : fallback;
var finite = (value) => typeof value === "number" && Number.isFinite(value);
var round2 = (n, digits) => Number(n.toFixed(digits)) || 0;
var validColor = (value) => typeof value === "string" && parseColor(value) !== null;
function defaultBackgroundValue() {
  return {
    mode: "solid",
    color: "#000000",
    gradient: {
      shape: "linear",
      handles: defaultGradientHandles(),
      stops: [{ at: 0, color: "#000000" }, { at: 100, color: "#ffffff" }]
    },
    media: null,
    mediaDisplay: { fit: "fill", ratio: "source", zoom: 1, tileSize: 0.25, position: { x: "center", y: "center" } }
  };
}
function defaultGradientHandles() {
  return { start: { x: 0.5, y: 0.1 }, end: { x: 0.5, y: 0.9 }, width: { x: 0.1, y: 0.5 } };
}
function legacyGradientHandles(shape, angle) {
  if (shape === "radial") return { start: { x: 0.5, y: 0.5 }, end: { x: 1, y: 0.5 }, width: { x: 0.5, y: 0 } };
  const theta = (Number.isFinite(angle) ? angle : 180) * Math.PI / 180;
  const d = { x: Math.sin(theta), y: -Math.cos(theta) };
  const h = (Math.abs(d.x) + Math.abs(d.y)) / 2;
  const point = (x, y) => ({ x: round2(x, 6), y: round2(y, 6) });
  return {
    start: point(0.5 - d.x * h, 0.5 - d.y * h),
    end: point(0.5 + d.x * h, 0.5 + d.y * h),
    width: point(0.5 - d.y * h, 0.5 + d.x * h)
  };
}
function normalizePoint(value, fallback) {
  if (!isRecord3(value) || !finite(value.x) || !finite(value.y)) return { ...fallback };
  return { x: round2(clamp(value.x, POINT_RANGE.min, POINT_RANGE.max), 6), y: round2(clamp(value.y, POINT_RANGE.min, POINT_RANGE.max), 6) };
}
function sortStops(stops) {
  return stops.map((stop2, i) => ({ stop: stop2, i })).sort((a, b) => a.stop.at - b.stop.at || a.i - b.i).map(({ stop: stop2 }) => stop2);
}
function normalizeGradient(value, fallback = defaultBackgroundValue().gradient) {
  const input = isRecord3(value) ? value : {};
  const shape = oneOf2(GRADIENT_SHAPES, input.shape, fallback.shape);
  const handles = isRecord3(input.handles) ? input.handles : {};
  const base = isRecord3(input.handles) ? fallback.handles : switchGradientShape(fallback, shape).handles;
  const stops = Array.isArray(input.stops) ? input.stops.filter((stop2) => isRecord3(stop2) && finite(stop2.at) && validColor(stop2.color)).map((stop2) => ({ at: round2(clamp(stop2.at, 0, 100), 2), color: stop2.color.trim() })) : [];
  return {
    shape,
    handles: {
      start: normalizePoint(handles.start, base.start),
      end: normalizePoint(handles.end, base.end),
      width: normalizePoint(handles.width, base.width)
    },
    stops: stops.length >= MIN_GRADIENT_STOPS ? capStops(sortStops(stops)) : fallback.stops.map((stop2) => ({ ...stop2 }))
  };
}
function capStops(sorted) {
  const n = sorted.length;
  if (n <= MAX_GRADIENT_STOPS) return sorted;
  return Array.from({ length: MAX_GRADIENT_STOPS }, (_, i) => sorted[Math.round(i * (n - 1) / (MAX_GRADIENT_STOPS - 1))]);
}
function normalizeMediaDisplay(value, fallback) {
  const input = isRecord3(value) ? value : {};
  const position = isRecord3(input.position) ? input.position : {};
  return {
    fit: oneOf2(MEDIA_FITS, input.fit, fallback.fit),
    ratio: oneOf2(MEDIA_RATIOS, input.ratio, fallback.ratio),
    zoom: finite(input.zoom) ? round2(clamp(input.zoom, MEDIA_ZOOM.min, MEDIA_ZOOM.max), 1) : fallback.zoom,
    tileSize: finite(input.tileSize) ? round2(clamp(input.tileSize, MEDIA_TILE_SIZE.min, MEDIA_TILE_SIZE.max), 2) : fallback.tileSize,
    position: { x: oneOf2(COLUMNS, position.x, fallback.position.x), y: oneOf2(ROWS, position.y, fallback.position.y) }
  };
}
function normalizeBackgroundValue(value, fallback = defaultBackgroundValue()) {
  const input = isRecord3(value) ? value : {};
  const media = input.media;
  return {
    mode: oneOf2(MODES, input.mode, fallback.mode),
    color: validColor(input.color) ? input.color.trim() : fallback.color,
    gradient: normalizeGradient(input.gradient, fallback.gradient),
    media: media === null ? null : isRecord3(media) && typeof media.src === "string" && media.src && (media.kind === "image" || media.kind === "video") ? { src: media.src, kind: media.kind } : fallback.media && { ...fallback.media },
    mediaDisplay: normalizeMediaDisplay(input.mediaDisplay, fallback.mediaDisplay)
  };
}
function sameGradient(a, b) {
  const point = (p, q) => p.x === q.x && p.y === q.y;
  return a.shape === b.shape && point(a.handles.start, b.handles.start) && point(a.handles.end, b.handles.end) && point(a.handles.width, b.handles.width) && a.stops.length === b.stops.length && a.stops.every((stop2, i) => stop2.at === b.stops[i].at && stop2.color === b.stops[i].color);
}
function sameBackgroundValue(a, b) {
  const p = a.mediaDisplay;
  const q = b.mediaDisplay;
  return a.mode === b.mode && a.color === b.color && sameGradient(a.gradient, b.gradient) && a.media?.src === b.media?.src && a.media?.kind === b.media?.kind && p.fit === q.fit && p.ratio === q.ratio && p.zoom === q.zoom && p.tileSize === q.tileSize && p.position.x === q.position.x && p.position.y === q.position.y;
}
function cloneGradient(gradient) {
  const { start, end, width } = gradient.handles;
  return { shape: gradient.shape, handles: { start: { ...start }, end: { ...end }, width: { ...width } }, stops: gradient.stops.map((stop2) => ({ ...stop2 })) };
}
function switchGradientShape(gradient, shape, aspect = 1) {
  const next = { ...cloneGradient(gradient), shape };
  if (gradient.shape === "linear" === (shape === "linear")) return next;
  const { start, end, width } = gradient.handles;
  const point = (x, y) => ({ x: round2(x, 6), y: round2(y, 6) });
  if (gradient.shape === "linear") {
    const a = Number.isFinite(aspect) && aspect > 0 ? aspect : 1;
    const centre = point((start.x + end.x) / 2, (start.y + end.y) / 2);
    const dx = (end.x - centre.x) * a;
    const dy = end.y - centre.y;
    next.handles = { start: centre, end: { ...end }, width: point(centre.x - dy / a, centre.y + dx) };
  } else {
    next.handles = { start: point(2 * start.x - end.x, 2 * start.y - end.y), end: { ...end }, width: { ...width } };
  }
  return next;
}
function rotateGradient(gradient) {
  const { start, end, width } = gradient.handles;
  const pivot = gradient.shape === "linear" ? { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 } : start;
  const turn = (p) => ({ x: round2(pivot.x - (p.y - pivot.y), 6), y: round2(pivot.y + (p.x - pivot.x), 6) });
  return { ...cloneGradient(gradient), handles: { start: turn(start), end: turn(end), width: turn(width) } };
}
function moveStopColor(stops, from, to) {
  const colors = stops.map((stop2) => stop2.color);
  const [color] = colors.splice(from, 1);
  colors.splice(clamp(to, 0, colors.length), 0, color);
  return stops.map((stop2, i) => ({ at: stop2.at, color: colors[i] }));
}
function colorOpacity(color) {
  return (parseColor(color)?.a ?? 1) * 100;
}
function withOpacity(color, opacity) {
  const parsed = parseColor(color) ?? { l: 0, c: 0, h: 0, a: 1 };
  return formatColor({ ...parsed, a: clamp(opacity / 100) }, colorFormat(color));
}
function widestGapMiddle(stops) {
  let widest = 0;
  let middle = 50;
  for (let i = 0; i < stops.length - 1; i++) {
    const gap = stops[i + 1].at - stops[i].at;
    if (gap > widest) {
      widest = gap;
      middle = stops[i].at + gap / 2;
    }
  }
  return round2(middle, 2);
}
var rgba = (value) => {
  const color = parseColor(value) ?? { l: 0, c: 0, h: 0, a: 1 };
  const [r, g, b] = colorToRgb(fitGamut(color)).map((n) => clamp(n));
  return [r, g, b, color.a];
};
function gradientColorAt(stops, at) {
  const after = stops.findIndex((stop2) => stop2.at > at);
  if (after <= 0) return (after === 0 ? stops[0] : stops[stops.length - 1])?.color ?? "#000000";
  const a = stops[after - 1];
  const b = stops[after];
  if (a.at === at) return a.color;
  const t = (at - a.at) / (b.at - a.at);
  const [x, y] = [rgba(a.color), rgba(b.color)];
  const mix = x.map((n, i) => n + (y[i] - n) * t);
  return formatColor(rgbToColor([mix[0], mix[1], mix[2]], mix[3]), colorFormat(a.color));
}
function gradientFrame(handles, width, height) {
  const cx = handles.start.x * width;
  const cy = handles.start.y * height;
  let ex = handles.end.x * width - cx;
  let ey = handles.end.y * height - cy;
  let r1 = Math.hypot(ex, ey);
  if (r1 < 1e-6) {
    ex = 0;
    ey = 1;
    r1 = 1e-6;
  }
  const ax = ex / Math.hypot(ex, ey);
  const ay = ey / Math.hypot(ex, ey);
  const cross = ax * (handles.width.y * height - cy) - ay * (handles.width.x * width - cx);
  const side = cross < 0 ? -1 : 1;
  return { cx, cy, ax, ay, nx: -ay * side, ny: ax * side, r1, r2: Math.max(Math.abs(cross), 1e-6) };
}
function gradientParamAt(shape, frame, x, y) {
  const dx = x - frame.cx;
  const dy = y - frame.cy;
  const u = (dx * frame.ax + dy * frame.ay) / frame.r1;
  if (shape === "linear") return u;
  const v = (dx * frame.nx + dy * frame.ny) / frame.r2;
  if (shape === "radial") return Math.hypot(u, v);
  if (shape === "diamond") return Math.abs(u) + Math.abs(v);
  const turn = Math.atan2(v, u) / (2 * Math.PI);
  return turn < 0 ? turn + 1 : turn;
}
function gradientStrip(stops) {
  return { shape: "linear", handles: { start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 }, width: { x: 0, y: 1 } }, stops: stops.map((stop2) => ({ ...stop2 })) };
}
function paintGradient(canvas, gradient) {
  const context = canvas.getContext("2d");
  const { width, height } = canvas;
  if (!context || !width || !height) return;
  const table = Array.from({ length: 256 }, (_, i) => rgba(gradientColorAt(gradient.stops, i / 255 * 100)).map((n) => Math.round(n * 255)));
  const frame = gradientFrame(gradient.handles, width, height);
  const image = context.createImageData(width, height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const color = table[Math.round(clamp(gradientParamAt(gradient.shape, frame, x + 0.5, y + 0.5)) * 255)];
      image.data.set(color, (y * width + x) * 4);
    }
  }
  context.putImageData(image, 0, 0);
}
function backgroundGradientCss(gradient) {
  const list = (stops) => stops.map((stop2) => `${stop2.color} ${round2(stop2.at, 2)}%`).join(", ");
  const frame = gradientFrame(gradient.handles, 100, 100);
  const at = `${round2(frame.cx, 2)}% ${round2(frame.cy, 2)}%`;
  const angle = Math.atan2(frame.ax, -frame.ay) * 180 / Math.PI;
  if (gradient.shape === "linear") {
    const length = Math.abs(frame.ax) + Math.abs(frame.ay);
    const along = (t) => {
      const x = (frame.cx + frame.ax * frame.r1 * t) / 100 - 0.5;
      const y = (frame.cy + frame.ay * frame.r1 * t) / 100 - 0.5;
      return ((x * frame.ax + y * frame.ay) / length + 0.5) * 100;
    };
    return `linear-gradient(${round2(angle, 2)}deg, ${list(gradient.stops.map((stop2) => ({ ...stop2, at: along(stop2.at / 100) })))})`;
  }
  if (gradient.shape === "angular") {
    const clockwise = frame.ax * frame.ny - frame.ay * frame.nx > 0;
    const stops = clockwise ? gradient.stops : gradient.stops.map((stop2) => ({ ...stop2, at: 100 - stop2.at })).reverse();
    return `conic-gradient(from ${round2(angle, 2)}deg at ${at}, ${list(stops)})`;
  }
  const horizontal = Math.abs(frame.ax) >= Math.abs(frame.ay);
  return `radial-gradient(${round2(horizontal ? frame.r1 : frame.r2, 2)}% ${round2(horizontal ? frame.r2 : frame.r1, 2)}% at ${at}, ${list(gradient.stops)})`;
}
function backgroundMediaCss(media, display) {
  const position = `${display.position.x} ${display.position.y}`;
  const zoom = { transform: `scale(${display.zoom})`, "transform-origin": position };
  if (media.kind === "video") {
    return { "object-fit": display.fit === "fit" ? "contain" : display.fit === "stretch" ? "fill" : "cover", "object-position": position, ...zoom };
  }
  const size = { fill: "cover", fit: "contain", stretch: "100% 100%", tile: `auto ${round2(display.tileSize * 100, 2)}%` }[display.fit];
  return { "background-image": `url(${JSON.stringify(media.src)})`, "background-position": position, "background-repeat": display.fit === "tile" ? "repeat" : "no-repeat", "background-size": size, ...zoom };
}

// src/store/DialStore.ts
var FOLDER_META_KEYS = ["_collapsed", "_fields", "_reset", "_hints", "_labels", "_row", "_inlineLabels", "_pad", "_trackball", "_dice"];
function padGroupConfigOf(value) {
  if (value === true) return {};
  if (typeof value === "object" && value !== null && !Array.isArray(value)) return value;
  return void 0;
}
function fieldsConfigOf(value) {
  if (value === true) return {};
  if (typeof value === "object" && value !== null && !Array.isArray(value)) return value;
  return void 0;
}
function inlineLabelsOf(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return void 0;
  return Object.fromEntries(Object.entries(value).filter(([, name]) => typeof name === "string"));
}
function withVisibility(control, rule) {
  return { value: control, visibleWhen: rule };
}
function isVisibilityWrapper(value) {
  return isRecord4(value) && "value" in value && isRecord4(value.visibleWhen) && typeof value.visibleWhen.field === "string";
}
function unwrapVisibility(value) {
  return isVisibilityWrapper(value) ? value.value : value;
}
var DEFAULT_PRESET_WORD = { singular: "Version", plural: "Versions" };
var EMPTY_VALUES = Object.freeze({});
var TRANSITION_PRESETS_KEY = "dialkit:transition-presets";
function copyTransitionValue(value) {
  return value.type === "easing" ? { ...value, ease: [...value.ease] } : { ...value };
}
function nextTransitionPresetName(presets, mode) {
  const highest = presets.reduce((max, preset) => {
    const match = /^Custom (\d+)$/.exec(preset.name);
    return preset.mode === mode && match ? Math.max(max, Number(match[1])) : max;
  }, 0);
  return `Custom ${highest + 1}`;
}
function isStoredTransitionPreset(preset) {
  if (!isRecord4(preset) || typeof preset.id !== "string" || typeof preset.name !== "string" || !isRecord4(preset.value)) return false;
  const value = preset.value;
  const finite2 = (...keys) => keys.every((key) => Number.isFinite(value[key]));
  switch (preset.mode) {
    case "easing":
      return value.type === "easing" && finite2("duration") && Array.isArray(value.ease) && value.ease.length === 4 && value.ease.every((n, index) => Number.isFinite(n) && (index % 2 === 1 || n >= 0 && n <= 1));
    case "simple":
      return value.type === "spring" && finite2("visualDuration", "bounce");
    case "advanced":
      return value.type === "spring" && finite2("stiffness", "damping", "mass");
    default:
      return false;
  }
}
function samePresetWord(a, b) {
  return a === b || !!a && !!b && a.singular === b.singular && a.plural === b.plural;
}
function resolveDialValues(config, flatValues) {
  return resolveConfigValues(config, flatValues, "");
}
function flattenDialValueUpdates(config, updates) {
  const values = {};
  if (typeof updates === "object" && updates !== null) {
    flattenConfigUpdates(config, updates, "", values);
  }
  return values;
}
function resolveConfigValues(config, flatValues, prefix) {
  const result = {};
  for (const [key, rawValue] of Object.entries(config)) {
    if (isFolderMetaKey(key)) continue;
    const path = prefix ? `${prefix}.${key}` : key;
    const configValue = unwrapVisibility(rawValue);
    if (isLeafConfigValue(configValue)) {
      result[key] = flatValues[path] !== void 0 ? flatValues[path] : configDefaultValue(configValue);
    } else if (typeof configValue === "object" && configValue !== null) {
      result[key] = resolveConfigValues(configValue, flatValues, path);
    }
  }
  return result;
}
function flattenConfigUpdates(config, updates, prefix, values) {
  for (const [key, rawValue] of Object.entries(config)) {
    if (isFolderMetaKey(key) || !(key in updates)) continue;
    const nextValue = updates[key];
    if (nextValue === void 0) continue;
    const path = prefix ? `${prefix}.${key}` : key;
    const configValue = unwrapVisibility(rawValue);
    if (isActionConfigValue(configValue)) {
      continue;
    }
    if (isLeafConfigValue(configValue)) {
      values[path] = nextValue;
      continue;
    }
    if (typeof configValue === "object" && configValue !== null && typeof nextValue === "object" && nextValue !== null && !Array.isArray(nextValue)) {
      flattenConfigUpdates(configValue, nextValue, path, values);
    }
  }
}
function isFolderMetaKey(key) {
  return FOLDER_META_KEYS.includes(key);
}
function canShowFields(children) {
  const axes = children.filter((child) => child.type === "slider").length;
  const locks = children.filter((child) => child.type === "toggle").length;
  return axes >= 2 && axes <= 4 && locks <= 1 && axes + locks === children.length;
}
function canShowTrackball(children) {
  return children.length >= 2 && children.length <= 3 && children.every((child) => child.type === "slider");
}
function applyFieldFormat(control, { decimals, trim }) {
  if (typeof decimals === "number" && Number.isFinite(decimals)) control.decimals = decimals;
  if (trim === true) control.trim = true;
}
function isLeafConfigValue(value) {
  return Array.isArray(value) && value.length <= 5 && typeof value[0] === "number" || typeof value === "number" || typeof value === "boolean" || typeof value === "string" || isSpringConfigValue(value) || isEasingConfigValue(value) || isActionConfigValue(value) || isSelectConfigValue(value) || isColorConfigValue(value) || isImageConfigValue(value) || isTextConfigValue(value) || isPadConfigValue(value) || isBackgroundConfigValue(value) || isAnchorConfigValue(value) || isLayersConfigValue(value) || isPicturesConfigValue(value);
}
function configDefaultValue(value) {
  if (Array.isArray(value)) return value[0];
  if (isSelectConfigValue(value)) return value.multiple ? value.default ?? [] : value.default ?? getFirstOptionValue(value.options);
  if (isColorConfigValue(value)) return value.default ?? "#000000";
  if (isImageConfigValue(value)) return value.default ?? getFirstOptionValue(value.options ?? []);
  if (isTextConfigValue(value)) return value.default ?? "";
  if (isPadConfigValue(value)) return normalizePadValue(void 0, value);
  if (isAnchorConfigValue(value)) return normalizeAnchorValue(void 0, value);
  if (isBackgroundConfigValue(value)) return normalizeBackgroundValue(value.default);
  if (isLayersConfigValue(value)) return normalizeLayersValue(value.default);
  if (isPicturesConfigValue(value)) return normalizePicturesValue(value.default);
  return value;
}
function isRecord4(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function sameControlValue(previous, next, control) {
  if (Object.is(previous, next)) return true;
  if (control?.type === "layers") return sameLayersValue(previous, next);
  if (control?.type === "background") {
    return isRecord4(previous) && isRecord4(next) && sameBackgroundValue(previous, next);
  }
  return (control?.type === "pad" || control?.type === "anchor") && isRecord4(previous) && isRecord4(next) && previous.x === next.x && previous.y === next.y;
}
function sameValue(a, b) {
  if (a === b) return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((key) => sameValue(a[key], b[key]));
}
function holdsValue(value, part) {
  if (!isRecord4(value) || !isRecord4(part)) return sameValue(value, part);
  return Object.keys(part).every((key) => sameValue(value[key], part[key]));
}
function hasType(value, type) {
  return typeof value === "object" && value !== null && "type" in value && value.type === type;
}
function isSpringConfigValue(value) {
  return hasType(value, "spring");
}
function isEasingConfigValue(value) {
  return hasType(value, "easing");
}
function transitionModeFor(value) {
  if (isEasingConfigValue(value)) return "easing";
  if (isSpringConfigValue(value)) {
    const hasPhysics = value.stiffness !== void 0 || value.damping !== void 0 || value.mass !== void 0;
    const hasTime = value.visualDuration !== void 0 || value.bounce !== void 0;
    return hasPhysics && !hasTime ? "advanced" : "simple";
  }
  return null;
}
function isHexColor(value) {
  return /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/.test(value);
}
function formatLabel(key) {
  return key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase()).trim();
}
function inferStep(min, max) {
  const range = max - min;
  if (range <= 1) return 0.01;
  if (range <= 10) return 0.1;
  if (range <= 100) return 1;
  return 10;
}
function isActionConfigValue(value) {
  return hasType(value, "action");
}
function isSelectConfigValue(value) {
  return hasType(value, "select") && "options" in value && Array.isArray(value.options);
}
function isColorConfigValue(value) {
  return hasType(value, "color");
}
function isImageConfigValue(value) {
  return hasType(value, "image");
}
function isTextConfigValue(value) {
  return hasType(value, "text");
}
function isPadConfigValue(value) {
  return hasType(value, "pad");
}
function isAnchorConfigValue(value) {
  return hasType(value, "anchor");
}
function isBackgroundConfigValue(value) {
  return hasType(value, "background");
}
function isLayersConfigValue(value) {
  return hasType(value, "layers");
}
function isPicturesConfigValue(value) {
  return hasType(value, "pictures");
}
function getFirstOptionValue(options) {
  const first = options[0];
  if (first === void 0) return "";
  return typeof first === "string" ? first : first.value;
}
var PARSED_CONFIG_CACHE_LIMIT = 16;
function parsedConfigKey(config, shortcuts) {
  let hasFunction = false;
  const key = JSON.stringify(config, (_key, value) => {
    if (typeof value === "function") hasFunction = true;
    return value;
  });
  return hasFunction ? void 0 : `${key}
${JSON.stringify(shortcuts ?? {})}`;
}
var DialStoreClass = class {
  constructor() {
    this.panelOpenListeners = /* @__PURE__ */ new Set();
    this.panelOpenStates = /* @__PURE__ */ new Map();
    /** The nested folders opened or closed by hand, by panel and path. A folder
     *  unmounts when its parent closes, so its state lives here. */
    this.folderOpenStates = /* @__PURE__ */ new Map();
    this.panels = /* @__PURE__ */ new Map();
    this.lockedPaths = /* @__PURE__ */ new Map();
    /** Per panel, what a double click puts back at each path a person edited. See getStartValue. */
    this.startValues = /* @__PURE__ */ new Map();
    this.controlsByPanel = /* @__PURE__ */ new WeakMap();
    this.resetKeysByPanel = /* @__PURE__ */ new WeakMap();
    // Full control trees of panels with visibility rules; `panel.controls` holds the visible part.
    this.allControls = /* @__PURE__ */ new WeakMap();
    this.panelsSnapshot = [];
    this.standardPanelsSnapshot = [];
    this.timelinePanelsSnapshot = [];
    this.listeners = /* @__PURE__ */ new Map();
    this.globalListeners = /* @__PURE__ */ new Set();
    /** Names of the panels a timeline clip popover shows. See setPanelInPopover. */
    this.panelsInPopover = /* @__PURE__ */ new Set();
    this.snapshots = /* @__PURE__ */ new Map();
    this.actionListeners = /* @__PURE__ */ new Map();
    this.resetListeners = /* @__PURE__ */ new Map();
    /** User-write listeners by panel id, and `'*'` for every panel. */
    this.userListeners = /* @__PURE__ */ new Map();
    this.presets = /* @__PURE__ */ new Map();
    this.activePreset = /* @__PURE__ */ new Map();
    this.gradients = /* @__PURE__ */ new Map();
    this.baseValues = /* @__PURE__ */ new Map();
    this.baseNames = /* @__PURE__ */ new Map();
    this.defaultValues = /* @__PURE__ */ new Map();
    /** Host values a reset returns to, over the defaults. See setResetValues. */
    this.hostResetValues = /* @__PURE__ */ new Map();
    /** How many resets ran: a slider that sees it change springs to its new value instead of jumping. */
    this.resetCount = 0;
    this.lastResetAt = -Infinity;
    this.registrationCounts = /* @__PURE__ */ new Map();
    this.retainedPanels = /* @__PURE__ */ new Set();
    this.persistConfigs = /* @__PURE__ */ new Map();
    this.transitionPresets = [];
    this.transitionHost = null;
    this.transitionStorageLoaded = /* @__PURE__ */ new Set();
    this.copiedTransition = null;
    this.transitionListeners = /* @__PURE__ */ new Set();
    /**
     * Parsed configs per panel id, by `parsedConfigKey`. A host that swaps
     * between a few configs (layout presets) registers the same shapes again
     * and again; a parsed tree is never changed after its parse, so it can be
     * shared.
     */
    this.parsedConfigs = /* @__PURE__ */ new Map();
    /** The cache key of the config each registered panel holds. */
    this.panelConfigKeys = /* @__PURE__ */ new Map();
  }
  registerPanel(id, name, config, shortcuts, options = {}) {
    const { key, parsed: { controls, controlsByPath, defaultValues, resetKeys, conditional } } = this.parseCached(id, config, shortcuts);
    this.panelConfigKeys.set(id, key);
    if (!this.panelOpenStates.has(id) && options.defaultCollapsed !== void 0) {
      this.panelOpenStates.set(id, !options.defaultCollapsed);
    }
    const existingPanel = this.panels.get(id);
    if (existingPanel && existingPanel.kind !== options.kind) {
      console.warn(
        `[dialkit] Panel id "${id}" cannot be shared by a timeline and a standard panel; the most recent registration controls where it renders.`
      );
    }
    this.configurePanelRetention(id, options);
    this.registrationCounts.set(id, (this.registrationCounts.get(id) ?? 0) + 1);
    const persisted = this.loadPersistedPanel(id);
    const previousValues = this.panels.get(id)?.values ?? this.snapshots.get(id) ?? persisted?.values ?? {};
    const values = this.reconcileValues(defaultValues, previousValues, controlsByPath);
    const previousBaseValues = this.baseValues.get(id) ?? persisted?.baseValues ?? persisted?.values ?? {};
    const baseValues = this.reconcileValues(defaultValues, previousBaseValues, controlsByPath);
    const panel = {
      id,
      name,
      controls,
      values,
      shortcuts: shortcuts ?? {},
      kind: options.kind,
      presetsEditable: options.presetsEditable,
      presetsLockable: options.presetsLockable,
      hint: options.hint,
      folderMode: options.folderMode,
      onClose: options.onClose,
      toolbar: options.toolbar,
      group: options.group,
      groupHeader: options.groupHeader,
      beside: options.beside,
      versionPrefix: options.versionPrefix,
      presetWord: options.presetWord,
      saveLabel: options.saveLabel,
      showBasePreset: options.showBasePreset,
      presetLabel: options.presetLabel,
      presetBadge: options.presetBadge,
      onBeforePresetSwitch: options.onBeforePresetSwitch
    };
    this.panels.set(id, panel);
    this.controlsByPanel.set(panel, controlsByPath);
    this.resetKeysByPanel.set(panel, resetKeys);
    if (conditional) this.setVisibleControls(panel, controls);
    this.snapshots.set(id, { ...values });
    this.baseValues.set(id, baseValues);
    this.defaultValues.set(id, { ...defaultValues });
    const existingPresets = this.presets.get(id) ?? persisted?.presets;
    if (existingPresets) {
      this.presets.set(id, this.reconcilePresets(existingPresets, defaultValues, controlsByPath));
    }
    if (!this.activePreset.has(id) && persisted?.activePresetId !== void 0) {
      this.activePreset.set(id, persisted.activePresetId);
    }
    if (!this.baseNames.has(id) && persisted?.baseName) {
      this.baseNames.set(id, persisted.baseName);
    }
    if (!this.gradients.has(id) && persisted?.gradients) {
      this.gradients.set(id, persisted.gradients);
    }
    this.persistPanel(id);
    this.notify(id);
    this.notifyGlobal();
  }
  updatePanel(id, name, config, shortcuts, options = {}) {
    const existing = this.panels.get(id);
    if (!existing) {
      this.registerPanel(id, name, config, shortcuts, options);
      return;
    }
    const { key, parsed: { controls, controlsByPath, defaultValues, resetKeys, conditional } } = this.parseCached(id, config, shortcuts ?? existing.shortcuts);
    const unchanged = key !== void 0 && this.panelConfigKeys.get(id) === key && name === existing.name && (options.kind ?? existing.kind) === existing.kind && (options.presetsEditable ?? existing.presetsEditable) === existing.presetsEditable && (options.presetsLockable ?? existing.presetsLockable) === existing.presetsLockable && (options.hint ?? existing.hint) === existing.hint && (options.folderMode ?? existing.folderMode) === existing.folderMode && (options.onClose ?? existing.onClose) === existing.onClose && (options.toolbar ?? existing.toolbar) === existing.toolbar && (options.group ?? existing.group) === existing.group && (options.groupHeader ?? existing.groupHeader) === existing.groupHeader && (options.beside ?? existing.beside) === existing.beside && (options.versionPrefix ?? existing.versionPrefix) === existing.versionPrefix && samePresetWord(options.presetWord ?? existing.presetWord, existing.presetWord) && (options.saveLabel ?? existing.saveLabel) === existing.saveLabel && (options.showBasePreset ?? existing.showBasePreset) === existing.showBasePreset && (options.presetLabel ?? existing.presetLabel) === existing.presetLabel && (options.presetBadge ?? existing.presetBadge) === existing.presetBadge && (options.onBeforePresetSwitch ?? existing.onBeforePresetSwitch) === existing.onBeforePresetSwitch;
    this.configurePanelRetention(id, options);
    if (unchanged) {
      this.persistPanel(id);
      return;
    }
    this.panelConfigKeys.set(id, key);
    const nextValues = this.reconcileValues(defaultValues, existing.values, controlsByPath);
    const nextPanel = {
      id,
      name,
      controls,
      values: nextValues,
      shortcuts: shortcuts ?? existing.shortcuts,
      kind: options.kind ?? existing.kind,
      presetsEditable: options.presetsEditable ?? existing.presetsEditable,
      presetsLockable: options.presetsLockable ?? existing.presetsLockable,
      hint: options.hint ?? existing.hint,
      folderMode: options.folderMode ?? existing.folderMode,
      onClose: options.onClose ?? existing.onClose,
      toolbar: options.toolbar ?? existing.toolbar,
      group: options.group ?? existing.group,
      groupHeader: options.groupHeader ?? existing.groupHeader,
      beside: options.beside ?? existing.beside,
      versionPrefix: options.versionPrefix ?? existing.versionPrefix,
      presetWord: options.presetWord ?? existing.presetWord,
      saveLabel: options.saveLabel ?? existing.saveLabel,
      showBasePreset: options.showBasePreset ?? existing.showBasePreset,
      presetLabel: options.presetLabel ?? existing.presetLabel,
      presetBadge: options.presetBadge ?? existing.presetBadge,
      onBeforePresetSwitch: options.onBeforePresetSwitch ?? existing.onBeforePresetSwitch
    };
    this.panels.set(id, nextPanel);
    this.controlsByPanel.set(nextPanel, controlsByPath);
    this.resetKeysByPanel.set(nextPanel, resetKeys);
    if (conditional) this.setVisibleControls(nextPanel, controls);
    this.snapshots.set(id, { ...nextValues });
    const previousBaseValues = this.baseValues.get(id) ?? {};
    const nextBaseValues = this.reconcileValues(defaultValues, previousBaseValues, controlsByPath);
    for (const [path, value] of Object.entries(nextValues)) {
      if (path.endsWith(".__mode")) {
        nextBaseValues[path] = value;
      }
    }
    this.baseValues.set(id, nextBaseValues);
    this.dropOldStarts(id, defaultValues, nextValues);
    this.defaultValues.set(id, { ...defaultValues });
    this.presets.set(id, this.reconcilePresets(this.presets.get(id) ?? [], defaultValues, controlsByPath));
    this.persistPanel(id);
    this.notify(id);
    this.notifyGlobal();
  }
  unregisterPanel(id) {
    const nextCount = (this.registrationCounts.get(id) ?? 1) - 1;
    if (nextCount > 0) {
      this.registrationCounts.set(id, nextCount);
      return;
    }
    this.registrationCounts.delete(id);
    this.panels.delete(id);
    if (this.listeners.get(id)?.size === 0) this.listeners.delete(id);
    if (this.actionListeners.get(id)?.size === 0) this.actionListeners.delete(id);
    if (this.resetListeners.get(id)?.size === 0) this.resetListeners.delete(id);
    if (!this.retainedPanels.has(id)) {
      this.lockedPaths.delete(id);
      this.startValues.delete(id);
      this.panelOpenStates.delete(id);
      this.folderOpenStates.delete(id);
      this.snapshots.delete(id);
      this.baseValues.delete(id);
      this.baseNames.delete(id);
      this.defaultValues.delete(id);
      this.hostResetValues.delete(id);
      this.presets.delete(id);
      this.activePreset.delete(id);
      this.gradients.delete(id);
      this.persistConfigs.delete(id);
      this.parsedConfigs.delete(id);
      this.panelConfigKeys.delete(id);
    }
    this.notifyGlobal();
  }
  /** Undefined delegates the initial state to DialRoot.defaultOpen. */
  getPanelOpen(panelId) {
    return this.panelOpenStates.get(panelId);
  }
  isPanelOpen(panelId) {
    return this.panelOpenStates.get(panelId) ?? true;
  }
  togglePanelOpen(panelId) {
    this.setPanelOpen(panelId, !this.isPanelOpen(panelId));
  }
  /** Whether a nested folder starts open: as it was left, or `fallback`. */
  isFolderOpen(panelId, path, fallback) {
    return this.folderOpenStates.get(panelId)?.get(path) ?? fallback;
  }
  /** Keeps a nested folder's state for when the folder shows again. */
  rememberFolder(panelId, path, open) {
    let folders = this.folderOpenStates.get(panelId);
    if (!folders) {
      folders = /* @__PURE__ */ new Map();
      this.folderOpenStates.set(panelId, folders);
    }
    folders.set(path, open);
  }
  /** Applies a host component's own default; no-op once the panel has state. */
  initPanelOpen(panelId, open) {
    if (this.panelOpenStates.has(panelId)) return;
    this.panelOpenStates.set(panelId, open);
    this.notify(panelId);
  }
  /** Observe open requests so a containing toolkit can reveal its requested panel. */
  subscribePanelOpen(listener) {
    this.panelOpenListeners.add(listener);
    return () => {
      this.panelOpenListeners.delete(listener);
    };
  }
  setPanelOpen(panelId, open) {
    if (!this.panels.has(panelId)) return;
    if (this.panelOpenStates.get(panelId) !== open) {
      this.panelOpenStates.set(panelId, open);
      this.notify(panelId);
    }
    this.panelOpenListeners.forEach((listener) => listener(panelId, open));
  }
  updateValue(panelId, path, value, options) {
    this.updateValues(panelId, { [path]: value }, options);
  }
  /**
   * Writes values into a panel. A user write (`{ source: 'user' }`, what
   * every DialKit control passes) is also saved into the active preset, or
   * the base values, persisted, and heard by `subscribeUserChanges`. A host
   * write, the default, only changes the panel and notifies. A user write
   * leaves a locked control as it is (see `setLocked`).
   */
  updateValues(panelId, updates, options) {
    const panel = this.panels.get(panelId);
    if (!panel) return;
    const user = options?.source === "user";
    const validUpdates = {};
    const activeId = this.activePreset.get(panelId) ?? null;
    const active = activeId ? this.presets.get(panelId)?.find((preset) => preset.id === activeId) : void 0;
    const target = !user ? void 0 : activeId ? active?.locked ? void 0 : active?.values : this.baseValues.get(panelId);
    for (const [path, value] of Object.entries(updates)) {
      if (!Object.prototype.hasOwnProperty.call(panel.values, path)) {
        continue;
      }
      const control = this.controlsByPanel.get(panel)?.get(path);
      if (control?.type === "action") {
        continue;
      }
      if (user && this.isLocked(panelId, path)) continue;
      const next = control?.type === "pad" ? normalizePadValue(value, control.pad) : control?.type === "anchor" ? normalizeAnchorValue(value, control.anchor) : control?.type === "layers" ? normalizeLayersValue(value) : control?.type === "pictures" ? normalizePicturesValue(value) : control?.type === "background" ? normalizeBackgroundValue(value, panel.values[path]) : value;
      if (sameControlValue(panel.values[path], next, control) && (!target || sameControlValue(target[path], next, control))) continue;
      this.trackStart(panelId, path, user);
      panel.values[path] = next;
      validUpdates[path] = next;
      if (control?.type === "transition") {
        const mode = transitionModeFor(next);
        if (mode && panel.values[`${path}.__mode`] !== mode) {
          panel.values[`${path}.__mode`] = mode;
          validUpdates[`${path}.__mode`] = mode;
        }
      }
    }
    if (Object.keys(validUpdates).length === 0) {
      return;
    }
    if (target) Object.assign(target, validUpdates);
    this.snapshots.set(panelId, { ...panel.values });
    this.updateVisibility(panel);
    if (user) this.persistPanel(panelId);
    this.notify(panelId);
    if (user) this.notifyUserChange({ panelId, changes: validUpdates, activePresetId: activeId });
  }
  /**
   * Hear every user write to a panel, or to any panel with `'*'`: an edit a
   * person made through a control, never the app's own writes. The listener
   * runs after the panel's `subscribe` listeners, with the changed values and
   * the preset that was active when the edit was made.
   */
  subscribeUserChanges(panelId, listener) {
    let listeners = this.userListeners.get(panelId);
    if (!listeners) {
      listeners = /* @__PURE__ */ new Set();
      this.userListeners.set(panelId, listeners);
    }
    listeners.add(listener);
    return () => {
      const current2 = this.userListeners.get(panelId);
      current2?.delete(listener);
      if (current2?.size === 0) this.userListeners.delete(panelId);
    };
  }
  notifyUserChange(change) {
    this.userListeners.get(change.panelId)?.forEach((fn) => fn(change));
    this.userListeners.get("*")?.forEach((fn) => fn(change));
  }
  /**
   * Puts every value back to its default, clears the base values and the
   * active preset. With `{ source: 'user' }` (a reset a person asked for),
   * `subscribeUserChanges` hears the values it changed.
   */
  resetValues(panelId, options) {
    const panel = this.panels.get(panelId);
    const defaults = this.defaultValues.get(panelId);
    if (!panel || !defaults) return;
    this.resetCount++;
    this.lastResetAt = now();
    const previous = panel.values;
    const activePresetId = this.activePreset.get(panelId) ?? null;
    panel.values = { ...defaults };
    this.snapshots.set(panelId, { ...panel.values });
    this.updateVisibility(panel);
    this.baseValues.set(panelId, { ...defaults });
    this.activePreset.set(panelId, null);
    this.persistPanel(panelId);
    this.notify(panelId);
    if (options?.source === "user") {
      const changes = {};
      for (const [path, value] of Object.entries(panel.values)) {
        if (!sameValue(previous[path], value)) changes[path] = value;
      }
      if (Object.keys(changes).length > 0) this.notifyUserChange({ panelId, changes, activePresetId });
    }
  }
  /**
   * Restore the defaults behind a folder's reset button: every value inside a
   * `_reset` folder, nested folders included, or a spring, transition or
   * background's own value. Saves like any other edit.
   *
   * Reset listeners (see `subscribeResets`) hear the folder's path first,
   * before any value changes, so a host can start its own motion from the
   * values the reset is about to replace.
   */
  resetFolder(panelId, path, options) {
    const panel = this.panels.get(panelId);
    const keys = panel && this.resetKeysByPanel.get(panel)?.get(path);
    const targets = this.resetTargets(panelId);
    if (!keys || !targets) return;
    this.notifyReset(panelId, path);
    this.writeResetValues(panelId, keys, targets, options);
  }
  /** True when a value that `resetFolder` restores differs from its reset value, so the reset button shows. */
  isFolderChanged(panelId, path) {
    const panel = this.panels.get(panelId);
    const keys = panel && this.resetKeysByPanel.get(panel)?.get(path);
    const targets = this.resetTargets(panelId);
    if (!panel || !keys || !targets) return false;
    return this.differs(panelId, keys, panel.values, targets);
  }
  /**
   * Put the given paths back to their reset values (see `setResetValues`),
   * for a host that draws rows from several folders or panels. A path with
   * no reset value is left as it is. With `folder`, reset listeners hear
   * that folder's path first, as they do for `resetFolder`.
   */
  resetPaths(panelId, paths, options = {}) {
    const targets = this.resetTargets(panelId);
    if (!this.panels.has(panelId) || !targets) return;
    if (options.folder !== void 0) this.notifyReset(panelId, options.folder);
    this.writeResetValues(panelId, paths, targets, options);
  }
  /** True when a value at one of the paths differs from its reset value. */
  hasChanges(panelId, paths) {
    const panel = this.panels.get(panelId);
    const targets = this.resetTargets(panelId);
    if (!panel || !targets) return false;
    return this.differs(panelId, paths, panel.values, targets);
  }
  /** True when a reset would change one of the paths. A locked one stays. */
  differs(panelId, paths, values, targets) {
    return paths.some((path) => path in targets && !this.isLocked(panelId, path) && !sameValue(values[path], targets[path]));
  }
  /**
   * Locks or unlocks controls. A locked control keeps its value through every
   * edit made in the panel, a reset and the dice. The host's own writes and a
   * version switch still change it. Locks last while the panel is registered.
   */
  setLocked(panelId, paths, locked) {
    const set = this.lockedPaths.get(panelId) ?? /* @__PURE__ */ new Set();
    for (const path of paths) {
      if (locked) set.add(path);
      else set.delete(path);
    }
    this.lockedPaths.set(panelId, set);
    this.notify(panelId);
  }
  /** Whether the control at `path` is locked. A transition's mode follows its value. */
  isLocked(panelId, path) {
    const locked = this.lockedPaths.get(panelId);
    return !!locked?.size && locked.has(path.replace(/\.__mode$/, ""));
  }
  /**
   * The values a reset returns to, by path, when they are not the config's
   * defaults: for example when the host passes saved values as defaults, so
   * a panel opens on them, but a reset goes back to its own defaults. Each
   * call replaces the last. Once set, `resetFolder` and `isFolderChanged`
   * use only these paths: a path left out is one no reset returns to a
   * default. List `<path>.__mode` to reset a transition's mode too.
   */
  setResetValues(panelId, values) {
    const previous = this.hostResetValues.get(panelId);
    if (previous && sameValue(previous, values)) return;
    this.hostResetValues.set(panelId, { ...values });
    const panel = this.panels.get(panelId);
    if (!panel) return;
    this.snapshots.set(panelId, { ...panel.values });
    this.notify(panelId);
  }
  /** The value each path resets to: the values from `setResetValues`, else the defaults. */
  getResetValues(panelId) {
    return this.resetTargets(panelId) ?? EMPTY_VALUES;
  }
  /** The value a reset puts at `path`, or undefined when no reset changes it. */
  getResetValue(panelId, path) {
    return this.resetTargets(panelId)?.[path];
  }
  /**
   * The value a double click on a slider puts back: its reset value. A control
   * with none (see `setResetValues`) goes back to its starting value, the last
   * one that did not come from a person's edit. An app can pass its saved values
   * as the config's defaults, so the default of an edited control is the one
   * from before the edit.
   */
  getStartValue(panelId, path) {
    const host = this.hostResetValues.get(panelId);
    if (host && path in host) return host[path];
    const starts = this.startValues.get(panelId);
    if (starts && path in starts) return starts[path];
    return (host ? this.panels.get(panelId)?.values : this.defaultValues.get(panelId))?.[path];
  }
  /** Called before a write: a person's first edit keeps the start, the app's own write makes a new one. */
  trackStart(panelId, path, user) {
    const starts = this.startValues.get(panelId) ?? {};
    if (!user) delete starts[path];
    else if (!(path in starts)) {
      const start = this.getStartValue(panelId, path);
      if (start !== void 0) starts[path] = start;
    }
    this.startValues.set(panelId, starts);
  }
  /** A default that changes to anything but the value shown is a new one, not a saved edit. It may leave out a field, as a timeline keeps a curve's length apart. */
  dropOldStarts(panelId, defaults, values) {
    const starts = this.startValues.get(panelId);
    const previous = this.defaultValues.get(panelId);
    if (!starts || !previous) return;
    for (const path of Object.keys(starts)) {
      if (!sameValue(defaults[path], previous[path]) && !holdsValue(values[path], defaults[path])) delete starts[path];
    }
  }
  /**
   * Counts the resets so far. A value that changes right after a new count
   * came from a reset, so a control can animate it; other outside changes,
   * like timeline playback, keep following the value at once.
   */
  getResetCount() {
    return this.resetCount;
  }
  /** When the last reset ran, in `performance.now()` time. */
  getLastResetAt() {
    return this.lastResetAt;
  }
  resetTargets(panelId) {
    return this.hostResetValues.get(panelId) ?? this.defaultValues.get(panelId);
  }
  /** Writes the reset value of each listed path that has one, and counts the reset. */
  writeResetValues(panelId, paths, targets, options) {
    this.resetCount++;
    this.lastResetAt = now();
    const updates = {};
    for (const path of paths) {
      if (path in targets && !this.isLocked(panelId, path)) updates[path] = targets[path];
    }
    this.updateValues(panelId, updates, options?.source ? { source: options.source } : void 0);
  }
  updateSpringMode(panelId, path, mode) {
    this.updateTransitionMode(panelId, path, mode);
  }
  getSpringMode(panelId, path) {
    const mode = this.getTransitionMode(panelId, path);
    if (mode === "easing") return "simple";
    return mode;
  }
  updateTransitionMode(panelId, path, mode) {
    const panel = this.panels.get(panelId);
    if (!panel) return;
    if (panel.values[`${path}.__mode`] === mode) return;
    panel.values[`${path}.__mode`] = mode;
    this.snapshots.set(panelId, { ...panel.values });
    this.persistPanel(panelId);
    this.notify(panelId);
  }
  getTransitionMode(panelId, path) {
    const panel = this.panels.get(panelId);
    if (!panel) return "simple";
    return panel.values[`${path}.__mode`] || "simple";
  }
  getValue(panelId, path) {
    const panel = this.panels.get(panelId);
    return panel?.values[path];
  }
  getValues(panelId) {
    return this.snapshots.get(panelId) ?? EMPTY_VALUES;
  }
  getDefaultValues(panelId) {
    return this.defaultValues.get(panelId) ?? EMPTY_VALUES;
  }
  getPanels(kind) {
    if (kind === "panel") return this.standardPanelsSnapshot;
    if (kind === "timeline") return this.timelinePanelsSnapshot;
    return this.panelsSnapshot;
  }
  getPanel(id) {
    return this.panels.get(id);
  }
  /** Looks up a control by path, including one its visibility rule hides. */
  getControl(panelId, path) {
    const panel = this.panels.get(panelId);
    return panel ? this.controlsByPanel.get(panel)?.get(path) : void 0;
  }
  subscribe(panelId, listener) {
    if (!this.listeners.has(panelId)) {
      this.listeners.set(panelId, /* @__PURE__ */ new Set());
    }
    this.listeners.get(panelId).add(listener);
    return () => {
      const listeners = this.listeners.get(panelId);
      listeners?.delete(listener);
      if (listeners?.size === 0 && !this.panels.has(panelId)) {
        this.listeners.delete(panelId);
      }
    };
  }
  subscribeGlobal(listener) {
    this.globalListeners.add(listener);
    return () => this.globalListeners.delete(listener);
  }
  /**
   * Shows or hides a panel, by name, in a timeline clip popover (`panel` on
   * a clip). DialRoot leaves the panel out while a popover shows it.
   */
  setPanelInPopover(name, shown) {
    if (this.panelsInPopover.has(name) === shown) return;
    if (shown) this.panelsInPopover.add(name);
    else this.panelsInPopover.delete(name);
    this.notifyGlobal();
  }
  isPanelInPopover(name) {
    return this.panelsInPopover.has(name);
  }
  subscribeActions(panelId, listener) {
    if (!this.actionListeners.has(panelId)) {
      this.actionListeners.set(panelId, /* @__PURE__ */ new Set());
    }
    this.actionListeners.get(panelId).add(listener);
    return () => {
      const listeners = this.actionListeners.get(panelId);
      listeners?.delete(listener);
      if (listeners?.size === 0 && !this.panels.has(panelId)) {
        this.actionListeners.delete(panelId);
      }
    };
  }
  triggerAction(panelId, path) {
    this.actionListeners.get(panelId)?.forEach((fn) => fn(path));
  }
  /**
   * Hear each folder reset of a panel, with the path of the folder (or the
   * spring, transition or background) being reset. The listener runs before
   * the reset writes its values, so the values it reads are still the old ones.
   */
  subscribeResets(panelId, listener) {
    if (!this.resetListeners.has(panelId)) {
      this.resetListeners.set(panelId, /* @__PURE__ */ new Set());
    }
    this.resetListeners.get(panelId).add(listener);
    return () => {
      const listeners = this.resetListeners.get(panelId);
      listeners?.delete(listener);
      if (listeners?.size === 0 && !this.panels.has(panelId)) {
        this.resetListeners.delete(panelId);
      }
    };
  }
  notifyReset(panelId, folderPath) {
    this.resetListeners.get(panelId)?.forEach((fn) => fn(folderPath));
  }
  /**
   * Saves the current values as the next numbered version: "V2", "V3"…, or under its own
   * `prefix` ("Sequence 2" in a timeline), else the panel's `versionPrefix` ("Version 2").
   * Older saves used "Version N"; both count toward the next V.
   */
  saveNewPreset(panelId, prefix = this.panels.get(panelId)?.versionPrefix) {
    const pattern = prefix ? new RegExp(`^${prefix} (\\d+)$`) : /^(?:V|Version )(\d+)$/;
    const highest = this.getPresets(panelId).reduce((max, preset) => {
      const match = pattern.exec(preset.name);
      return match ? Math.max(max, Number(match[1])) : max;
    }, 1);
    return this.savePreset(panelId, prefix ? `${prefix} ${highest + 1}` : `V${highest + 1}`);
  }
  savePreset(panelId, name) {
    const panel = this.panels.get(panelId);
    if (!panel) throw new Error(`Panel ${panelId} not found`);
    const id = `preset-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const preset = {
      id,
      name,
      values: { ...panel.values }
    };
    const existing = this.presets.get(panelId) ?? [];
    this.presets.set(panelId, [...existing, preset]);
    this.activePreset.set(panelId, id);
    this.snapshots.set(panelId, { ...panel.values });
    this.persistPanel(panelId);
    this.notify(panelId);
    return id;
  }
  loadPreset(panelId, presetId) {
    const panel = this.panels.get(panelId);
    if (!panel) return;
    const presets = this.presets.get(panelId) ?? [];
    const preset = presets.find((p) => p.id === presetId);
    if (!preset) return;
    if (this.activePreset.get(panelId) !== presetId) this.startValues.delete(panelId);
    panel.values = { ...preset.values };
    this.snapshots.set(panelId, { ...panel.values });
    this.updateVisibility(panel);
    this.activePreset.set(panelId, presetId);
    this.persistPanel(panelId);
    this.notify(panelId);
  }
  deletePreset(panelId, presetId) {
    const presets = this.presets.get(panelId) ?? [];
    if (presets.find((p) => p.id === presetId)?.locked) return;
    this.presets.set(panelId, presets.filter((p) => p.id !== presetId));
    if (this.activePreset.get(panelId) === presetId) {
      this.activePreset.set(panelId, null);
    }
    const panel = this.panels.get(panelId);
    if (panel) {
      this.snapshots.set(panelId, { ...panel.values });
    }
    this.persistPanel(panelId);
    this.notify(panelId);
  }
  /** Rename a saved version. A null presetId renames the base version. */
  renamePreset(panelId, presetId, name) {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (presetId === null) {
      this.baseNames.set(panelId, trimmed);
    } else {
      const presets = this.presets.get(panelId) ?? [];
      if (!presets.some((p) => p.id === presetId)) return;
      this.presets.set(panelId, presets.map((p) => p.id === presetId ? { ...p, name: trimmed } : p));
    }
    const panel = this.panels.get(panelId);
    if (panel) this.snapshots.set(panelId, { ...panel.values });
    this.persistPanel(panelId);
    this.notify(panelId);
  }
  /** Where a panel's saved versions persist, if they do. */
  getPresetStorage(panelId) {
    const config = this.persistConfigs.get(panelId);
    return config?.presets ? { key: config.key, storage: config.storage } : null;
  }
  /** Display name of the base version (the values before any saved preset): "V1", or "<versionPrefix> 1". */
  getBaseName(panelId) {
    const prefix = this.panels.get(panelId)?.versionPrefix;
    return this.baseNames.get(panelId) ?? (prefix ? `${prefix} 1` : "V1");
  }
  setPresetLocked(panelId, presetId, locked) {
    const presets = this.presets.get(panelId) ?? [];
    const preset = presets.find((p) => p.id === presetId);
    if (!preset || !!preset.locked === locked) return;
    this.setPresets(panelId, presets.map((p) => p.id === presetId ? { ...p, locked } : p));
  }
  reorderPresets(panelId, presetIds) {
    const presets = this.presets.get(panelId) ?? [];
    const rank = new Map(presetIds.map((id, index) => [id, index]));
    const ordered = presets.map((preset, index) => ({ preset, rank: rank.get(preset.id) ?? presetIds.length + index })).sort((a, b) => a.rank - b.rank).map(({ preset }) => preset);
    if (ordered.every((preset, index) => preset === presets[index])) return;
    this.setPresets(panelId, ordered);
  }
  getPresets(panelId) {
    return this.presets.get(panelId) ?? [];
  }
  /** Saved gradients belong to the panel, and persist with it when it opts in. */
  saveGradient(panelId, gradient) {
    const id = `gradient-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    this.gradients.set(panelId, [...this.getSavedGradients(panelId), { id, gradient: cloneGradient(gradient) }]);
    this.persistPanel(panelId);
    this.notify(panelId);
    return id;
  }
  deleteGradient(panelId, gradientId) {
    const gradients = this.getSavedGradients(panelId);
    if (!gradients.some((saved) => saved.id === gradientId)) return;
    this.gradients.set(panelId, gradients.filter((saved) => saved.id !== gradientId));
    this.persistPanel(panelId);
    this.notify(panelId);
  }
  getSavedGradients(panelId) {
    return this.gradients.get(panelId) ?? [];
  }
  /** Whether the version menu may rename, lock, delete and reorder versions. See `presetsEditable`. */
  isPresetsEditable(panelId) {
    return this.panels.get(panelId)?.presetsEditable ?? true;
  }
  /** Whether the version menu shows lock buttons: only on an editable menu. See `presetsLockable`. */
  isPresetsLockable(panelId) {
    return this.isPresetsEditable(panelId) && (this.panels.get(panelId)?.presetsLockable ?? true);
  }
  getActivePresetId(panelId) {
    return this.activePreset.get(panelId) ?? null;
  }
  /** What the panel's version UI calls a version (`presetWord`), else `fallback`. */
  getPresetWord(panelId, fallback = DEFAULT_PRESET_WORD) {
    return this.panels.get(panelId)?.presetWord ?? fallback;
  }
  /** The save button's text the panel sets (`saveLabel`), if it sets one. */
  getSaveLabel(panelId) {
    return this.panels.get(panelId)?.saveLabel;
  }
  /** Whether DialKit lists the base version with the saved ones. See `showBasePreset`. */
  showsBasePreset(panelId) {
    return this.panels.get(panelId)?.showBasePreset ?? true;
  }
  /** Whether the panel draws its versions under labels of its own (`presetLabel`). */
  hasPresetLabel(panelId) {
    return !!this.panels.get(panelId)?.presetLabel;
  }
  /** The label drawn for a saved version at `index` among the saved ones: its name, unless `presetLabel` gives another. */
  getPresetLabel(panelId, preset, index) {
    const label = this.panels.get(panelId)?.presetLabel;
    return label ? label({ id: preset.id, name: preset.name }, index) : preset.name;
  }
  /** The mark on a version's picture (`presetBadge`), or null. */
  getPresetBadge(panelId, presetId) {
    return this.panels.get(panelId)?.presetBadge?.(presetId) || null;
  }
  /**
   * Draws the panel's versions again, for a host whose `presetLabel` or
   * `presetBadge` now returns something else. The versions do not change.
   */
  refreshPresetDisplay(panelId) {
    if (!this.panels.has(panelId)) return;
    this.presets.set(panelId, [...this.getPresets(panelId)]);
    this.notify(panelId);
  }
  /**
   * Whether a click may switch to a version (a saved one's id, or null for
   * the base version): the answer of `onBeforePresetSwitch`. Without one,
   * or for the version already shown, it is true at once, so the switch
   * happens in the same click.
   */
  confirmPresetSwitch(panelId, presetId) {
    const ask = this.panels.get(panelId)?.onBeforePresetSwitch;
    if (!ask || presetId === this.getActivePresetId(panelId)) return true;
    return ask(presetId ?? "base");
  }
  /**
   * Switches to a version (null for the base version) once
   * `confirmPresetSwitch` allows it. Resolves with whether it switched; with
   * no question to ask, it switches before returning.
   */
  switchPresetFromClick(panelId, presetId, load = () => this.selectPreset(panelId, presetId)) {
    const allowed = this.confirmPresetSwitch(panelId, presetId);
    if (allowed === true) {
      load();
      return true;
    }
    if (allowed === false) return false;
    return allowed.then((ok) => {
      if (ok) load();
      return ok;
    }, () => false);
  }
  /** Loads a saved version, or the base version for null. */
  selectPreset(panelId, presetId) {
    if (presetId) this.loadPreset(panelId, presetId);
    else this.clearActivePreset(panelId);
  }
  /**
   * Renames a saved version from a field that showed its label: with a
   * `presetLabel`, a label left as it showed keeps the stored name.
   */
  renamePresetFromLabel(panelId, presetId, name) {
    const presets = this.getPresets(panelId);
    const index = presets.findIndex((preset) => preset.id === presetId);
    if (index >= 0 && this.hasPresetLabel(panelId) && name.trim() === this.getPresetLabel(panelId, presets[index], index)) return;
    this.renamePreset(panelId, presetId, name);
  }
  clearActivePreset(panelId) {
    const panel = this.panels.get(panelId);
    const base = this.baseValues.get(panelId);
    if (panel && base) {
      panel.values = { ...base };
      this.snapshots.set(panelId, { ...panel.values });
      this.updateVisibility(panel);
    }
    this.activePreset.set(panelId, null);
    this.persistPanel(panelId);
    this.notify(panelId);
  }
  /** Saved curves and springs, shared by every transition control. */
  getTransitionPresets() {
    return this.transitionPresets;
  }
  /** The built-in curves (Easing) or springs (Time and Physics) for a mode, each with a short description of how it moves. */
  getDefaultTransitionPresets(mode) {
    return defaultTransitionPresets(mode);
  }
  /** Saves a transition for its mode as "Custom N" and returns the new preset's id. */
  saveTransitionPreset(value, mode) {
    const presets = this.getTransitionPresets();
    const id = `transition-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    this.setTransitionPresets([...presets, { id, name: nextTransitionPresetName(presets, mode), mode, value: copyTransitionValue(value) }]);
    return id;
  }
  deleteTransitionPreset(id) {
    this.setTransitionPresets(this.getTransitionPresets().filter((preset) => preset.id !== id));
  }
  setTransitionHost(host) {
    this.transitionHost = host;
  }
  getTransitionHost() {
    return this.transitionHost;
  }
  /**
   * What the control's save button runs. With a host, the host saves the
   * transition as "Custom N" and the list gains what it returns; a rejection
   * reaches the caller and changes nothing. Without one, it saves locally.
   * Resolves to the saved transition's id.
   */
  async requestSaveTransitionPreset(value, mode) {
    const host = this.transitionHost;
    if (!host) return this.saveTransitionPreset(value, mode);
    const saved = await host.saveTransition({
      name: nextTransitionPresetName(this.getTransitionPresets(), mode),
      mode,
      value: copyTransitionValue(value)
    });
    const presets = this.getTransitionPresets();
    if (isStoredTransitionPreset(saved) && !presets.some((preset) => preset.id === saved.id)) {
      this.setTransitionPresets([...presets, { ...saved, value: copyTransitionValue(saved.value) }]);
    }
    return saved.id;
  }
  /** What the control's delete button runs: the host deletes first, then the list drops it. */
  async requestDeleteTransitionPreset(id) {
    await this.transitionHost?.deleteTransition(id);
    this.deleteTransitionPreset(id);
  }
  /**
   * Replaces every saved transition, for a host that keeps them elsewhere (a server, an account).
   * Entries without every value their mode edits are dropped. Listeners are notified, and the list
   * is written to every storage a persisted panel uses.
   */
  replaceTransitionPresets(presets) {
    this.setTransitionPresets(presets.filter(isStoredTransitionPreset).map((preset) => ({ ...preset, value: copyTransitionValue(preset.value) })));
  }
  copyTransition(value, mode) {
    this.copiedTransition = { value: copyTransitionValue(value), mode };
    this.notifyTransitions();
  }
  /** A copy of the copied transition, so applying it never changes what was copied. */
  getCopiedTransition() {
    return this.copiedTransition && { value: copyTransitionValue(this.copiedTransition.value), mode: this.copiedTransition.mode };
  }
  clearCopiedTransition() {
    if (!this.copiedTransition) return;
    this.copiedTransition = null;
    this.notifyTransitions();
  }
  /** Notifies when saved transitions or the copied transition change. */
  subscribeTransitions(listener) {
    this.transitionListeners.add(listener);
    return () => this.transitionListeners.delete(listener);
  }
  resolveShortcutTarget(key, modifier) {
    for (const panel of this.panels.values()) {
      for (const [path, shortcut] of Object.entries(panel.shortcuts)) {
        if (!shortcut.key) continue;
        if (shortcut.key.toLowerCase() !== key.toLowerCase()) continue;
        const scMod = shortcut.modifier ?? void 0;
        if (scMod !== modifier) continue;
        const control = this.controlsByPanel.get(panel)?.get(path);
        if (control && this.isShown(panel, path)) {
          return { panelId: panel.id, path, control };
        }
      }
    }
    return null;
  }
  resolveScrollOnlyTargets() {
    const results = [];
    for (const panel of this.panels.values()) {
      for (const [path, shortcut] of Object.entries(panel.shortcuts)) {
        if ((shortcut.interaction ?? "scroll") !== "scroll-only") continue;
        const control = this.controlsByPanel.get(panel)?.get(path);
        if (control && this.isShown(panel, path)) {
          results.push({ panelId: panel.id, path, control, shortcut });
        }
      }
    }
    return results;
  }
  configurePanelRetention(id, options) {
    if (options.retainOnUnmount) {
      this.retainedPanels.add(id);
    }
    const persistConfig = this.normalizePersistConfig(id, options.persist);
    if (persistConfig) {
      this.persistConfigs.set(id, persistConfig);
      this.retainedPanels.add(id);
      if (persistConfig.presets) this.loadTransitionPresets(persistConfig.storage);
    } else if (options.persist === false) {
      this.persistConfigs.delete(id);
    }
  }
  reconcileValues(defaultValues, previousValues, controlsByPath) {
    const nextValues = {};
    for (const [path, defaultValue] of Object.entries(defaultValues)) {
      if (path.endsWith(".__mode")) {
        const transitionPath = path.slice(0, -".__mode".length);
        const transitionControl = controlsByPath.get(transitionPath);
        const mode = previousValues[path];
        nextValues[path] = transitionControl?.type === "transition" && (mode === "easing" || mode === "simple" || mode === "advanced") ? mode : defaultValue;
        continue;
      }
      nextValues[path] = this.normalizePreservedValue(
        previousValues[path],
        defaultValue,
        controlsByPath.get(path)
      );
    }
    return nextValues;
  }
  setPresets(panelId, presets) {
    this.presets.set(panelId, presets);
    const panel = this.panels.get(panelId);
    if (panel) {
      this.snapshots.set(panelId, { ...panel.values });
    }
    this.persistPanel(panelId);
    this.notify(panelId);
  }
  reconcilePresets(presets, defaultValues, controlsByPath) {
    return presets.map((preset) => ({
      ...preset,
      values: this.reconcileValues(defaultValues, preset.values, controlsByPath)
    }));
  }
  normalizePersistConfig(id, persist) {
    if (!persist) return null;
    const options = typeof persist === "object" ? persist : {};
    return {
      key: options.key ?? `dialkit:${id}`,
      storage: options.storage ?? "localStorage",
      presets: options.presets ?? true
    };
  }
  loadPersistedPanel(id) {
    const config = this.persistConfigs.get(id);
    if (!config) return null;
    const storage = this.getStorage(config.storage);
    if (!storage) return null;
    try {
      const raw = storage.getItem(config.key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!isRecord4(parsed) || parsed.version !== 1) return null;
      const values = isRecord4(parsed.values) ? parsed.values : void 0;
      const presets = config.presets && Array.isArray(parsed.presets) ? parsed.presets.filter((preset) => isRecord4(preset) && typeof preset.id === "string" && typeof preset.name === "string" && isRecord4(preset.values)) : [];
      const gradients = Array.isArray(parsed.gradients) ? parsed.gradients.filter((saved) => isRecord4(saved) && typeof saved.id === "string" && isRecord4(saved.gradient)).map((saved) => ({ id: saved.id, gradient: normalizeGradient(saved.gradient) })) : void 0;
      return {
        version: 1,
        values,
        baseValues: config.presets && isRecord4(parsed.baseValues) ? parsed.baseValues : values,
        presets,
        activePresetId: presets.some((preset) => preset.id === parsed.activePresetId) ? parsed.activePresetId : null,
        baseName: config.presets && typeof parsed.baseName === "string" ? parsed.baseName : void 0,
        gradients
      };
    } catch {
      return null;
    }
  }
  persistPanel(id) {
    const config = this.persistConfigs.get(id);
    if (!config) return;
    const storage = this.getStorage(config.storage);
    if (!storage) return;
    const values = this.snapshots.get(id) ?? this.panels.get(id)?.values;
    if (!values) return;
    const state4 = { version: 1, values };
    if (config.presets) {
      state4.baseValues = this.baseValues.get(id) ?? values;
      state4.presets = this.presets.get(id) ?? [];
      state4.activePresetId = this.activePreset.get(id) ?? null;
      const baseName = this.baseNames.get(id);
      if (baseName) state4.baseName = baseName;
    }
    const gradients = this.gradients.get(id);
    if (gradients?.length) state4.gradients = gradients;
    try {
      storage.setItem(config.key, JSON.stringify(state4));
    } catch {
    }
  }
  getStorage(kind) {
    if (typeof globalThis === "undefined" || !("window" in globalThis)) {
      return null;
    }
    try {
      return kind === "sessionStorage" ? globalThis.window?.sessionStorage ?? null : globalThis.window?.localStorage ?? null;
    } catch {
      return null;
    }
  }
  setTransitionPresets(presets) {
    this.transitionPresets = presets;
    this.transitionStorageKinds().forEach((kind) => this.persistTransitionPresets(kind));
    this.notifyTransitions();
  }
  /** Saved transitions follow panel persistence: they are stored wherever a panel persists its presets. */
  transitionStorageKinds() {
    const kinds = /* @__PURE__ */ new Set();
    this.persistConfigs.forEach((config) => {
      if (config.presets) kinds.add(config.storage);
    });
    return kinds;
  }
  /** Merges the transitions saved in a storage the first time a persisted panel uses it. */
  loadTransitionPresets(kind) {
    if (this.transitionStorageLoaded.has(kind)) return;
    const storage = this.getStorage(kind);
    if (!storage) return;
    this.transitionStorageLoaded.add(kind);
    let stored = [];
    try {
      const parsed = JSON.parse(storage.getItem(TRANSITION_PRESETS_KEY) ?? "null");
      if (isRecord4(parsed) && parsed.version === 1 && Array.isArray(parsed.presets)) {
        stored = parsed.presets.filter(isStoredTransitionPreset);
      }
    } catch {
    }
    const known = new Set(this.transitionPresets.map((preset) => preset.id));
    const added = [];
    let renamed = false;
    stored.forEach((preset) => {
      if (known.has(preset.id)) return;
      known.add(preset.id);
      const presets = [...added, ...this.transitionPresets];
      const taken = presets.some((other) => other.mode === preset.mode && other.name === preset.name);
      added.push(taken ? { ...preset, name: nextTransitionPresetName(presets, preset.mode) } : preset);
      renamed || (renamed = taken);
    });
    if (added.length) {
      this.transitionPresets = [...added, ...this.transitionPresets];
      this.notifyTransitions();
    }
    if (renamed || added.length < this.transitionPresets.length) this.persistTransitionPresets(kind);
  }
  persistTransitionPresets(kind) {
    try {
      this.getStorage(kind)?.setItem(TRANSITION_PRESETS_KEY, JSON.stringify({ version: 1, presets: this.transitionPresets }));
    } catch {
    }
  }
  notifyTransitions() {
    this.transitionListeners.forEach((fn) => fn());
  }
  /** Keeps the full tree aside and shows the controls whose rules hold. */
  setVisibleControls(panel, controls) {
    this.allControls.set(panel, controls);
    panel.controls = filterVisibleControls(controls, panel.values);
  }
  /** Re-applies visibility rules after a write. `getPanels()` snapshots are cached, so a changed tree refreshes them too. */
  updateVisibility(panel) {
    const all = this.allControls.get(panel);
    if (!all) return;
    const controls = filterVisibleControls(all, panel.values);
    if (sameControls(controls, panel.controls)) return;
    panel.controls = controls;
    this.notifyGlobal();
  }
  /** Hidden controls ignore shortcuts. */
  isShown(panel, path) {
    return !this.allControls.has(panel) || hasControlPath(panel.controls, path);
  }
  notify(panelId) {
    this.listeners.get(panelId)?.forEach((fn) => fn());
  }
  notifyGlobal() {
    this.panelsSnapshot = Array.from(this.panels.values());
    this.standardPanelsSnapshot = this.panelsSnapshot.filter((panel) => panel.kind !== "timeline");
    this.timelinePanelsSnapshot = this.panelsSnapshot.filter((panel) => panel.kind === "timeline");
    this.globalListeners.forEach((fn) => fn());
  }
  /**
   * Parses through the panel's cache. The result is stored only after a
   * parse succeeds, so an invalid config still throws before the store
   * changes.
   */
  parseCached(id, config, shortcuts) {
    const key = parsedConfigKey(config, shortcuts);
    if (key === void 0) return { key, parsed: this.parseConfig(id, config, shortcuts) };
    let cache = this.parsedConfigs.get(id);
    const hit = cache?.get(key);
    if (cache && hit) {
      cache.delete(key);
      cache.set(key, hit);
      return { key, parsed: hit };
    }
    const parsed = this.parseConfig(id, config, shortcuts);
    if (!cache) {
      cache = /* @__PURE__ */ new Map();
      this.parsedConfigs.set(id, cache);
    }
    cache.set(key, parsed);
    if (cache.size > PARSED_CONFIG_CACHE_LIMIT) {
      const oldest = cache.keys().next().value;
      if (oldest !== void 0) cache.delete(oldest);
    }
    return { key, parsed };
  }
  /** Compile controls, defaults, and the lookup index in one walk. */
  parseConfig(panelId, config, shortcuts) {
    const defaultValues = {};
    const modes = {};
    const controlsByPath = /* @__PURE__ */ new Map();
    const rules = [];
    const visit = (config2, prefix) => {
      const controls2 = [];
      const hints = config2._hints;
      const labels = config2._labels;
      for (const [key, rawValue] of Object.entries(config2)) {
        if (isFolderMetaKey(key)) continue;
        const value = unwrapVisibility(rawValue);
        const path = prefix ? `${prefix}.${key}` : key;
        const ownLabel = labels?.[key];
        const label = typeof ownLabel === "string" && ownLabel ? ownLabel : formatLabel(key);
        const shortcut = shortcuts?.[path];
        let control;
        if (Array.isArray(value) && value.length <= 5 && typeof value[0] === "number") {
          control = {
            type: "slider",
            path,
            label,
            min: value[1],
            max: value[2],
            step: value[3] ?? inferStep(value[1], value[2]),
            unit: value[4],
            shortcut
          };
        } else if (typeof value === "number") {
          const { min, max, step } = this.inferRange(value);
          control = { type: "slider", path, label, min, max, step, shortcut };
        } else if (typeof value === "boolean") {
          control = { type: "toggle", path, label, shortcut };
        } else if (isSpringConfigValue(value) || isEasingConfigValue(value)) {
          control = { type: "transition", path, label, reset: true };
        } else if (isActionConfigValue(value)) {
          control = { type: "action", path, label: value.label || label };
        } else if (isSelectConfigValue(value)) {
          control = value.multiple ? { type: "select", path, label, options: value.options, display: value.display, multiple: true } : { type: "select", path, label, options: value.options, display: value.display, hideLabel: value.hideLabel, ...value.add ? { add: value.add } : {} };
          if (!value.multiple && value.tilesReversedWhen) {
            control.tilesReversed = { when: value.tilesReversedWhen, options: value.options.map(reverseTiles) };
            rules.push([path, value.tilesReversedWhen]);
          }
        } else if (isColorConfigValue(value)) {
          control = { type: "color", path, label };
        } else if (isImageConfigValue(value)) {
          control = { type: "image", path, label, options: value.options };
        } else if (isTextConfigValue(value)) {
          control = { type: "text", path, label, placeholder: value.placeholder };
        } else if (isPadConfigValue(value)) {
          control = { type: "pad", path, label, pad: value };
        } else if (isLayersConfigValue(value)) {
          control = { type: "layers", path, label, layers: { ...value, default: normalizeLayersValue(value.default) } };
        } else if (isPicturesConfigValue(value)) {
          control = { type: "pictures", path, label, pictures: { ...value, families: normalizePictureFamilies(value.families), default: normalizePicturesValue(value.default) } };
        } else if (isAnchorConfigValue(value)) {
          control = { type: "anchor", path, label, anchor: value };
        } else if (isBackgroundConfigValue(value)) {
          control = { type: "background", path, label, background: value, reset: true };
        } else if (typeof value === "string") {
          if (parseColor(value) && value !== "transparent") {
            control = { type: "color", path, label };
          } else {
            control = { type: "text", path, label };
          }
        } else if (typeof value === "object" && value !== null) {
          const folderConfig = value;
          const defaultOpen = "_collapsed" in folderConfig ? !folderConfig._collapsed : true;
          const children = visit(folderConfig, path);
          control = {
            type: "folder",
            path,
            label,
            defaultOpen,
            reset: folderConfig._reset === true,
            children,
            ...folderConfig._dice === false && { dice: false }
          };
          const padGroup = padGroupConfigOf(folderConfig._pad);
          if (padGroup) {
            if (children.filter((child) => child.type === "slider").length >= 2) {
              control.padGroup = padGroup;
            } else {
              console.warn(`[dialkit] "${path}" sets _pad but needs two numbers; showing it as a folder.`);
            }
          }
          if (folderConfig._row === true) {
            control.row = {};
            const inlineLabels = inlineLabelsOf(folderConfig._inlineLabels);
            if (inlineLabels) control.inlineLabels = inlineLabels;
          }
          const trackball = fieldsConfigOf(folderConfig._trackball);
          if (trackball) {
            if (canShowTrackball(children)) {
              control.trackball = true;
              applyFieldFormat(control, trackball);
              if (trackball.turns) control.turns = trackball.turns;
            } else {
              console.warn(`[dialkit] "${path}" sets _trackball but needs two or three numbers and nothing else; showing it as a folder.`);
            }
          }
          const fields = fieldsConfigOf(folderConfig._fields);
          if (fields) {
            if (canShowFields(children)) {
              control.fields = true;
              applyFieldFormat(control, fields);
            } else {
              console.warn(`[dialkit] "${path}" sets _fields but needs two to four numbers and at most one boolean; showing it as a folder.`);
            }
          }
        }
        if (!control) continue;
        if (isVisibilityWrapper(rawValue)) {
          control.visibleWhen = rawValue.visibleWhen;
          rules.push([path, rawValue.visibleWhen]);
        }
        const hint2 = hints?.[key];
        if (typeof hint2 === "string" && hint2) control.hint = hint2;
        controls2.push(control);
        controlsByPath.set(path, control);
        if (control.type === "folder") continue;
        defaultValues[path] = configDefaultValue(value);
        if (isEasingConfigValue(value)) {
          modes[`${path}.__mode`] = "easing";
        } else if (isSpringConfigValue(value)) {
          const hasPhysics = value.stiffness !== void 0 || value.damping !== void 0 || value.mass !== void 0;
          const hasTime = value.visualDuration !== void 0 || value.bounce !== void 0;
          modes[`${path}.__mode`] = hasPhysics && !hasTime ? "advanced" : "simple";
        }
      }
      return controls2;
    };
    const controls = visit(config, "");
    Object.assign(defaultValues, modes);
    const resetKeys = /* @__PURE__ */ new Map();
    for (const control of controlsByPath.values()) {
      if (!control.reset) continue;
      const prefix = `${control.path}.`;
      resetKeys.set(control.path, Object.keys(defaultValues).filter((key) => key === control.path || key.startsWith(prefix)));
    }
    for (const [path, rule] of rules) {
      if (!(rule.field in defaultValues)) {
        console.warn(`[dialkit] "${path}" in panel "${panelId}" depends on "${rule.field}", which is not a control in that panel.`);
      }
    }
    return { controls, defaultValues, controlsByPath, resetKeys, conditional: rules.length > 0 };
  }
  inferRange(value) {
    if (value >= 0 && value <= 1) {
      return { min: 0, max: 1, step: 0.01 };
    } else if (value >= 0 && value <= 10) {
      return { min: 0, max: value * 3 || 10, step: 0.1 };
    } else if (value >= 0 && value <= 100) {
      return { min: 0, max: value * 3 || 100, step: 1 };
    } else if (value >= 0) {
      return { min: 0, max: value * 3 || 1e3, step: 10 };
    } else {
      return { min: value * 3, max: -value * 3, step: 1 };
    }
  }
  normalizePreservedValue(existingValue, defaultValue, control) {
    if (existingValue === void 0 || !control) {
      return defaultValue;
    }
    switch (control.type) {
      case "slider": {
        if (typeof existingValue !== "number" || !Number.isFinite(existingValue) || typeof defaultValue !== "number") {
          return defaultValue;
        }
        const min = control.min ?? Number.NEGATIVE_INFINITY;
        const max = control.max ?? Number.POSITIVE_INFINITY;
        const clamped = Math.min(max, Math.max(min, existingValue));
        if (typeof control.step !== "number" || control.step <= 0) {
          return clamped;
        }
        return roundValue(clamped, control.step, min, max);
      }
      case "toggle":
        return typeof existingValue === "boolean" ? existingValue : defaultValue;
      case "pad":
        return normalizePadValue(existingValue, control.pad);
      case "anchor":
        return normalizeAnchorValue(existingValue, control.anchor);
      case "layers":
        return normalizeLayersValue(existingValue, control.layers?.default);
      case "pictures": {
        if (existingValue === null) return null;
        const id = normalizePicturesValue(existingValue);
        return id !== null && control.pictures?.families.some((family) => family.items.some((item) => item.id === id)) ? id : defaultValue;
      }
      case "background":
        return normalizeBackgroundValue(existingValue, defaultValue);
      case "select": {
        if (control.multiple) {
          return Array.isArray(existingValue) && existingValue.every((item) => typeof item === "string") ? existingValue : defaultValue;
        }
        if (typeof existingValue !== "string") {
          return defaultValue;
        }
        const options = control.options ?? [];
        const validValues = new Set(options.map((option) => typeof option === "string" ? option : option.value));
        return validValues.has(existingValue) ? existingValue : defaultValue;
      }
      case "color":
      case "image":
      case "text":
        return typeof existingValue === "string" ? existingValue : defaultValue;
      case "transition":
        return isSpringConfigValue(existingValue) || isEasingConfigValue(existingValue) ? existingValue : defaultValue;
      case "action":
        return defaultValue;
      default:
        return defaultValue;
    }
  }
};
function now() {
  return typeof performance === "undefined" ? Date.now() : performance.now();
}
function reverseTiles(option) {
  return typeof option === "string" || !option.tiles ? option : { ...option, tiles: option.tiles.map((at) => 1 - at) };
}
function isVisible(rule, values) {
  if (!rule) return true;
  const value = values[rule.field];
  const matches = (targets) => (Array.isArray(targets) ? targets : [targets]).some((target) => target === value);
  return rule.is !== void 0 ? matches(rule.is) : !matches(rule.not);
}
function filterVisibleControls(controls, values) {
  const visible = [];
  for (const control of controls) {
    if (!isVisible(control.visibleWhen, values)) continue;
    const children = control.type === "folder" ? control.children ?? [] : [];
    if (children.length === 0) {
      const reversed = control.tilesReversed;
      visible.push(reversed && isVisible(reversed.when, values) ? { ...control, options: reversed.options } : control);
      continue;
    }
    const shown = filterVisibleControls(children, values);
    if (shown.length === 0) continue;
    const unchanged = shown.length === children.length && shown.every((child, index) => child === children[index]);
    visible.push(unchanged ? control : { ...control, children: shown });
  }
  return visible;
}
function hasControlPath(controls, path) {
  return controls.some((control) => control.path === path || hasControlPath(control.children ?? [], path));
}
function sameControls(a, b) {
  return a.length === b.length && a.every((control, index) => control.path === b[index].path && control.options === b[index].options && sameControls(control.children ?? [], b[index].children ?? []));
}
var DialStore = /* @__PURE__ */ new DialStoreClass();

// src/hooks/useDialStorePanel.ts
var import_react = require("react");
var noStop = () => {
};
var noSubscribe = () => noStop;
function useSerialized(value) {
  const ref = (0, import_react.useRef)();
  if (!ref.current || !Object.is(ref.current.value, value)) {
    ref.current = { value, text: JSON.stringify(value) };
  }
  return ref.current.text;
}
function useDialStorePanel(name, config, options = {}) {
  const instanceId = (0, import_react.useId)();
  const hasStableId = options.id !== void 0;
  const panelId = options.id ?? `${name}-${instanceId}`;
  const configRef = (0, import_react.useRef)(config);
  configRef.current = config;
  const optionsRef = (0, import_react.useRef)(options);
  optionsRef.current = options;
  const serializedConfig = useSerialized(config);
  const serializedShortcuts = useSerialized(options.shortcuts);
  const serializedPersist = useSerialized(options.persist);
  const hasOnClose = options.onClose !== void 0;
  const handleClose = (0, import_react.useCallback)(() => optionsRef.current.onClose?.(), []);
  const serializedPresetWord = useSerialized(options.presetWord);
  const hasPresetLabel = options.presetLabel !== void 0;
  const hasPresetBadge = options.presetBadge !== void 0;
  const hasBeforePresetSwitch = options.onBeforePresetSwitch !== void 0;
  const presetLabel = (0, import_react.useCallback)(
    (preset, index) => optionsRef.current.presetLabel?.(preset, index) ?? preset.name,
    []
  );
  const presetBadge = (0, import_react.useCallback)(
    (presetId) => optionsRef.current.presetBadge?.(presetId) ?? null,
    []
  );
  const beforePresetSwitch = (0, import_react.useCallback)(
    (presetId) => optionsRef.current.onBeforePresetSwitch?.(presetId) ?? true,
    []
  );
  const presetOptions = () => {
    const current2 = optionsRef.current;
    return {
      presetWord: current2.presetWord,
      saveLabel: current2.saveLabel,
      showBasePreset: current2.showBasePreset,
      presetLabel: current2.presetLabel ? presetLabel : void 0,
      presetBadge: current2.presetBadge ? presetBadge : void 0,
      onBeforePresetSwitch: current2.onBeforePresetSwitch ? beforePresetSwitch : void 0
    };
  };
  (0, import_react.useEffect)(() => {
    DialStore.registerPanel(panelId, name, configRef.current, optionsRef.current.shortcuts, {
      retainOnUnmount: hasStableId,
      persist: optionsRef.current.persist,
      defaultCollapsed: optionsRef.current.defaultCollapsed,
      kind: optionsRef.current.kind,
      presetsEditable: optionsRef.current.presetsEditable,
      presetsLockable: optionsRef.current.presetsLockable,
      hint: optionsRef.current.hint,
      folderMode: optionsRef.current.folderMode,
      onClose: optionsRef.current.onClose ? handleClose : void 0,
      toolbar: optionsRef.current.toolbar,
      group: optionsRef.current.group,
      groupHeader: optionsRef.current.groupHeader,
      beside: optionsRef.current.beside,
      versionPrefix: optionsRef.current.versionPrefix,
      ...presetOptions()
    });
    return () => DialStore.unregisterPanel(panelId);
  }, [hasStableId, panelId, name, handleClose]);
  const mountedRef = (0, import_react.useRef)(false);
  (0, import_react.useEffect)(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    DialStore.updatePanel(panelId, name, configRef.current, optionsRef.current.shortcuts, {
      retainOnUnmount: hasStableId,
      persist: optionsRef.current.persist,
      defaultCollapsed: optionsRef.current.defaultCollapsed,
      kind: optionsRef.current.kind,
      presetsEditable: optionsRef.current.presetsEditable,
      presetsLockable: optionsRef.current.presetsLockable,
      hint: optionsRef.current.hint,
      folderMode: optionsRef.current.folderMode,
      onClose: optionsRef.current.onClose ? handleClose : void 0,
      toolbar: optionsRef.current.toolbar,
      group: optionsRef.current.group,
      groupHeader: optionsRef.current.groupHeader,
      beside: optionsRef.current.beside,
      versionPrefix: optionsRef.current.versionPrefix,
      ...presetOptions()
    });
  }, [hasStableId, panelId, name, serializedConfig, serializedShortcuts, serializedPersist, options.presetsEditable, options.presetsLockable, options.hint, options.folderMode, hasOnClose, options.toolbar, options.group, options.groupHeader, options.beside, options.versionPrefix, serializedPresetWord, options.saveLabel, options.showBasePreset, hasPresetLabel, hasPresetBadge, hasBeforePresetSwitch]);
  const renderOnChange = options.renderOnChange !== false;
  const subscribeValues = (0, import_react.useCallback)(
    (callback) => DialStore.subscribe(panelId, callback),
    [panelId]
  );
  const getSnapshot = (0, import_react.useCallback)(() => DialStore.getValues(panelId), [panelId]);
  const flatValues = (0, import_react.useSyncExternalStore)(
    renderOnChange ? subscribeValues : noSubscribe,
    getSnapshot,
    getSnapshot
  );
  return { panelId, flatValues, serializedConfig };
}

// src/hooks/useDialKit.ts
function useDialKit(name, config, options) {
  return useDialKitController(name, config, options).values;
}
function useDialKitController(name, config, options) {
  const { panelId, flatValues, serializedConfig } = useDialStorePanel(name, config, {
    id: options?.id,
    persist: options?.persist,
    defaultCollapsed: options?.defaultCollapsed,
    shortcuts: options?.shortcuts,
    presetsEditable: options?.presetsEditable,
    presetsLockable: options?.presetsLockable,
    hint: options?.hint,
    folderMode: options?.folderMode,
    onClose: options?.onClose,
    toolbar: options?.toolbar,
    group: options?.group,
    groupHeader: options?.groupHeader,
    beside: options?.beside,
    versionPrefix: options?.versionPrefix,
    renderOnChange: options?.renderOnChange,
    presetWord: options?.presetWord,
    saveLabel: options?.saveLabel,
    showBasePreset: options?.showBasePreset,
    presetLabel: options?.presetLabel,
    presetBadge: options?.presetBadge,
    onBeforePresetSwitch: options?.onBeforePresetSwitch
  });
  const configRef = (0, import_react2.useRef)(config);
  configRef.current = config;
  const onActionRef = (0, import_react2.useRef)(options?.onAction);
  onActionRef.current = options?.onAction;
  const onResetRef = (0, import_react2.useRef)(options?.onReset);
  onResetRef.current = options?.onReset;
  (0, import_react2.useEffect)(() => {
    return DialStore.subscribeActions(panelId, (action) => {
      onActionRef.current?.(action);
    });
  }, [panelId]);
  (0, import_react2.useEffect)(() => {
    return DialStore.subscribeResets(panelId, (folderPath) => {
      onResetRef.current?.(folderPath);
    });
  }, [panelId]);
  const values = (0, import_react2.useMemo)(
    () => resolveDialValues(configRef.current, flatValues),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [flatValues, serializedConfig]
  );
  const setValue = (0, import_react2.useCallback)(
    (path, value, options2) => {
      DialStore.updateValue(panelId, path, value, options2);
    },
    [panelId]
  );
  const setValues = (0, import_react2.useCallback)(
    (nextValues, options2) => {
      DialStore.updateValues(panelId, flattenDialValueUpdates(configRef.current, nextValues), options2);
    },
    [panelId]
  );
  const resetValues = (0, import_react2.useCallback)((options2) => {
    DialStore.resetValues(panelId, options2);
  }, [panelId]);
  const getValues = (0, import_react2.useCallback)(
    () => resolveDialValues(configRef.current, DialStore.getValues(panelId)),
    [panelId]
  );
  const setOpen = (0, import_react2.useCallback)((open) => DialStore.setPanelOpen(panelId, open), [panelId]);
  const getOpen = (0, import_react2.useCallback)(() => DialStore.getPanelOpen(panelId), [panelId]);
  const subscribe2 = (0, import_react2.useCallback)(
    (listener) => DialStore.subscribe(panelId, listener),
    [panelId]
  );
  return (0, import_react2.useMemo)(
    () => ({
      values,
      setValue,
      setValues,
      resetValues,
      getValues,
      setOpen,
      getOpen,
      subscribe: subscribe2
    }),
    [getValues, getOpen, setOpen, resetValues, setValue, setValues, subscribe2, values]
  );
}

// src/components/DialRoot.tsx
var import_react40 = require("react");
var import_react_dom3 = require("react-dom");

// src/store/TimelineStore.ts
function loopSpan(duration, loopStart) {
  if (!Number.isFinite(duration) || duration <= 0) return 0;
  if (!Number.isFinite(loopStart)) loopStart = 0;
  const start = Math.min(Math.max(0, loopStart), duration);
  return duration - start > 0 ? duration - start : duration;
}
function foldLoopTime(time, duration, loopStart = 0) {
  if (!Number.isFinite(time) || !Number.isFinite(duration) || duration <= 0) {
    return { time: 0, wraps: 0 };
  }
  if (time < duration) return { time, wraps: 0 };
  const span = loopSpan(duration, loopStart);
  const base = duration - span;
  const over = time - base;
  return { time: base + over % span, wraps: Math.floor(over / span) };
}
var TIMELINE_CLIP_COLORS = [
  "#E8E8E8"
  // neutral white — slightly off-white so the pure-white selection ring still reads
];
var EMPTY_TRANSPORT = Object.freeze({ time: 0, playing: false, duration: 0, wraps: 0 });
var TimelineStoreClass = class {
  constructor() {
    this.timelines = /* @__PURE__ */ new Map();
    this.transports = /* @__PURE__ */ new Map();
    this.listeners = /* @__PURE__ */ new Map();
    this.globalListeners = /* @__PURE__ */ new Set();
    this.registrationCounts = /* @__PURE__ */ new Map();
    this.listCache = null;
    /** Loop toggled in the dock, kept across updates until the authored
     * option turns looping on or off. */
    this.loopToggles = /* @__PURE__ */ new Map();
    this.rafId = null;
    this.lastTick = 0;
    this.tick = (now2) => {
      const anyPlaying = this.advance(now2);
      this.rafId = anyPlaying ? window.requestAnimationFrame(this.tick) : null;
    };
  }
  register(meta, options) {
    const existing = this.timelines.get(meta.id);
    if (existing && existing.name !== meta.name) {
      console.warn(
        `[dialkit] Timeline id "${meta.id}" is already registered by "${existing.name}"; "${meta.name}" will share and overwrite that transport.`
      );
    }
    this.registrationCounts.set(meta.id, (this.registrationCounts.get(meta.id) ?? 0) + 1);
    this.applyMeta(meta, options.autoplay);
  }
  update(meta) {
    if (!this.timelines.has(meta.id)) return;
    this.applyMeta(meta, false);
  }
  unregister(id) {
    const nextCount = (this.registrationCounts.get(id) ?? 1) - 1;
    if (nextCount > 0) {
      this.registrationCounts.set(id, nextCount);
      return;
    }
    this.registrationCounts.delete(id);
    this.timelines.delete(id);
    this.loopToggles.delete(id);
    this.transports.delete(id);
    if (this.listeners.get(id)?.size === 0) this.listeners.delete(id);
    this.listCache = null;
    this.notifyGlobal();
  }
  play(id) {
    const transport = this.transports.get(id);
    if (!transport || transport.duration <= 0 || transport.playing) return;
    const restart = transport.time >= transport.duration;
    this.transports.set(id, {
      ...transport,
      time: restart ? 0 : transport.time,
      wraps: restart ? 0 : transport.wraps,
      playing: true
    });
    this.notify(id);
    this.ensureLoop();
  }
  pause(id) {
    const transport = this.transports.get(id);
    if (!transport || !transport.playing) return;
    this.transports.set(id, { ...transport, playing: false });
    this.notify(id);
  }
  replay(id) {
    const transport = this.transports.get(id);
    if (!transport || transport.duration <= 0) return;
    this.transports.set(id, { ...transport, time: 0, wraps: 0, playing: true });
    this.notify(id);
    this.ensureLoop();
  }
  /** Turns looping on or off. A `{ from }` loop keeps its start, so turning
   * it back on wraps to the same time. */
  setLoop(id, loop) {
    const meta = this.timelines.get(id);
    if (!meta || meta.loop === loop) return;
    const authored = this.loopToggles.get(id)?.authored ?? meta.loop;
    if (loop === authored) this.loopToggles.delete(id);
    else this.loopToggles.set(id, { authored, loop });
    this.timelines.set(id, { ...meta, loop });
    this.listCache = null;
    this.notify(id);
    this.notifyGlobal();
  }
  /** Names the clip the host is editing, or clears it with null. Kept
   * across meta updates (see `TimelineMeta.highlightedClip`). */
  setHighlight(id, clipKey) {
    const meta = this.timelines.get(id);
    if (!meta || (meta.highlightedClip ?? null) === clipKey) return;
    meta.highlightedClip = clipKey;
    this.notify(id);
  }
  seek(id, time) {
    const transport = this.transports.get(id);
    if (!transport || !Number.isFinite(time)) return;
    const clamped = Math.min(transport.duration, Math.max(0, time));
    this.transports.set(id, { ...transport, time: clamped, wraps: 0 });
    this.notify(id);
  }
  getTransport(id) {
    return this.transports.get(id) ?? EMPTY_TRANSPORT;
  }
  getTimeline(id) {
    return this.timelines.get(id);
  }
  getTimelines() {
    if (!this.listCache) {
      this.listCache = Array.from(this.timelines.values());
    }
    return this.listCache;
  }
  subscribe(id, listener) {
    if (!this.listeners.has(id)) {
      this.listeners.set(id, /* @__PURE__ */ new Set());
    }
    this.listeners.get(id).add(listener);
    return () => {
      const listeners = this.listeners.get(id);
      listeners?.delete(listener);
      if (listeners?.size === 0 && !this.timelines.has(id)) {
        this.listeners.delete(id);
      }
    };
  }
  subscribeGlobal(listener) {
    this.globalListeners.add(listener);
    return () => {
      this.globalListeners.delete(listener);
    };
  }
  applyMeta(meta, autoplay) {
    const duration = Number.isFinite(meta.duration) ? Math.max(0, meta.duration) : 0;
    const loopStart = Number.isFinite(meta.loopStart) ? Math.min(duration, Math.max(0, meta.loopStart)) : 0;
    const toggle = this.loopToggles.get(meta.id);
    if (toggle && toggle.authored !== meta.loop) this.loopToggles.delete(meta.id);
    const loop = this.loopToggles.get(meta.id)?.loop ?? meta.loop;
    const highlightedClip = meta.highlightedClip !== void 0 ? meta.highlightedClip : this.timelines.get(meta.id)?.highlightedClip ?? null;
    const safeMeta = { ...meta, duration, loop, loopStart, highlightedClip };
    this.timelines.set(meta.id, safeMeta);
    const existing = this.transports.get(meta.id);
    if (existing) {
      this.transports.set(meta.id, {
        time: Math.min(existing.time, duration),
        playing: duration > 0 && existing.playing,
        duration,
        wraps: existing.wraps
      });
    } else {
      const playing = duration > 0 && autoplay;
      this.transports.set(meta.id, { time: 0, playing, duration, wraps: 0 });
      if (playing) this.ensureLoop();
    }
    this.listCache = null;
    this.notify(meta.id);
    this.notifyGlobal();
  }
  ensureLoop() {
    if (this.rafId !== null || typeof window === "undefined") return;
    this.lastTick = performance.now();
    this.rafId = window.requestAnimationFrame(this.tick);
  }
  /**
   * Moves every playing timeline on to `now`, a frame timestamp on the
   * `performance.now()` clock. A host that draws in its own frame loop calls
   * it before it draws, so the frame shows this frame's playhead and its
   * subscribers run before the draw. The store's own loop then finds no time
   * left in that frame. A `now` at or before the last one moves nothing, so
   * two callers in one frame never add its time twice. Returns whether any
   * timeline still plays.
   */
  advance(now2) {
    if (now2 <= this.lastTick) return this.anyPlaying();
    const dt = (now2 - this.lastTick) / 1e3;
    this.lastTick = now2;
    let anyPlaying = false;
    for (const [id, transport] of this.transports) {
      if (!transport.playing) continue;
      const meta = this.timelines.get(id);
      const duration = meta?.duration ?? transport.duration;
      if (!Number.isFinite(duration) || duration <= 0) {
        this.transports.set(id, { time: 0, playing: false, duration: 0, wraps: 0 });
        this.notify(id);
        continue;
      }
      let time = transport.time + dt;
      let playing = true;
      let wraps = transport.wraps;
      if (time >= duration) {
        if (meta?.loop) {
          const folded = foldLoopTime(time, duration, meta.loopStart);
          time = folded.time;
          wraps += folded.wraps;
        } else {
          time = duration;
          playing = false;
        }
      }
      this.transports.set(id, { time, playing, duration, wraps });
      if (playing) anyPlaying = true;
      this.notify(id);
    }
    return anyPlaying;
  }
  anyPlaying() {
    for (const transport of this.transports.values()) {
      if (transport.playing) return true;
    }
    return false;
  }
  notify(id) {
    this.listeners.get(id)?.forEach((fn) => fn());
  }
  notifyGlobal() {
    this.globalListeners.forEach((fn) => fn());
  }
};
var TimelineStore = /* @__PURE__ */ new TimelineStoreClass();

// src/accordion.ts
function isAccordionPanel(panel, rootAccordion) {
  return panel.folderMode ? panel.folderMode === "accordion" : rootAccordion;
}
function getDefaultOpenFolder(controls) {
  return controls.find((control) => control.type === "folder" && (control.defaultOpen ?? true))?.path ?? null;
}
function pruneOpenFolders(openFolders, ids) {
  const kept = Object.entries(openFolders).filter(([id]) => ids.includes(id));
  return kept.length === Object.keys(openFolders).length ? openFolders : Object.fromEntries(kept);
}
function resolveOpenFolder(controls, openFolder) {
  if (openFolder === null) return null;
  if (openFolder !== void 0 && controls.some((control) => control.type === "folder" && control.path === openFolder)) return openFolder;
  return getDefaultOpenFolder(controls);
}

// src/env.ts
var import_meta = {};
var isDevDefault = typeof process !== "undefined" && process?.env?.NODE_ENV ? process.env.NODE_ENV !== "production" : typeof import_meta !== "undefined" && import_meta.env?.MODE ? import_meta.env.MODE !== "production" : true;

// src/panel-groups.ts
function groupRootKey(group) {
  return `group:${group}`;
}
var UNGROUPED_ROOT_KEY = "dialkit:ungrouped";
var groupOf = (panel) => panel.group || void 0;
function filterRootPanels(panels, include) {
  if (!include) return panels;
  return panels.filter((panel) => {
    const group = groupOf(panel);
    return group ? !!include.groups?.includes(group) : include.ungrouped === true;
  });
}
function layoutRootPanels(panels, { placeBeside = true } = {}) {
  const ungrouped = panels.filter((panel) => !groupOf(panel) && !panel.beside);
  const lone = ungrouped.length === 1 ? ungrouped[0] : void 0;
  const slots = [];
  const groups = /* @__PURE__ */ new Map();
  const targets = /* @__PURE__ */ new Map();
  const besidePanels = [];
  let shell;
  const add = (entry, name) => {
    const slot = { entry, beside: [] };
    slots.push(slot);
    if (name !== void 0 && !targets.has(name)) targets.set(name, slot);
    return slot;
  };
  for (const panel of panels) {
    const group = groupOf(panel);
    if (group) {
      let entry = groups.get(group);
      if (!entry) {
        entry = { kind: "group", key: groupRootKey(group), group, panels: [] };
        groups.set(group, entry);
        add(entry, group);
      }
      entry.panels.push(panel);
    } else if (panel.beside) {
      besidePanels.push({ panel, slot: add({ kind: "panel", key: panel.id, panel }) });
    } else if (panel === lone) {
      add({ kind: "panel", key: panel.id, panel }, panel.name);
    } else if (!shell) {
      shell = { kind: "shell", key: UNGROUPED_ROOT_KEY, panels: [panel] };
      add(shell);
    } else {
      shell.panels.push(panel);
    }
  }
  for (const slot of slots) {
    const { entry } = slot;
    if (entry.kind === "group" && entry.panels.length === 1 && !entry.panels[0].groupHeader) {
      slot.entry = { kind: "panel", key: entry.panels[0].id, panel: entry.panels[0] };
    }
  }
  if (!placeBeside) return slots;
  const placed = /* @__PURE__ */ new Set();
  for (const { panel, slot } of besidePanels) {
    const target = targets.get(panel.beside);
    if (!target) continue;
    target.beside.push(panel);
    placed.add(slot);
  }
  return slots.filter((slot) => !placed.has(slot));
}

// src/panel-size.ts
function measurePanelHeight(content) {
  const panel = content.parentElement;
  if (!panel) return content.offsetHeight;
  const style = getComputedStyle(panel);
  const chrome = style.boxSizing === "border-box" ? [style.paddingTop, style.paddingBottom, style.borderTopWidth, style.borderBottomWidth].reduce((total, value) => total + (parseFloat(value) || 0), 0) : 0;
  return content.offsetHeight + chrome;
}
function observePanelHeader(folder) {
  const header = folder.firstElementChild;
  if (!header) return () => {
  };
  const update = () => {
    folder.style.setProperty("--dial-panel-header-height", `${header.offsetHeight}px`);
  };
  const observer = new ResizeObserver(update);
  observer.observe(header);
  update();
  return () => {
    observer.disconnect();
    folder.style.removeProperty("--dial-panel-header-height");
  };
}
function observeScrollFades(root) {
  const scroller = root.parentElement;
  if (!scroller || typeof CSS === "undefined" || CSS.supports("container-type", "scroll-state")) return () => {
  };
  let frame = 0;
  const update = () => {
    frame = 0;
    const headers = Array.from(root.querySelectorAll(".dialkit-folder-header"));
    const stuck = headers.map((header) => {
      if (header.parentElement === root) return scroller.scrollTop > 0;
      const folder = header.parentElement;
      return header.getBoundingClientRect().top - folder.getBoundingClientRect().top - folder.clientTop > 0.5;
    });
    const more = scroller.scrollTop + scroller.clientHeight < scroller.scrollHeight - 1;
    headers.forEach((header, index) => header.toggleAttribute("data-stuck", stuck[index]));
    scroller.toggleAttribute("data-more", more);
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  const resize = new ResizeObserver(schedule);
  resize.observe(root);
  resize.observe(scroller);
  scroller.addEventListener("scroll", schedule, { passive: true });
  schedule();
  return () => {
    resize.disconnect();
    scroller.removeEventListener("scroll", schedule);
    cancelAnimationFrame(frame);
    for (const header of root.querySelectorAll("[data-stuck]")) header.removeAttribute("data-stuck");
    scroller.removeAttribute("data-more");
  };
}
var panelFolds = /* @__PURE__ */ new WeakMap();
function finishSectionFold(section) {
  for (const element11 of [section.content, section.toolbar]) {
    element11.style.display = section.open ? "" : "none";
    element11.style.removeProperty("height");
    element11.inert = !section.open;
  }
}
function createPanelSectionTransition(folder, initiallyOpen) {
  const content = folder.querySelector(":scope > .dialkit-folder-content");
  const toolbar = folder.querySelector(":scope > .dialkit-folder-header > .dialkit-panel-section-toolbar-clip");
  let open = initiallyOpen;
  let panel = null;
  const stopHeader = observePanelHeader(folder);
  finishSectionFold({ content, toolbar, open });
  return {
    setOpen(next) {
      if (next === open) return;
      open = next;
      panel = folder.closest(".dialkit-panel-inner");
      if (!panel) {
        finishSectionFold({ content, toolbar, open });
        return;
      }
      const root = panel.querySelector(":scope > .dialkit-folder-root");
      const shell = panel.closest(".dialkit-panel");
      const inline = panel.classList.contains("dialkit-panel-inline");
      let group = panelFolds.get(panel);
      if (!group) {
        group = { sections: /* @__PURE__ */ new Map(), frame: 0 };
        panelFolds.set(panel, group);
      }
      cancelAnimationFrame(group.frame);
      const panelFrom = parseFloat(getComputedStyle(panel).height);
      const scrollFrom = panel.scrollTop;
      const section = group.sections.get(folder) ?? {
        content,
        toolbar,
        open,
        fromContent: 0,
        toContent: 0,
        fromToolbar: 0,
        toToolbar: 0
      };
      section.open = open;
      group.sections.set(folder, section);
      for (const fold of group.sections.values()) {
        fold.fromContent = fold.content.offsetHeight;
        fold.fromToolbar = fold.toolbar.offsetHeight;
        for (const [element11, height] of [[fold.content, fold.fromContent], [fold.toolbar, fold.fromToolbar]]) {
          element11.style.height = `${height}px`;
          element11.style.display = "";
          element11.inert = !fold.open;
        }
        fold.toContent = fold.open ? fold.content.firstElementChild.offsetHeight : 0;
        fold.toToolbar = fold.open ? fold.toolbar.firstElementChild.offsetHeight : 0;
      }
      const fullTarget = measurePanelHeight(root) + [...group.sections.values()].reduce(
        (delta, fold) => delta + fold.toContent - fold.fromContent + fold.toToolbar - fold.fromToolbar,
        0
      );
      const limits = [window.innerHeight - 32, parseFloat(getComputedStyle(panel).maxHeight)];
      if (shell) limits.push(parseFloat(getComputedStyle(shell).maxHeight));
      const panelTo = Math.min(fullTarget, ...limits.filter(Number.isFinite));
      const scrollTo = Math.min(scrollFrom, Math.max(0, fullTarget - panelTo));
      const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 260;
      const started = performance.now();
      const activePanel = panel;
      const activeGroup = group;
      const heightHost = activePanel.parentElement;
      activePanel.setAttribute("data-folding", "true");
      const tick = (now2) => {
        const time = duration === 0 ? 1 : Math.min(1, Math.max(0, (now2 - started) / duration));
        const progress = 1 - (1 - time) ** 3;
        for (const fold of activeGroup.sections.values()) {
          fold.content.style.height = `${fold.fromContent + (fold.toContent - fold.fromContent) * progress}px`;
          fold.toolbar.style.height = `${fold.fromToolbar + (fold.toToolbar - fold.fromToolbar) * progress}px`;
        }
        if (!inline) {
          heightHost.style.setProperty("--dial-panel-fold-height", `${panelFrom + (panelTo - panelFrom) * progress}px`);
          activePanel.scrollTop = scrollFrom + (scrollTo - scrollFrom) * progress;
        }
        if (time < 1) {
          activeGroup.frame = requestAnimationFrame((next2) => tick(next2));
          return;
        }
        for (const fold of activeGroup.sections.values()) finishSectionFold(fold);
        activeGroup.sections.clear();
        activeGroup.frame = requestAnimationFrame(() => {
          if (!inline && activePanel.dataset.collapsed !== "true") activePanel.style.height = `${panelTo}px`;
          activePanel.removeAttribute("data-folding");
          heightHost.style.removeProperty("--dial-panel-fold-height");
          panelFolds.delete(activePanel);
        });
      };
      tick(started);
    },
    destroy() {
      stopHeader();
      if (!panel) return;
      const group = panelFolds.get(panel);
      group?.sections.delete(folder);
      if (group && group.sections.size === 0) {
        cancelAnimationFrame(group.frame);
        panel.removeAttribute("data-folding");
        panel.parentElement?.style.removeProperty("--dial-panel-fold-height");
        panelFolds.delete(panel);
      }
    }
  };
}

// src/components/Folder.tsx
var import_react8 = require("react");
var import_react9 = require("motion/react");

// src/icons.ts
function iconPaths(icon4) {
  return typeof icon4 === "string" ? [icon4] : icon4;
}
var ICON_CHEVRON = "M6 9.5L12 15.5L18 9.5";
var ICON_CLOSE = "M6 6L18 18M18 6L6 18";
var ICON_CHECK = "M5 12.75L10 19L19 5";
var ICON_PAUSE = [
  "M6.75 3C5.23122 3 4 4.23122 4 5.75V18.25C4 19.7688 5.23122 21 6.75 21H7.25C8.76878 21 10 19.7688 10 18.25V5.75C10 4.23122 8.76878 3 7.25 3H6.75Z",
  "M16.75 3C15.2312 3 14 4.23122 14 5.75V18.25C14 19.7688 15.2312 21 16.75 21H17.25C18.7688 21 20 19.7688 20 18.25V5.75C20 4.23122 18.7688 3 17.25 3H16.75Z"
];
var ICON_PLAY = "M9.24394 2.36758C7.41419 1.18362 5 2.49701 5 4.67639V19.3238C5 21.5032 7.41419 22.8166 9.24394 21.6326L20.5624 14.3089C22.2371 13.2253 22.2372 10.775 20.5624 9.69129L9.24394 2.36758Z";
var ICON_REPLAY = [
  "M12 2.5C17.2466 2.50016 21.5 6.7534 21.5 12C21.5 17.2466 17.2466 21.4998 12 21.5C7.52191 21.5 3.76987 18.4025 2.76465 14.2344C2.63517 13.6975 2.96508 13.1578 3.50195 13.0283C4.03883 12.8988 4.57851 13.2288 4.70801 13.7656C5.5016 17.0563 8.46701 19.5 12 19.5C16.142 19.4998 19.5 16.142 19.5 12C19.5 7.85796 16.142 4.50016 12 4.5C9.32981 4.5 6.98389 5.89541 5.6543 8H7.5C8.05228 8 8.5 8.44772 8.5 9C8.5 9.55228 8.05228 10 7.5 10H3.5C2.94772 10 2.5 9.55228 2.5 9V5C2.5 4.44772 2.94772 4 3.5 4C4.05228 4 4.5 4.44772 4.5 5V6.16797C6.2376 3.93677 8.95063 2.5 12 2.5Z",
  "M10 9.94043C10 9.33379 10.6826 8.97849 11.1797 9.32617L14.1221 11.3857C14.5486 11.6843 14.5486 12.3157 14.1221 12.6143L11.1797 14.6738C10.6826 15.0215 10 14.6662 10 14.0596V9.94043Z"
];
var ICON_LOOP = [
  "M17 2L21 6L17 10",
  "M3 11V10C3 7.79086 4.79086 6 7 6H21",
  "M7 22L3 18L7 14",
  "M21 13V14C21 16.2091 19.2091 18 17 18H3"
];
var ICON_TIMELINE = [
  "M18.868 10C20.8517 10.0003 22.2886 11.8914 21.7577 13.8027L20.369 18.8027C20.0083 20.1012 18.826 20.9999 17.4784 21H6.51941C5.17179 21 3.98948 20.1012 3.62878 18.8027L2.24011 13.8027C1.7092 11.8913 3.14603 10.0003 5.12976 10H18.868Z",
  "M18.9989 6.5C19.5511 6.50007 19.9989 6.94776 19.9989 7.5C19.9989 8.05224 19.5511 8.49993 18.9989 8.5H4.9989C4.44661 8.5 3.9989 8.05228 3.9989 7.5C3.9989 6.94772 4.44661 6.5 4.9989 6.5H18.9989Z",
  "M16.9989 3C17.5511 3.00007 17.9989 3.44776 17.9989 4C17.9989 4.55224 17.5511 4.99993 16.9989 5H6.9989C6.44661 5 5.9989 4.55228 5.9989 4C5.9989 3.44772 6.44661 3 6.9989 3H16.9989Z"
];
var ICON_CLIPBOARD = {
  board: "M8 6C8 4.34315 9.34315 3 11 3H13C14.6569 3 16 4.34315 16 6V7H8V6Z",
  sparkle: "M19.2405 16.1852L18.5436 14.3733C18.4571 14.1484 18.241 14 18 14C17.759 14 17.5429 14.1484 17.4564 14.3733L16.7595 16.1852C16.658 16.4493 16.4493 16.658 16.1852 16.7595L14.3733 17.4564C14.1484 17.5429 14 17.759 14 18C14 18.241 14.1484 18.4571 14.3733 18.5436L16.1852 19.2405C16.4493 19.342 16.658 19.5507 16.7595 19.8148L17.4564 21.6267C17.5429 21.8516 17.759 22 18 22C18.241 22 18.4571 21.8516 18.5436 21.6267L19.2405 19.8148C19.342 19.5507 19.5507 19.342 19.8148 19.2405L21.6267 18.5436C21.8516 18.4571 22 18.241 22 18C22 17.759 21.8516 17.5429 21.6267 17.4564L19.8148 16.7595C19.5507 16.658 19.342 16.4493 19.2405 16.1852Z",
  body: "M16 5H17C18.6569 5 20 6.34315 20 8V11M8 5H7C5.34315 5 4 6.34315 4 8V18C4 19.6569 5.34315 21 7 21H12"
};
var ICON_CLIPBOARD_PLAIN = {
  board: ICON_CLIPBOARD.board,
  body: "M16 5H17C18.6569 5 20 6.34315 20 8V18C20 19.6569 18.6569 21 17 21H7C5.34315 21 4 19.6569 4 18V8C4 6.34315 5.34315 5 7 5H8"
};
var ICON_PLUS = ["M5 12H19M12 5V19"];
var ICON_EYE = [
  "M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0",
  "M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6"
];
var ICON_EYE_OFF = [
  "M10.73 5.08a10.74 10.74 0 0 1 11.2 6.57 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-1.44 2.49",
  "M14.08 14.16a3 3 0 0 1-4.24-4.24",
  "M17.48 17.5a10.75 10.75 0 0 1-15.42-5.15 1 1 0 0 1 0-.7 10.75 10.75 0 0 1 4.45-5.14",
  "M2 2l20 20"
];
var ICON_COPY = [
  "M9 11a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2z",
  "M5 15a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2"
];
var ICON_PASTE = [
  "M9 3h6v3H9z",
  "M15 4.5h2a2 2 0 0 1 2 2V10",
  "M9 4.5H7a2 2 0 0 0-2 2V19a2 2 0 0 0 2 2h4",
  "M14 16h7",
  "m18 13 3 3-3 3"
];
var ICON_TRASH = [
  "M5 6.5L5.80734 18.2064C5.91582 19.7794 7.22348 21 8.80023 21H15.1998C16.7765 21 18.0842 19.7794 18.1927 18.2064L19 6.5",
  "M10 11V16",
  "M14 11V16",
  "M3.5 6H20.5",
  "M8.07092 5.74621C8.42348 3.89745 10.0485 2.5 12 2.5C13.9515 2.5 15.5765 3.89745 15.9291 5.74621"
];
var ICON_MORE = ["M5 12h.01", "M12 12h.01", "M19 12h.01"];
var ICON_PENCIL = [
  "M12 20H21",
  "M16.5 3.5C17.3284 2.67157 18.6716 2.67157 19.5 3.5C20.3284 4.32843 20.3284 5.67157 19.5 6.5L7 19L3 20L4 16L16.5 3.5Z"
];
var ICON_LOCK = [
  "M6 11H18C18.5523 11 19 11.4477 19 12V20C19 20.5523 18.5523 21 18 21H6C5.44772 21 5 20.5523 5 20V12C5 11.4477 5.44772 11 6 11Z",
  "M7 11V7a5 5 0 0 1 10 0v4"
];
var ICON_LOCK_OPEN = [
  ICON_LOCK[0],
  "M7 11V7a5 5 0 0 1 9.9-1"
];
var ICON_RESET = ["M4.5 12a7.5 7.5 0 1 0 2.2-5.3", "M4.5 4.5v3.75h3.75"];
var ICON_PANEL = {
  path: "M6.84766 11.75C6.78583 11.9899 6.75 12.2408 6.75 12.5C6.75 12.7592 6.78583 13.0101 6.84766 13.25H2C1.58579 13.25 1.25 12.9142 1.25 12.5C1.25 12.0858 1.58579 11.75 2 11.75H6.84766ZM14 11.75C14.4142 11.75 14.75 12.0858 14.75 12.5C14.75 12.9142 14.4142 13.25 14 13.25H12.6523C12.7142 13.0101 12.75 12.7592 12.75 12.5C12.75 12.2408 12.7142 11.9899 12.6523 11.75H14ZM3.09766 7.25C3.03583 7.48994 3 7.74075 3 8C3 8.25925 3.03583 8.51006 3.09766 8.75H2C1.58579 8.75 1.25 8.41421 1.25 8C1.25 7.58579 1.58579 7.25 2 7.25H3.09766ZM14 7.25C14.4142 7.25 14.75 7.58579 14.75 8C14.75 8.41421 14.4142 8.75 14 8.75H8.90234C8.96417 8.51006 9 8.25925 9 8C9 7.74075 8.96417 7.48994 8.90234 7.25H14ZM7.59766 2.75C7.53583 2.98994 7.5 3.24075 7.5 3.5C7.5 3.75925 7.53583 4.01006 7.59766 4.25H2C1.58579 4.25 1.25 3.91421 1.25 3.5C1.25 3.08579 1.58579 2.75 2 2.75H7.59766ZM14 2.75C14.4142 2.75 14.75 3.08579 14.75 3.5C14.75 3.91421 14.4142 4.25 14 4.25H13.4023C13.4642 4.01006 13.5 3.75925 13.5 3.5C13.5 3.24075 13.4642 2.98994 13.4023 2.75H14Z",
  circles: [
    { cx: "6", cy: "8", r: "0.998596" },
    { cx: "10.4999", cy: "3.5", r: "0.998657" },
    { cx: "9.75015", cy: "12.5", r: "0.997986" }
  ]
};
var ICON_GRID = [
  "M4 6.5C4 5.11929 5.11929 4 6.5 4H8.5C9.88071 4 11 5.11929 11 6.5V8.5C11 9.88071 9.88071 11 8.5 11H6.5C5.11929 11 4 9.88071 4 8.5V6.5Z",
  "M13 6.5C13 5.11929 14.1193 4 15.5 4H17.5C18.8807 4 20 5.11929 20 6.5V8.5C20 9.88071 18.8807 11 17.5 11H15.5C14.1193 11 13 9.88071 13 8.5V6.5Z",
  "M4 15.5C4 14.1193 5.11929 13 6.5 13H8.5C9.88071 13 11 14.1193 11 15.5V17.5C11 18.8807 9.88071 20 8.5 20H6.5C5.11929 20 4 18.8807 4 17.5V15.5Z",
  "M13 15.5C13 14.1193 14.1193 13 15.5 13H17.5C18.8807 13 20 14.1193 20 15.5V17.5C20 18.8807 18.8807 20 17.5 20H15.5C14.1193 20 13 18.8807 13 17.5V15.5Z"
];
var ICON_LINK = [
  "M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1",
  "M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"
];

// src/hints.ts
var TIP_KEY = "dialkit-hint-tip-seen";
var GAP = 6;
var SIDE_GAP = 8;
var MARGIN = 8;
var FADE_MS = 120;
var FOCUSABLE = "button, input, select, textarea, [tabindex]";
var ALIGN = ".dialkit-panel-toolbar, .dialkit-panel-section-toolbar";
var HINTS = {
  panel: "Closes the panel to a small button. Click the button to open it again.",
  /** A panel's header when its host closes the panel (`onClose`). */
  panelClose: "Closes the panel.",
  copy: "Copies the panel's values as text, ready to paste into code.",
  sectionReset: "Sets every control in this section back to its default.",
  lock: "Keeps this value as it is: no edit in the panel, no reset and no dice changes it.",
  sectionRandomize: "Gives every control in this section a random value.",
  saveVersion: "Saves the current values as a new version, with a picture of the page.",
  version: "Switches to this version. Double-click its name to rename it.",
  deleteVersion: "Deletes this version.",
  allVersions: "Shows every version side by side. Click one to switch to it.",
  transitionType: "Easing: a curve over a set duration. Time: a spring set by its duration and bounce. Physics: a spring set by its stiffness, damping and mass.",
  easingDuration: "How long the curve takes, in seconds.",
  springDuration: "How long the spring takes to settle, in seconds.",
  bounce: "How far the motion overshoots and swings back. 0 has no bounce.",
  stiffness: "How hard the spring pulls toward its target. Higher is faster.",
  damping: "How fast the spring slows down. Lower swings more.",
  mass: "How heavy the moving thing is. Higher is slower and swings more.",
  colorPlane: "Drag to change how light and how strong the color is.",
  colorHue: "Drag to change the hue.",
  colorOpacity: "Drag to change how see-through the color is.",
  imageUpload: "Adds an image from your computer.",
  imageClear: "Removes the image."
};
function presetHints(word = DEFAULT_PRESET_WORD) {
  const noun = word.singular.toLowerCase();
  return {
    saveVersion: `Saves the current values as a new ${noun}, with a picture of the page.`,
    version: `Switches to this ${noun}. Double-click its name to rename it.`,
    deleteVersion: `Deletes this ${noun}.`,
    allVersions: `Shows every ${noun} side by side. Click one to switch to it.`
  };
}
function versionHints(noun = "version", { editable = true, lockable = true } = {}) {
  if (!editable) return { versions: `Switches to another ${noun}.`, versionActions: "" };
  return lockable ? {
    versions: `Switches to another ${noun}. Rename, lock or delete a ${noun} from the list.`,
    versionActions: `Shows rename, lock and delete for this ${noun}.`
  } : {
    versions: `Switches to another ${noun}. Rename or delete a ${noun} from the list.`,
    versionActions: `Shows rename and delete for this ${noun}.`
  };
}
var TIMELINE_HINTS = {
  play: "Plays or pauses the sequence.",
  replay: "Plays the sequence again from the start.",
  loop: "Loops the sequence endlessly.",
  toggle: "Opens or closes the timeline's tracks.",
  ruler: "Drag to move the playhead. Option-drag, Option-scroll or pinch to zoom. Shift-click resets the zoom.",
  playhead: "The current time. Drag to scrub.",
  copy: "Copies the sequence's values as text, ready to paste into code.",
  resize: "Drag to make the timeline taller or shorter.",
  overview: "Drag to move through the whole sequence.",
  closeEditor: "Closes the clip editor."
};
var HintStoreClass = class {
  constructor() {
    this.tipSeen = false;
    this.key = "h";
    this.listeners = /* @__PURE__ */ new Set();
  }
  /**
   * Shows `text` above `element` without the hint key, as a host does after
   * the pointer rests on an element for a moment (500ms in theca). The
   * element must sit inside a `.dialkit-root`. The hint stays until
   * `hide(element)`, a held key shows another, or the pointer leaves the
   * window.
   */
  show(text, element11) {
    if (!text) return;
    this.hostHint ?? (this.hostHint = mountHints());
    this.display?.show(element11, text);
  }
  /** Hides the hint, if `element` is the one it shows for, or any hint without one. */
  hide(element11) {
    this.display?.hide(element11);
    this.hostHint?.destroy();
    this.hostHint = void 0;
  }
  /** Called by the mounted listeners: how `show` and `hide` reach them. */
  attachDisplay(display) {
    this.display = display;
    return () => {
      if (this.display === display) this.display = void 0;
    };
  }
  /** The key held to show hints, H by default. */
  getKey() {
    return this.key;
  }
  /** Changes the key held to show hints, for a page that uses H itself. */
  setKey(key) {
    const next = key.toLowerCase();
    if (next === this.key) return;
    this.key = next;
    this.notify();
  }
  /** True once a hint has shown in this browser, and on the server. */
  isTipSeen() {
    if (this.tipSeen || typeof window === "undefined") return true;
    try {
      return window.localStorage.getItem(TIP_KEY) === "1";
    } catch {
      return false;
    }
  }
  /** Called when the key is released after a hint: the tip has done its job. */
  markTipSeen() {
    if (this.tipSeen) return;
    this.tipSeen = true;
    try {
      window.localStorage.setItem(TIP_KEY, "1");
    } catch {
    }
    this.notify();
  }
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  notify() {
    this.listeners.forEach((listener) => listener());
  }
};
var HintStore = /* @__PURE__ */ new HintStoreClass();
function hasActionHints(controls) {
  return controls.some((control) => control.type === "action" && !!control.hint || !!control.children && hasActionHints(control.children));
}
function isEditable(target) {
  const el = target;
  return !!el && (el.isContentEditable || el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT");
}
function isHintKey(event) {
  const key = HintStore.getKey();
  if (event.key?.toLowerCase() !== key) return false;
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return false;
  if (isEditable(event.target)) return false;
  return !DialStore.resolveShortcutTarget(key);
}
function getHintPosition(row, root, size, viewport) {
  const above = row.top - GAP - size.height >= MARGIN;
  const left = Math.max(MARGIN, Math.min(row.left, viewport.width - size.width - MARGIN));
  const y = above ? row.top - GAP : row.bottom + GAP;
  return { left: left - root.left, y: y - root.top, above };
}
function hintSideOf(element11) {
  const side = element11.dataset.hintSide;
  return side === "left" || side === "right" || side === "above" || side === "below" ? side : void 0;
}
function getHintSidePosition(row, root, size, viewport, side) {
  const left = side === "right" ? row.right + SIDE_GAP : side === "left" ? row.left - SIDE_GAP - size.width : (row.left + row.right - size.width) / 2;
  const top = side === "below" ? row.bottom + SIDE_GAP : side === "above" ? row.top - SIDE_GAP - size.height : (row.top + row.bottom - size.height) / 2;
  return {
    left: Math.max(MARGIN, Math.min(left, viewport.width - size.width - MARGIN)) - root.left,
    top: Math.max(MARGIN, Math.min(top, viewport.height - size.height - MARGIN)) - root.top
  };
}
var DIM_AREAS = [
  ".dialkit-color-popover",
  ".dialkit-image-popover",
  ".dialkit-timeline-popover",
  ".dialkit-background-popover",
  ".dialkit-background-shape-menu",
  "[data-hint-area]",
  ".dialkit-panel-inner",
  ".dialkit-folder-root",
  ".dialkit-timeline-dock"
];
function areaOf(row) {
  for (const selector of DIM_AREAS) {
    const area = row.closest(selector);
    if (area) return area;
  }
  if (row.closest('[role="menu"], [role="listbox"]')) return null;
  return row.closest(".dialkit-root");
}
function radiusOf(element11, variable) {
  if (typeof getComputedStyle !== "function") return 0;
  const style = getComputedStyle(element11);
  return Number.parseFloat(variable ? style.getPropertyValue(variable) : style.borderTopLeftRadius) || 0;
}
function scaleOf(element11) {
  const box = element11.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = element11;
  return {
    x: width && Math.abs(box.width - width) >= 1 ? box.width / width : 1,
    y: height && Math.abs(box.height - height) >= 1 ? box.height / height : 1
  };
}
var users = 0;
var stop;
function mountHints() {
  if (typeof document === "undefined") return { destroy() {
  } };
  if (users++ === 0) stop ?? (stop = listen());
  let destroyed = false;
  return {
    destroy() {
      if (destroyed) return;
      destroyed = true;
      if (--users === 0) queueMicrotask(() => {
        if (users > 0) return;
        stop?.();
        stop = void 0;
      });
    }
  };
}
var rows = /* @__PURE__ */ new WeakMap();
function setHint(row, hint2) {
  if (hint2) {
    if (row.dataset.hint !== hint2) row.dataset.hint = hint2;
  } else if (row.dataset.hint !== void 0) delete row.dataset.hint;
  const hints = rows.get(row);
  if (hint2 && !hints) rows.set(row, mountHints());
  else if (!hint2 && hints) {
    hints.destroy();
    rows.delete(row);
  }
}
function listen() {
  const tooltip = document.createElement("div");
  tooltip.className = "dialkit-hint";
  tooltip.id = "dialkit-hint";
  tooltip.setAttribute("role", "tooltip");
  const dim = document.createElement("div");
  dim.className = "dialkit-hint-dim";
  dim.setAttribute("aria-hidden", "true");
  const hole = document.createElement("div");
  hole.className = "dialkit-hint-dim-hole";
  dim.append(hole);
  const layer2 = document.createElement("div");
  layer2.className = "dialkit-hint-layer";
  layer2.append(dim, tooltip);
  const topLayer = typeof layer2.showPopover === "function";
  if (topLayer) layer2.setAttribute("popover", "manual");
  const raise = () => {
    if (!topLayer || !layer2.isConnected) return;
    if (layer2.matches(":popover-open")) layer2.hidePopover();
    layer2.showPopover();
  };
  let held = false;
  let hinted = false;
  let hovered = null;
  let shown = null;
  let area = null;
  let described = null;
  let fading;
  let hosted = null;
  const observer = new ResizeObserver(() => place3());
  const mutations = new MutationObserver(() => {
    if (shown && shown === hosted?.row) return;
    if (shown?.dataset.hint) show(shown);
    else hide();
  });
  const rowOf = (target) => {
    if (!(target instanceof Element)) return null;
    const row = target.closest("[data-hint]");
    const menu = target.closest('[role="menu"], [role="listbox"]');
    if (menu && !(row && menu.contains(row))) {
      const trigger = menu.id ? document.querySelector(`[aria-controls="${menu.id}"]`) : null;
      return trigger && !menu.contains(trigger) ? rowOf(trigger) : null;
    }
    return row?.closest(".dialkit-root") ? row : null;
  };
  const describe = (row) => {
    const active = document.activeElement;
    const target = active instanceof HTMLElement && row.contains(active) ? active : row.matches(FOCUSABLE) ? row : row.querySelector(FOCUSABLE);
    if (!target) return;
    described = target;
    const ids = target.getAttribute("aria-describedby");
    target.setAttribute("aria-describedby", ids ? `${ids} ${tooltip.id}` : tooltip.id);
  };
  const undescribe = () => {
    if (!described) return;
    const ids = described.getAttribute("aria-describedby")?.split(" ").filter((id) => id !== tooltip.id).join(" ");
    if (ids) described.setAttribute("aria-describedby", ids);
    else described.removeAttribute("aria-describedby");
    described = null;
  };
  const place3 = () => {
    if (!shown) return;
    if (!shown.isConnected || !layer2.parentElement) return hide();
    const scale = topLayer ? scaleOf(area ?? shown) : { x: 1, y: 1 };
    layer2.style.transform = scale.x === 1 && scale.y === 1 ? "" : `scale(${scale.x}, ${scale.y})`;
    const origin = layer2.getBoundingClientRect();
    const box = shown.getBoundingClientRect();
    const size = { width: tooltip.offsetWidth * scale.x, height: tooltip.offsetHeight * scale.y };
    const viewport = { width: window.innerWidth, height: window.innerHeight };
    const side = hintSideOf(shown);
    if (side) {
      const { left, top } = getHintSidePosition(box, origin, size, viewport, side);
      tooltip.style.translate = `${left / scale.x}px ${top / scale.y}px`;
      tooltip.removeAttribute("data-below");
    } else {
      const { left, y, above } = getHintPosition(
        { left: shown.closest(ALIGN)?.getBoundingClientRect().left ?? box.left, top: box.top, bottom: box.bottom },
        origin,
        size,
        viewport
      );
      const x = left / scale.x;
      const top = y / scale.y;
      tooltip.style.translate = above ? `${x}px calc(${top}px - 100%)` : `${x}px ${top}px`;
      tooltip.toggleAttribute("data-below", !above);
    }
    if (!area) return;
    const outer = area.getBoundingClientRect();
    Object.assign(dim.style, {
      left: `${(outer.left - origin.left) / scale.x}px`,
      top: `${(outer.top - origin.top) / scale.y}px`,
      width: `${outer.width / scale.x}px`,
      height: `${outer.height / scale.y}px`,
      borderRadius: `${radiusOf(area)}px`
    });
    Object.assign(hole.style, {
      transform: `translate(${(box.left - outer.left) / scale.x}px, ${(box.top - outer.top) / scale.y}px)`,
      width: `${box.width / scale.x}px`,
      height: `${box.height / scale.y}px`,
      // A row can be square while the control in it is rounded: then the
      // controls' radius.
      borderRadius: `${radiusOf(shown) || radiusOf(shown, "--dial-radius")}px`
    });
  };
  const settleDim = () => {
    clearTimeout(fading);
    fading = void 0;
    dim.removeAttribute("data-leaving");
  };
  const show = (row, text = row.dataset.hint) => {
    if (!text) return;
    if (hosted && hosted.row !== row) hosted = null;
    settleDim();
    if (row !== shown) {
      shown?.removeAttribute("data-hint-shown");
      undescribe();
      const root = row.closest(".dialkit-root");
      if (layer2.parentElement !== root) {
        tooltip.removeAttribute("data-open");
        dim.removeAttribute("data-open");
        root.append(layer2);
        raise();
      }
      const next = areaOf(row);
      if (next !== area) {
        area?.removeAttribute("data-hinting");
        dim.removeAttribute("data-open");
      }
      area = next;
      shown = row;
      row.setAttribute("data-hint-shown", "");
      const side = hintSideOf(row);
      if (side) tooltip.dataset.side = side;
      else delete tooltip.dataset.side;
      describe(row);
      observer.disconnect();
      mutations.disconnect();
      mutations.observe(row, { attributes: true, attributeFilter: ["data-hint"] });
      for (const box of [row, row.closest(".dialkit-folder-root") ?? root, row.closest(".dialkit-panel-inner"), area]) {
        if (box) observer.observe(box);
      }
    }
    tooltip.textContent = text;
    place3();
    if (!tooltip.hasAttribute("data-open")) {
      tooltip.getBoundingClientRect();
      tooltip.setAttribute("data-open", "");
    }
    if (area && !dim.hasAttribute("data-open")) {
      hole.getBoundingClientRect();
      dim.setAttribute("data-open", "");
    }
    area?.setAttribute("data-hinting", "");
    if (!hosted) hinted = true;
  };
  const hide = () => {
    hosted = null;
    if (!shown) return;
    shown.removeAttribute("data-hint-shown");
    undescribe();
    observer.disconnect();
    mutations.disconnect();
    tooltip.removeAttribute("data-open");
    if (dim.hasAttribute("data-open")) {
      dim.removeAttribute("data-open");
      dim.setAttribute("data-leaving", "");
      fading = setTimeout(settleDim, FADE_MS);
    }
    area?.removeAttribute("data-hinting");
    shown = null;
    area = null;
  };
  const release = () => {
    if (!held) return;
    held = false;
    hide();
    if (hinted) HintStore.markTipSeen();
    hinted = false;
  };
  const handleKeyDown = (event) => {
    if (held || !isHintKey(event)) return;
    held = true;
    const row = (hovered?.isConnected ? hovered : null) ?? rowOf(document.activeElement);
    if (row) show(row);
  };
  const handleKeyUp = (event) => {
    if (event.key?.toLowerCase() === HintStore.getKey()) release();
  };
  const handlePointerOver = (event) => {
    hovered = rowOf(event.target);
    if (!held) return;
    if (hovered) show(hovered);
    else if (!(event.target instanceof Node && shown && (shown.closest(".dialkit-panel") ?? area)?.contains(event.target))) hide();
  };
  const handlePointerOut = (event) => {
    if (event.relatedTarget) return;
    hovered = null;
    hide();
  };
  const handleFocusIn = (event) => {
    const row = rowOf(event.target);
    if (held && row) show(row);
  };
  const handleToggle = (event) => {
    if (event.target !== layer2 && event.newState === "open" && layer2.matches(":popover-open")) raise();
  };
  const handleVisibilityChange = () => {
    if (document.visibilityState === "hidden") release();
  };
  const detachDisplay = HintStore.attachDisplay({
    show(row, text) {
      if (!row.isConnected || !row.closest(".dialkit-root")) return;
      hosted = { row, text };
      show(row, text);
    },
    hide(row) {
      if (!row || shown === row) hide();
    }
  });
  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);
  window.addEventListener("blur", release);
  window.addEventListener("resize", place3);
  document.addEventListener("visibilitychange", handleVisibilityChange);
  document.addEventListener("pointerover", handlePointerOver);
  document.addEventListener("pointerout", handlePointerOut);
  document.addEventListener("focusin", handleFocusIn);
  document.addEventListener("scroll", place3, { capture: true, passive: true });
  if (topLayer) document.addEventListener("toggle", handleToggle, true);
  return () => {
    detachDisplay();
    release();
    hide();
    settleDim();
    window.removeEventListener("keydown", handleKeyDown);
    window.removeEventListener("keyup", handleKeyUp);
    window.removeEventListener("blur", release);
    window.removeEventListener("resize", place3);
    document.removeEventListener("visibilitychange", handleVisibilityChange);
    document.removeEventListener("pointerover", handlePointerOver);
    document.removeEventListener("pointerout", handlePointerOut);
    document.removeEventListener("focusin", handleFocusIn);
    document.removeEventListener("scroll", place3, { capture: true });
    document.removeEventListener("toggle", handleToggle, true);
    observer.disconnect();
    mutations.disconnect();
    layer2.remove();
  };
}

// src/hooks/useHints.ts
var import_react3 = require("react");
function useHints(active) {
  (0, import_react3.useEffect)(() => {
    if (!active) return;
    const hints = mountHints();
    return () => hints.destroy();
  }, [active]);
}

// src/hooks/usePresenceResync.ts
var import_react4 = require("react");
function usePresenceResync() {
  return (0, import_react4.useReducer)((count) => count + 1, 0)[1];
}

// src/components/DiceButton.tsx
var import_react5 = require("react");

// src/dice.ts
var DIE_OUTLINE = "M6.125 2.125h3.75c3.25 0 4 .75 4 4v3.75c0 3.25-.75 4-4 4h-3.75c-3.25 0-4-.75-4-4v-3.75c0-3.25.75-4 4-4Z";
var FACES = [[4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
var POINTS = [5.25, 8, 10.75];
var FACE_MS = 75;
function dieFace(face) {
  return FACES[face - 1].map((cell) => `M${POINTS[cell % 3]} ${POINTS[Math.floor(cell / 3)]}h.01`).join("");
}
function rollDie(svg2, face) {
  const dots = svg2.lastElementChild;
  const show = (value) => dots?.setAttribute("d", dieFace(1 + (value - 1) % 6));
  svg2.getAnimations?.().forEach((animation) => animation.cancel());
  if (typeof svg2.animate !== "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    show(face);
    return () => {
    };
  }
  svg2.animate(
    [
      { transform: "rotate(0)" },
      { transform: "translateY(-2px) rotate(72deg) scale(.83)", offset: 0.27 },
      { transform: "translateY(.5px) rotate(188deg) scale(1.04)", offset: 0.73 },
      { transform: "rotate(180deg)" }
    ],
    { duration: 320, easing: "cubic-bezier(.27,.6,.35,1)" }
  );
  show(face + 2);
  const timers = [setTimeout(() => show(face + 4), FACE_MS), setTimeout(() => show(face), FACE_MS * 2)];
  return () => timers.forEach(clearTimeout);
}

// src/components/DiceButton.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var FIRST_FACE = 5;
function DiceButton({ title, onRandomize }) {
  const svgRef = (0, import_react5.useRef)(null);
  const face = (0, import_react5.useRef)(FIRST_FACE);
  const stop2 = (0, import_react5.useRef)(void 0);
  (0, import_react5.useEffect)(() => () => stop2.current?.(), []);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "button",
    {
      type: "button",
      className: "dialkit-folder-dice",
      "aria-label": `Randomize ${title}`,
      "data-hint": HINTS.sectionRandomize,
      onClick: (e) => {
        e.stopPropagation();
        stop2.current?.();
        face.current = 1 + (face.current + Math.floor(Math.random() * 5)) % 6;
        if (svgRef.current) stop2.current = rollDie(svgRef.current, face.current);
        onRandomize();
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", { ref: svgRef, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: DIE_OUTLINE, strokeWidth: "1.25" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: dieFace(FIRST_FACE), strokeWidth: "1.95" })
      ] })
    }
  );
}

// src/components/LockRow.tsx
var import_react7 = require("react");

// src/hooks/usePanelValues.ts
var import_react6 = require("react");
var EMPTY = Object.freeze({});
var noStop2 = () => {
};
function usePanelRead(panelId, read) {
  const subscribe2 = (0, import_react6.useCallback)(
    (callback) => panelId === void 0 ? noStop2 : DialStore.subscribe(panelId, callback),
    [panelId]
  );
  return (0, import_react6.useSyncExternalStore)(subscribe2, read, read);
}
function usePanelValues(panelId) {
  return usePanelRead(panelId, () => panelId === void 0 ? EMPTY : DialStore.getValues(panelId));
}
function useControlValue(panelId, path) {
  return usePanelRead(panelId, () => panelId === void 0 || path === void 0 ? void 0 : DialStore.getValues(panelId)[path]);
}
function useLocked(panelId, paths) {
  return usePanelRead(panelId, () => paths.length > 0 && paths.every((path) => DialStore.isLocked(panelId, path)));
}
function useLockedPaths(panelId, paths) {
  const locked = usePanelRead(panelId, () => paths.filter((path) => DialStore.isLocked(panelId, path)).join("\n"));
  return locked === "" ? [] : locked.split("\n");
}
function useFolderChanged(panelId, path) {
  return usePanelRead(path === void 0 ? void 0 : panelId, () => panelId !== void 0 && path !== void 0 && DialStore.isFolderChanged(panelId, path));
}

// src/lock.ts
var LABELS = [
  ".dialkit-slider-label",
  ".dialkit-labeled-control-label",
  ".dialkit-color-label",
  ".dialkit-text-label",
  ".dialkit-select-label",
  ".dialkit-image-label",
  ".dialkit-anchor-label",
  ".dialkit-pad-label",
  ".dialkit-fields-label",
  ".dialkit-folder-title",
  ".dialkit-pad-field > span",
  ".dialkit-fields-field > span"
].join(",");
var LOCK = ".dialkit-lock";
var EVENTS = ["pointerdown", "mousedown", "click", "dblclick", "keydown", "beforeinput", "paste", "drop"];
var PASSING_KEYS = ["Tab", "Escape", "Shift", "Control", "Alt", "Meta"];
var SHACKLE = "M5.375 7.625V5.25C5.375 3.65 6.4 2.625 8 2.625S10.625 3.65 10.625 5.25V7.625";
var BODY = "M6.125 7.625H9.875C12.313 7.625 12.875 8.187 12.875 10.625V10.875C12.875 13.313 12.313 13.875 9.875 13.875H6.125C3.687 13.875 3.125 13.313 3.125 10.875V10.625C3.125 8.187 3.687 7.625 6.125 7.625Z";
function placeOf(host) {
  const label = [...host.querySelectorAll(LABELS)].find((node) => node.offsetWidth > 0);
  if (!label) return void 0;
  const range = document.createRange();
  range.selectNodeContents(label);
  const box = host.getBoundingClientRect();
  const text = range.getBoundingClientRect();
  const scale = host.offsetWidth && box.width ? box.width / host.offsetWidth : 1;
  const end = Math.min(text.right, label.getBoundingClientRect().right);
  return { left: `${(end - box.left) / scale}px`, top: `${(text.top + text.height / 2 - box.top) / scale}px` };
}
function place(lock, at) {
  if (lock.hidden !== !at) lock.hidden = !at;
  if (!at) return;
  if (lock.style.getPropertyValue("--dial-lock-left") !== at.left) lock.style.setProperty("--dial-lock-left", at.left);
  if (lock.style.getPropertyValue("--dial-lock-top") !== at.top) lock.style.setProperty("--dial-lock-top", at.top);
}
function trackLabelEnd(host, lock) {
  const measure = () => place(lock, placeOf(host));
  const observer = new ResizeObserver(measure);
  observer.observe(host);
  host.addEventListener("pointerenter", measure);
  host.addEventListener("focusin", measure);
  return () => {
    observer.disconnect();
    host.removeEventListener("pointerenter", measure);
    host.removeEventListener("focusin", measure);
  };
}
var waiting = /* @__PURE__ */ new Map();
function addForTab(event) {
  if (event.key !== "Tab") return;
  const adds = [...waiting].map(([host, add]) => [add, placeOf(host)]);
  for (const [add, at] of adds) add(at);
}
function wait(host, add) {
  if (waiting.size === 0) document.addEventListener("keydown", addForTab, true);
  waiting.set(host, add);
}
function stopWaiting(host) {
  if (waiting.delete(host) && waiting.size === 0) document.removeEventListener("keydown", addForTab, true);
}
function shakeLock(lock) {
  const svg2 = lock.querySelector("svg");
  if (typeof svg2?.animate !== "function") return;
  svg2.getAnimations().forEach((animation) => animation.cancel());
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  svg2.animate(
    reduced ? { opacity: [1, 0.4, 1] } : { transform: ["none", "translateX(-2px) rotate(-10deg)", "translateX(2px) rotate(9deg)", "translateX(-1px) rotate(-6deg)", "translateX(1px) rotate(3deg)", "none"] },
    { duration: 275, easing: "ease-out" }
  );
}
function blockLocked(content, onTry) {
  const block = (event) => {
    if (event.target instanceof Element && event.target.closest(LOCK)) return;
    if (event instanceof KeyboardEvent && PASSING_KEYS.includes(event.key)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (event.type === "pointerdown" || event instanceof KeyboardEvent && !event.repeat) onTry();
  };
  for (const name of EVENTS) content.addEventListener(name, block, true);
  content.setAttribute("data-control-locked", "true");
  return () => {
    for (const name of EVENTS) content.removeEventListener(name, block, true);
    content.removeAttribute("data-control-locked");
  };
}
function mountLock(host, initial, content = host) {
  let props = initial;
  let unblock;
  let button2;
  let untrack;
  function add(at = placeOf(host)) {
    if (button2) return;
    stopWaiting(host);
    host.removeEventListener("pointerenter", enter);
    host.removeEventListener("focusin", enter);
    button2 = document.createElement("button");
    button2.type = "button";
    button2.className = "dialkit-lock";
    button2.dataset.hint = HINTS.lock;
    button2.innerHTML = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${SHACKLE}" /><path d="${BODY}" /></svg>`;
    button2.addEventListener("click", (event) => {
      event.stopPropagation();
      props.onToggle(!props.locked);
    });
    render();
    place(button2, at);
    host.dataset.lockHost = "";
    host.append(button2);
    untrack = trackLabelEnd(host, button2);
  }
  function enter() {
    add();
  }
  function render() {
    button2?.setAttribute("aria-label", `${props.locked ? "Unlock" : "Lock"} ${props.label}`);
    button2?.setAttribute("aria-pressed", String(props.locked));
    if (props.locked && content) {
      unblock ?? (unblock = blockLocked(content, shake));
    } else {
      unblock?.();
      unblock = void 0;
    }
  }
  function shake() {
    if (button2) shakeLock(button2);
  }
  const inUse = props.locked || host.matches(":hover") || host.contains(document.activeElement);
  if (inUse || !window.matchMedia("(hover: hover)").matches) {
    add();
  } else {
    render();
    host.addEventListener("pointerenter", enter);
    host.addEventListener("focusin", enter);
    wait(host, add);
  }
  return {
    shake,
    update(next) {
      props = next;
      if (props.locked) add();
      render();
    },
    destroy() {
      stopWaiting(host);
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("focusin", enter);
      unblock?.();
      untrack?.();
      button2?.remove();
      delete host.dataset.lockHost;
    }
  };
}

// src/components/LockRow.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function LockButton({ target, host, content = host }) {
  const { panelId, paths, label } = target;
  const locked = useLocked(panelId, paths);
  const control = (0, import_react7.useRef)();
  const props = { label, locked, onToggle: (next) => DialStore.setLocked(panelId, paths, next) };
  const latest = (0, import_react7.useRef)(props);
  latest.current = props;
  (0, import_react7.useEffect)(() => {
    if (!host.current) return;
    const lock = mountLock(host.current, latest.current, content.current);
    control.current = lock;
    return () => {
      lock.destroy();
      control.current = void 0;
    };
  }, [host, content]);
  (0, import_react7.useEffect)(() => {
    control.current?.update(latest.current);
  });
  return null;
}
function LockRow({ target, className = "", children }) {
  const host = (0, import_react7.useRef)(null);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { ref: host, className: `dialkit-lock-row ${className}`, children: [
    children,
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(LockButton, { target, host })
  ] });
}

// src/components/Folder.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function Folder({ title, children, open, defaultOpen = true, isRoot = false, inline = false, onOpenChange, toolbar, meta, actions, headerRow, panelHeightOffset = 0, onReset, changed = false, onRandomize, lock, hint: hint2, onClose }) {
  const headerHint = hint2 ?? (isRoot && !inline ? onClose ? HINTS.panelClose : HINTS.panel : void 0);
  useHints(!!headerHint || !isRoot && (!!onReset || !!onRandomize));
  const [localOpen, setIsOpen] = (0, import_react8.useState)(defaultOpen);
  const isOpen = open ?? localOpen;
  const resyncPresence = usePresenceResync();
  const isCollapsed = !isOpen;
  const contentRef = (0, import_react8.useRef)(null);
  const headerRef = (0, import_react8.useRef)(null);
  const sectionRef = (0, import_react8.useRef)(null);
  const lockHeaderRef = (0, import_react8.useRef)(null);
  const lockContentRef = (0, import_react8.useRef)(null);
  const sectionTransition = (0, import_react8.useRef)(null);
  const isSection = !isRoot && !!toolbar;
  const hasDice = !isRoot && !!onRandomize;
  const [contentHeight, setContentHeight] = (0, import_react8.useState)(void 0);
  const [windowHeight, setWindowHeight] = (0, import_react8.useState)(typeof window !== "undefined" ? window.innerHeight : 800);
  (0, import_react8.useLayoutEffect)(() => {
    if (!isSection || !sectionRef.current) return;
    const transition = createPanelSectionTransition(sectionRef.current, isOpen);
    sectionTransition.current = transition;
    return () => {
      transition.destroy();
      sectionTransition.current = null;
    };
  }, [isSection]);
  (0, import_react8.useLayoutEffect)(() => {
    sectionTransition.current?.setOpen(isOpen);
  }, [isOpen]);
  (0, import_react8.useEffect)(() => {
    if (!isRoot) return;
    const onResize = () => setWindowHeight(window.innerHeight);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [isRoot]);
  (0, import_react8.useEffect)(() => {
    const el = contentRef.current;
    if (!el) return;
    const stopHeader = observePanelHeader(el);
    const stopFades = observeScrollFades(el);
    const ro = new ResizeObserver(() => {
      if (isOpen) {
        const h = measurePanelHeight(el);
        setContentHeight((prev) => prev === h ? prev : h);
      }
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      stopHeader();
      stopFades();
    };
  }, [isOpen]);
  const handleToggle = () => {
    if (inline && isRoot) return;
    if (isRoot && isOpen && onClose) {
      onClose();
      return;
    }
    const next = !isOpen;
    setIsOpen(next);
    onOpenChange?.(next);
  };
  const folderContent = /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
    "div",
    {
      ref: isRoot ? contentRef : isSection ? sectionRef : void 0,
      className: `dialkit-folder ${isRoot ? "dialkit-folder-root" : toolbar ? "dialkit-folder-section" : ""}`,
      "data-open": String(isOpen),
      "data-dice": hasDice ? "" : void 0,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { ref: lockHeaderRef, className: `dialkit-folder-header ${isRoot ? "dialkit-panel-header" : ""}`, "data-reset": !isRoot && onReset ? "" : void 0, "data-dice": hasDice ? "" : void 0, "data-actions": !isRoot && actions ? "" : void 0, onClick: handleToggle, children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { ref: headerRef, className: "dialkit-folder-header-top", "data-hint": headerHint, role: inline && isRoot ? void 0 : "button", tabIndex: inline && isRoot ? void 0 : 0, "aria-label": !isRoot && meta ? `${title}, ${meta}` : title, "aria-expanded": isOpen, onKeyDown: (e) => activateOnKey(e, handleToggle), children: [
            isRoot ? isOpen && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dialkit-folder-title-row", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dialkit-folder-title dialkit-folder-title-root", children: title }) }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "dialkit-folder-title-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dialkit-folder-title", children: title }),
              meta && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "dialkit-folder-meta", children: meta })
            ] }),
            isRoot && !inline && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "svg",
              {
                className: "dialkit-panel-icon",
                viewBox: isOpen ? "0 0 24 24" : "0 0 16 16",
                fill: "none",
                children: isOpen ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: ICON_CLOSE, stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { opacity: "0.5", d: ICON_PANEL.path, fill: "currentColor" }),
                  ICON_PANEL.circles.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("circle", { cx: c.cx, cy: c.cy, r: c.r, fill: "currentColor", stroke: "currentColor", strokeWidth: "1.25" }, i))
                ] })
              }
            ),
            !isRoot && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              import_react9.motion.svg,
              {
                className: "dialkit-folder-icon",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2.5",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                initial: false,
                animate: { rotate: isOpen ? 180 : 0 },
                transition: { type: "spring", visualDuration: 0.35, bounce: 0.15 },
                children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d: ICON_CHEVRON })
              }
            )
          ] }),
          !isRoot && onReset && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              type: "button",
              className: "dialkit-folder-reset",
              "aria-label": `Reset ${title}`,
              "data-hint": HINTS.sectionReset,
              "data-changed": String(changed),
              onClick: (e) => {
                e.stopPropagation();
                headerRef.current?.focus();
                onReset();
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: ICON_RESET.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("path", { d }, i)) })
            }
          ),
          hasDice && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DiceButton, { title, onRandomize }),
          !isRoot && lock && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(LockButton, { target: lock, host: lockHeaderRef, content: lockContentRef }, String(isOpen)),
          actions && !isRoot && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dialkit-folder-actions", children: actions }),
          isSection ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dialkit-panel-section-toolbar-clip", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dialkit-panel-section-toolbar", onClick: (e) => e.stopPropagation(), children: toolbar }) }) : toolbar && isOpen ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dialkit-panel-toolbar", onClick: (e) => e.stopPropagation(), children: toolbar }) : null
        ] }),
        headerRow && !isRoot && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dialkit-folder-header-row", children: headerRow }),
        isSection ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dialkit-folder-content", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dialkit-folder-inner", children }) }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_react9.AnimatePresence, { initial: false, onExitComplete: resyncPresence, children: isOpen && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          import_react9.motion.div,
          {
            ref: lockContentRef,
            className: "dialkit-folder-content",
            initial: isRoot ? void 0 : { height: 0 },
            animate: isRoot ? void 0 : { height: "auto" },
            exit: isRoot ? void 0 : { height: 0 },
            transition: isRoot ? void 0 : { type: "spring", visualDuration: 0.35, bounce: 0.1 },
            children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dialkit-folder-inner", children })
          }
        ) })
      ]
    }
  );
  if (isRoot) {
    if (inline) {
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "dialkit-panel-inner dialkit-panel-inline", children: folderContent });
    }
    const panelStyle = isOpen ? { width: 280, height: contentHeight !== void 0 ? Math.min(contentHeight + panelHeightOffset, windowHeight - 32) : "auto", borderRadius: 14, boxShadow: "var(--dial-shadow)", cursor: void 0, overflowY: "auto" } : { width: 42, height: 42, borderRadius: "50%", boxSizing: "border-box", boxShadow: "var(--dial-shadow-collapsed)", overflow: "hidden", cursor: "pointer" };
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      import_react9.motion.div,
      {
        className: "dialkit-panel-inner",
        tabIndex: -1,
        style: panelStyle,
        onClick: !isOpen ? handleToggle : void 0,
        "data-collapsed": isCollapsed,
        whileTap: !isOpen ? { scale: 0.9 } : void 0,
        transition: { type: "spring", visualDuration: 0.15, bounce: 0.3 },
        children: folderContent
      }
    );
  }
  return folderContent;
}

// src/components/Panel.tsx
var import_react36 = require("react");
var import_react37 = require("motion/react");

// src/copy-instruction.ts
function buildCopyInstruction(hookName, panelName, values) {
  const jsonStr = JSON.stringify(Object.fromEntries(
    Object.entries(values).filter(([path]) => !path.endsWith(".__mode"))
  ), null, 2);
  if (hookName === "useDialTimeline" || hookName === "createDialTimeline") {
    return `Update the ${hookName} configuration for "${panelName}" with these values:

\`\`\`json
${jsonStr}
\`\`\`

Apply these values as the new defaults in the ${hookName} call. Keep the existing \`clip.current\` bindings while this timeline is being authored; do not convert the animation or remove DialKit yet.

Add this comment immediately above the ${hookName} call as a production handoff note:

\`\`\`tsx
// TODO(production): DialKit's clip.current values are the scrubbable authoring preview.
// Replace them with equivalent real Motion animations using the tuned timeline
// timings and transitions, then remove ${hookName} and <DialTimeline />.
\`\`\``;
  }
  return `Update the ${hookName} configuration for "${panelName}" with these values:

\`\`\`json
${jsonStr}
\`\`\`

Apply these values as the new defaults in the ${hookName} call.`;
}

// src/components/ControlRenderer.tsx
var import_react30 = require("react");
var import_react31 = require("motion/react");

// src/control-presence.ts
function mergeControls(rendered, controls) {
  const present = new Set(controls.map((control) => control.path));
  const rows2 = [...controls];
  let previous;
  for (const row of rendered) {
    if (!present.has(row.path)) {
      rows2.splice(previous === void 0 ? 0 : rows2.findIndex((control) => control.path === previous) + 1, 0, row);
    }
    previous = row.path;
  }
  return rows2;
}
var OWN_FOLDER = ["spring", "transition", "background"];
function heldBy(control) {
  if (OWN_FOLDER.includes(control.type)) return "folder";
  if (control.type !== "folder") return void 0;
  return control.fields ? "fields" : "folder";
}

// src/components/ShortcutListener.tsx
var import_react10 = require("react");

// src/shortcut-utils.ts
function getEffectiveStep(control, shortcut) {
  const min = control.min ?? 0;
  const max = control.max ?? 1;
  const range = max - min;
  const mode = shortcut.mode ?? "normal";
  return mode === "fine" ? range * 0.01 : mode === "coarse" ? range * 0.1 : control.step ?? 1;
}
function applySliderDelta(panelId, path, control, effectiveStep, direction) {
  const currentValue = DialStore.getValue(panelId, path);
  const min = control.min ?? 0;
  const max = control.max ?? 1;
  const newValue = Math.max(min, Math.min(max, currentValue + direction * effectiveStep));
  DialStore.updateValue(panelId, path, roundValue(newValue, effectiveStep, min, max), { source: "user" });
}
function snapToDecile(rawValue, min, max) {
  const normalized = (rawValue - min) / (max - min);
  const nearest2 = Math.round(normalized * 10) / 10;
  if (Math.abs(normalized - nearest2) <= 0.03125) {
    return min + nearest2 * (max - min);
  }
  return rawValue;
}
function isInputFocused() {
  const el = document.activeElement;
  if (!el) return false;
  const tag = el.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA") return true;
  if (el.closest('select, button, [role="slider"], [role="radio"], [role="listbox"], [role="menu"], [role="menuitem"], [role="menuitemradio"], [role="button"]')) return true;
  if (el.contentEditable === "true") return true;
  return false;
}
function getActiveModifier(e) {
  if (e.altKey) return "alt";
  if (e.shiftKey) return "shift";
  if (e.metaKey) return "meta";
  return void 0;
}
function findControl(controls, path) {
  for (const control of controls) {
    if (control.path === path) return control;
    if (control.type === "folder" && control.children) {
      const found = findControl(control.children, path);
      if (found) return found;
    }
  }
  return null;
}
var DRAG_SENSITIVITY = 4;
function formatInteractionLabel(interaction) {
  switch (interaction) {
    case "drag":
      return "Drag";
    case "move":
      return "Move";
    case "scroll-only":
      return "Scroll";
    default:
      return "Scroll";
  }
}
function formatSliderShortcut(sc) {
  const interaction = sc.interaction ?? "scroll";
  const actionLabel = formatInteractionLabel(interaction);
  if (!sc.key) return actionLabel;
  const mod = formatModifier(sc.modifier);
  return `${mod}${sc.key.toUpperCase()}+${actionLabel}`;
}
function formatToggleShortcut(sc) {
  if (!sc.key) return "Press";
  const mod = formatModifier(sc.modifier);
  return `${mod}${sc.key.toUpperCase()}`;
}
function formatModifier(modifier) {
  return modifier === "alt" ? "\u2325" : modifier === "shift" ? "\u21E7" : modifier === "meta" ? "\u2318" : "";
}

// src/components/ShortcutListener.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var ShortcutContext = (0, import_react10.createContext)({ activePanelId: null, activePath: null });
function ShortcutListener({ children }) {
  const [activeShortcut, setActiveShortcutState] = (0, import_react10.useState)({ activePanelId: null, activePath: null });
  const setActiveShortcut = (0, import_react10.useCallback)((next) => {
    setActiveShortcutState(
      (prev) => prev.activePanelId === next.activePanelId && prev.activePath === next.activePath ? prev : next
    );
  }, []);
  const activeKeysRef = (0, import_react10.useRef)(/* @__PURE__ */ new Set());
  const isDraggingRef = (0, import_react10.useRef)(false);
  const lastMouseXRef = (0, import_react10.useRef)(null);
  const dragAccumulatorRef = (0, import_react10.useRef)(0);
  const resolveActiveTarget = (0, import_react10.useCallback)((interaction) => {
    for (const key of activeKeysRef.current) {
      const panels = DialStore.getPanels();
      for (const panel of panels) {
        for (const [path, shortcut] of Object.entries(panel.shortcuts)) {
          if (!shortcut.key) continue;
          if (shortcut.key.toLowerCase() !== key) continue;
          if ((shortcut.interaction ?? "scroll") !== interaction) continue;
          const control = findControl(panel.controls, path);
          if (control && control.type === "slider") {
            return { panelId: panel.id, path, control, shortcut };
          }
        }
      }
    }
    return null;
  }, []);
  (0, import_react10.useEffect)(() => {
    const handleKeyDown = (e) => {
      if (isInputFocused()) return;
      const key = e.key.toLowerCase();
      if (key === "arrowleft" || key === "arrowright" || key === "arrowup" || key === "arrowdown") {
        if (activeKeysRef.current.size > 0) {
          const target2 = resolveActiveTarget("scroll") || resolveActiveTarget("drag") || resolveActiveTarget("move");
          if (target2 && target2.control.type === "slider") {
            e.preventDefault();
            const direction = key === "arrowright" || key === "arrowup" ? 1 : -1;
            const effectiveStep = getEffectiveStep(target2.control, target2.shortcut);
            applySliderDelta(target2.panelId, target2.path, target2.control, effectiveStep, direction);
            return;
          }
        }
      }
      const wasAlreadyHeld = activeKeysRef.current.has(key);
      activeKeysRef.current.add(key);
      const modifier = getActiveModifier(e);
      const target = DialStore.resolveShortcutTarget(key, modifier);
      if (target) {
        setActiveShortcut({ activePanelId: target.panelId, activePath: target.path });
        if (!wasAlreadyHeld && target.control.type === "toggle") {
          const currentValue = DialStore.getValue(target.panelId, target.path);
          DialStore.updateValue(target.panelId, target.path, !currentValue, { source: "user" });
        }
      }
      if (!wasAlreadyHeld) {
        lastMouseXRef.current = null;
        dragAccumulatorRef.current = 0;
      }
    };
    const handleKeyUp = (e) => {
      const key = e.key.toLowerCase();
      activeKeysRef.current.delete(key);
      isDraggingRef.current = false;
      lastMouseXRef.current = null;
      dragAccumulatorRef.current = 0;
      if (activeKeysRef.current.size === 0) {
        setActiveShortcut({ activePanelId: null, activePath: null });
      } else {
        let found = false;
        for (const remainingKey of activeKeysRef.current) {
          const modifier = getActiveModifier(e);
          const target = DialStore.resolveShortcutTarget(remainingKey, modifier);
          if (target) {
            setActiveShortcut({ activePanelId: target.panelId, activePath: target.path });
            found = true;
            break;
          }
        }
        if (!found) {
          setActiveShortcut({ activePanelId: null, activePath: null });
        }
      }
    };
    const handleWheel = (e) => {
      if (isInputFocused()) return;
      const modifier = getActiveModifier(e);
      if (activeKeysRef.current.size > 0) {
        for (const key of activeKeysRef.current) {
          const target = DialStore.resolveShortcutTarget(key, modifier);
          if (!target) continue;
          const { panelId, path, control } = target;
          const interaction = control.shortcut?.interaction ?? "scroll";
          if (interaction !== "scroll" || control.type !== "slider") continue;
          e.preventDefault();
          const effectiveStep = getEffectiveStep(control, control.shortcut);
          const direction = e.deltaY > 0 ? -1 : 1;
          applySliderDelta(panelId, path, control, effectiveStep, direction);
          return;
        }
      }
      const scrollOnlyTargets = DialStore.resolveScrollOnlyTargets();
      for (const { panelId, path, control, shortcut } of scrollOnlyTargets) {
        if (control.type !== "slider") continue;
        e.preventDefault();
        const effectiveStep = getEffectiveStep(control, shortcut);
        const direction = e.deltaY > 0 ? -1 : 1;
        applySliderDelta(panelId, path, control, effectiveStep, direction);
        return;
      }
    };
    const handleMouseDown = (e) => {
      if (isInputFocused()) return;
      if (activeKeysRef.current.size === 0) return;
      const target = resolveActiveTarget("drag");
      if (target) {
        isDraggingRef.current = true;
        lastMouseXRef.current = e.clientX;
        dragAccumulatorRef.current = 0;
        e.preventDefault();
      }
    };
    const handleMouseUp = () => {
      isDraggingRef.current = false;
      lastMouseXRef.current = null;
      dragAccumulatorRef.current = 0;
    };
    const handleMouseMove = (e) => {
      if (isInputFocused()) return;
      if (activeKeysRef.current.size === 0) return;
      if (isDraggingRef.current) {
        const target = resolveActiveTarget("drag");
        if (target && lastMouseXRef.current !== null) {
          const deltaX = e.clientX - lastMouseXRef.current;
          lastMouseXRef.current = e.clientX;
          dragAccumulatorRef.current += deltaX;
          const effectiveStep = getEffectiveStep(target.control, target.shortcut);
          const steps = Math.trunc(dragAccumulatorRef.current / DRAG_SENSITIVITY);
          if (steps !== 0) {
            dragAccumulatorRef.current -= steps * DRAG_SENSITIVITY;
            applySliderDelta(target.panelId, target.path, target.control, effectiveStep, steps);
          }
        }
        return;
      }
      const moveTarget = resolveActiveTarget("move");
      if (moveTarget) {
        if (lastMouseXRef.current === null) {
          lastMouseXRef.current = e.clientX;
          return;
        }
        const deltaX = e.clientX - lastMouseXRef.current;
        lastMouseXRef.current = e.clientX;
        dragAccumulatorRef.current += deltaX;
        const effectiveStep = getEffectiveStep(moveTarget.control, moveTarget.shortcut);
        const steps = Math.trunc(dragAccumulatorRef.current / DRAG_SENSITIVITY);
        if (steps !== 0) {
          dragAccumulatorRef.current -= steps * DRAG_SENSITIVITY;
          applySliderDelta(moveTarget.panelId, moveTarget.path, moveTarget.control, effectiveStep, steps);
        }
      }
    };
    const handleWindowBlur = () => {
      activeKeysRef.current.clear();
      isDraggingRef.current = false;
      lastMouseXRef.current = null;
      dragAccumulatorRef.current = 0;
      setActiveShortcut({ activePanelId: null, activePath: null });
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("blur", handleWindowBlur);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("blur", handleWindowBlur);
    };
  }, [resolveActiveTarget]);
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ShortcutContext.Provider, { value: activeShortcut, children });
}

// src/randomize.ts
var COLORS = ["#ffb19a", "#7ad8ec", "#bdb0fb", "#fbc165"];
var pick = (list) => list[Math.floor(Math.random() * list.length)];
function sample(min, max, step) {
  const steps = Math.floor((max - min) / step + 1e-9);
  return roundValue(min + Math.floor(Math.random() * (steps + 1)) * step, step, min, max);
}
function canRandomize(control) {
  switch (control.type) {
    case "slider":
    case "toggle":
    case "color":
    case "pad":
    case "anchor":
      return true;
    case "select":
      return !control.multiple && !!control.options?.length;
    default:
      return false;
  }
}
function randomValue(control) {
  switch (control.type) {
    case "slider":
      return sample(control.min ?? 0, control.max ?? 1, control.step || 0.01);
    case "toggle":
      return Math.random() < 0.5;
    case "color":
      return pick(COLORS);
    case "anchor":
      return { x: pick(ANCHOR_COLUMNS), y: pick(ANCHOR_ROWS) };
    case "pad": {
      const x = resolvePadAxis(control.pad?.x);
      const y = resolvePadAxis(control.pad?.y);
      return { x: snapPadAxis(sample(x.min, x.max, x.step), x), y: snapPadAxis(sample(y.min, y.max, y.step), y) };
    }
    case "select": {
      if (!control.options?.length) return void 0;
      const option = pick(control.options);
      return typeof option === "string" ? option : option.value;
    }
    default:
      return void 0;
  }
}
function randomizable(rows2) {
  return rows2.flatMap(({ panelId, control }) => control.type === "folder" ? randomizable((control.dice === false ? [] : control.children ?? []).map((child) => ({ panelId, control: child }))) : canRandomize(control) ? [{ panelId, control }] : []);
}
function randomize(rows2) {
  const updates = /* @__PURE__ */ new Map();
  for (const { panelId, control } of randomizable(rows2)) {
    const value = randomValue(control);
    if (value === void 0) continue;
    updates.set(panelId, { ...updates.get(panelId), [control.path]: value });
  }
  for (const [panelId, values] of updates) DialStore.updateValues(panelId, values, { source: "user" });
}
function rollOf(dice, title, rows2) {
  if (!dice || randomizable(rows2).length === 0) return void 0;
  const roll = () => randomize(rows2);
  return dice === true ? roll : () => dice(title, roll);
}

// src/components/Slider.tsx
var import_react11 = require("react");
var import_react12 = require("motion/react");

// src/slider-start.ts
function createSliderStart(initial) {
  let start = initial;
  let shown = initial;
  let edited = false;
  return {
    /** Tells the value the slider shows now. */
    show(value) {
      if (value === shown) return;
      shown = value;
      if (!edited) start = value;
      edited = false;
    },
    /** Tells that the slider itself is about to send `value`. */
    edit(value) {
      edited = value !== shown;
    },
    value: () => start
  };
}
function startNumber(panelId, path, key) {
  const start = DialStore.getStartValue(panelId, path);
  const value = key === void 0 ? start : start?.[key];
  return typeof value === "number" ? value : void 0;
}

// src/components/Slider.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
var CLICK_THRESHOLD = 3;
var DEAD_ZONE = 32;
var MAX_CURSOR_RANGE = 200;
var MAX_STRETCH = 8;
var SNAP_SPRING = { type: "spring", stiffness: 300, damping: 25, mass: 0.8 };
function Slider({
  label,
  value,
  onChange: sendChange,
  min = 0,
  max = 1,
  step = 0.01,
  unit,
  shortcut,
  shortcutActive,
  hint: hint2,
  resetTo
}) {
  if (typeof value !== "number" || !Number.isFinite(value)) value = min;
  useHints(!!hint2);
  const [start] = (0, import_react11.useState)(() => createSliderStart(value));
  start.show(value);
  const onChange = (0, import_react11.useCallback)((next) => {
    start.edit(next);
    sendChange(next);
  }, [start, sendChange]);
  const wrapperRef = (0, import_react11.useRef)(null);
  const trackRef = (0, import_react11.useRef)(null);
  const inputRef = (0, import_react11.useRef)(null);
  const editingEnded = (0, import_react11.useRef)(false);
  const labelRef = (0, import_react11.useRef)(null);
  const valueSpanRef = (0, import_react11.useRef)(null);
  const [isInteracting, setIsInteracting] = (0, import_react11.useState)(false);
  const [isDragging, setIsDragging] = (0, import_react11.useState)(false);
  const [isHovered, setIsHovered] = (0, import_react11.useState)(false);
  const [isValueHovered, setIsValueHovered] = (0, import_react11.useState)(false);
  const [isValueEditable, setIsValueEditable] = (0, import_react11.useState)(false);
  const [showInput, setShowInput] = (0, import_react11.useState)(false);
  const [inputValue, setInputValue] = (0, import_react11.useState)("");
  const hoverTimeoutRef = (0, import_react11.useRef)(null);
  const pointerDownPos = (0, import_react11.useRef)(null);
  const isClickRef = (0, import_react11.useRef)(true);
  const animRef = (0, import_react11.useRef)(null);
  const wrapperRectRef = (0, import_react11.useRef)(null);
  const scaleRef = (0, import_react11.useRef)(1);
  const percentage = (value - min) / (max - min) * 100;
  const isActive = isInteracting || isHovered;
  const fillPercent = (0, import_react12.useMotionValue)(percentage);
  const fillWidth = (0, import_react12.useTransform)(fillPercent, (pct) => `${pct}%`);
  const handleLeft = (0, import_react12.useTransform)(
    fillPercent,
    (pct) => `max(5px, calc(${pct}% - 9px))`
  );
  const rubberStretchPx = (0, import_react12.useMotionValue)(0);
  const rubberBandWidth = (0, import_react12.useTransform)(
    rubberStretchPx,
    (stretch) => `calc(100% + ${Math.abs(stretch)}px)`
  );
  const rubberBandX = (0, import_react12.useTransform)(
    rubberStretchPx,
    (stretch) => stretch < 0 ? stretch : 0
  );
  const seenResetCount = (0, import_react11.useRef)(DialStore.getResetCount());
  (0, import_react11.useEffect)(() => {
    const resetCount = DialStore.getResetCount();
    const isReset = seenResetCount.current !== resetCount && performance.now() - DialStore.getLastResetAt() < 150;
    seenResetCount.current = resetCount;
    if (isInteracting) return;
    if (isReset && fillPercent.get() !== percentage) {
      animRef.current?.stop();
      animRef.current = (0, import_react12.animate)(fillPercent, percentage, {
        ...SNAP_SPRING,
        onComplete: () => {
          animRef.current = null;
        }
      });
    } else if (!animRef.current) {
      fillPercent.jump(percentage);
    }
  }, [percentage, isInteracting, fillPercent]);
  const positionToValue = (0, import_react11.useCallback)(
    (clientX) => {
      const rect = wrapperRectRef.current;
      if (!rect) return value;
      const screenX = clientX - rect.left;
      const sceneX = screenX / scaleRef.current;
      const nativeWidth = wrapperRef.current ? wrapperRef.current.offsetWidth : rect.width;
      const percent = Math.max(0, Math.min(1, sceneX / nativeWidth));
      const rawValue = min + percent * (max - min);
      return Math.max(min, Math.min(max, rawValue));
    },
    [min, max, value]
  );
  const percentFromValue = (0, import_react11.useCallback)(
    (v) => (v - min) / (max - min) * 100,
    [min, max]
  );
  const computeRubberStretch = (0, import_react11.useCallback)(
    (clientX, sign) => {
      const rect = wrapperRectRef.current;
      if (!rect) return 0;
      const distancePast = sign < 0 ? rect.left - clientX : clientX - rect.right;
      const overflow = Math.max(0, distancePast - DEAD_ZONE);
      return sign * MAX_STRETCH * Math.sqrt(Math.min(overflow / MAX_CURSOR_RANGE, 1));
    },
    []
  );
  const handlePointerDown = (0, import_react11.useCallback)(
    (e) => {
      if (showInput || e.button !== 0) return;
      e.preventDefault();
      e.target.setPointerCapture(e.pointerId);
      pointerDownPos.current = { x: e.clientX, y: e.clientY };
      isClickRef.current = true;
      setIsInteracting(true);
      if (wrapperRef.current) {
        wrapperRectRef.current = wrapperRef.current.getBoundingClientRect();
        const nativeWidth = wrapperRef.current.offsetWidth;
        scaleRef.current = wrapperRectRef.current.width / nativeWidth;
      }
    },
    [showInput]
  );
  const handlePointerMove = (0, import_react11.useCallback)(
    (e) => {
      if (!isInteracting || !pointerDownPos.current) return;
      const dx = e.clientX - pointerDownPos.current.x;
      const dy = e.clientY - pointerDownPos.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (isClickRef.current && distance > CLICK_THRESHOLD) {
        isClickRef.current = false;
        setIsDragging(true);
      }
      if (!isClickRef.current) {
        const rect = wrapperRectRef.current;
        if (rect) {
          if (e.clientX < rect.left) {
            rubberStretchPx.jump(computeRubberStretch(e.clientX, -1));
          } else if (e.clientX > rect.right) {
            rubberStretchPx.jump(computeRubberStretch(e.clientX, 1));
          } else {
            rubberStretchPx.jump(0);
          }
        }
        const newValue = positionToValue(e.clientX);
        const newPct = percentFromValue(newValue);
        if (animRef.current) {
          animRef.current.stop();
          animRef.current = null;
        }
        fillPercent.jump(newPct);
        onChange(roundValue(newValue, step, min, max));
      }
    },
    [
      isInteracting,
      positionToValue,
      percentFromValue,
      onChange,
      fillPercent,
      rubberStretchPx,
      computeRubberStretch,
      min,
      max,
      step
    ]
  );
  const handlePointerUp = (0, import_react11.useCallback)(
    (e) => {
      if (!isInteracting) return;
      if (isClickRef.current) {
        const rawValue = positionToValue(e.clientX);
        const discreteSteps2 = (max - min) / step;
        const snappedValue = discreteSteps2 <= 10 ? Math.max(min, Math.min(max, min + Math.round((rawValue - min) / step) * step)) : snapToDecile(rawValue, min, max);
        const newPct = percentFromValue(snappedValue);
        if (animRef.current) {
          animRef.current.stop();
        }
        animRef.current = (0, import_react12.animate)(fillPercent, newPct, {
          ...SNAP_SPRING,
          onComplete: () => {
            animRef.current = null;
          }
        });
        onChange(roundValue(snappedValue, step, min, max));
      }
      if (rubberStretchPx.get() !== 0) {
        (0, import_react12.animate)(rubberStretchPx, 0, {
          type: "spring",
          visualDuration: 0.35,
          bounce: 0.15
        });
      }
      setIsInteracting(false);
      setIsDragging(false);
      pointerDownPos.current = null;
    },
    [
      isInteracting,
      positionToValue,
      percentFromValue,
      onChange,
      min,
      max,
      step,
      fillPercent,
      rubberStretchPx
    ]
  );
  const handleDoubleClick = () => {
    if (showInput) return;
    const next = Math.max(min, Math.min(max, resetTo?.() ?? start.value()));
    animRef.current?.stop();
    animRef.current = (0, import_react12.animate)(fillPercent, percentFromValue(next), {
      ...SNAP_SPRING,
      onComplete: () => {
        animRef.current = null;
      }
    });
    onChange(next);
  };
  const handlePointerCancel = () => {
    if (!pointerDownPos.current) return;
    rubberStretchPx.jump(0);
    setIsInteracting(false);
    setIsDragging(false);
    pointerDownPos.current = null;
  };
  (0, import_react11.useEffect)(() => () => {
    animRef.current?.stop();
  }, []);
  (0, import_react11.useEffect)(() => {
    if (isValueHovered && !showInput && !isValueEditable) {
      hoverTimeoutRef.current = setTimeout(() => {
        setIsValueEditable(true);
      }, 800);
    } else if (!isValueHovered && !showInput) {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
        hoverTimeoutRef.current = null;
      }
      setIsValueEditable(false);
    }
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, [isValueHovered, showInput, isValueEditable]);
  (0, import_react11.useEffect)(() => {
    if (showInput && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [showInput]);
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };
  const handleInputSubmit = () => {
    if (editingEnded.current) return;
    editingEnded.current = true;
    const parsed = parseFloat(inputValue);
    if (!isNaN(parsed)) {
      const clamped = Math.max(min, Math.min(max, parsed));
      onChange(roundValue(clamped, step, min, max));
    }
    setShowInput(false);
    setIsValueHovered(false);
    setIsValueEditable(false);
  };
  const handleValueClick = (e) => {
    if (isValueEditable) {
      e.stopPropagation();
      e.preventDefault();
      editingEnded.current = false;
      setShowInput(true);
      setInputValue(value.toFixed(decimalsForStep(step, min, max)));
    }
  };
  const handleInputKeyDown = (e) => {
    e.stopPropagation();
    if (e.key !== "Enter" && e.key !== "Escape") return;
    e.preventDefault();
    if (e.key === "Enter") handleInputSubmit();
    else {
      editingEnded.current = true;
      setShowInput(false);
      setIsValueHovered(false);
    }
    queueMicrotask(() => trackRef.current?.focus({ preventScroll: true }));
  };
  const handleInputBlur = () => {
    handleInputSubmit();
  };
  const displayValue = value.toFixed(decimalsForStep(step, min, max));
  const HANDLE_BUFFER = 8;
  const LABEL_CSS_LEFT = 10;
  const VALUE_CSS_RIGHT = 12;
  let leftThreshold = 30;
  let rightThreshold = 78;
  const trackWidth = wrapperRef.current?.offsetWidth;
  if (trackWidth && trackWidth > 0) {
    if (labelRef.current) {
      leftThreshold = (LABEL_CSS_LEFT + labelRef.current.offsetWidth + HANDLE_BUFFER) / trackWidth * 100;
    }
    if (valueSpanRef.current) {
      rightThreshold = (trackWidth - VALUE_CSS_RIGHT - valueSpanRef.current.offsetWidth - HANDLE_BUFFER) / trackWidth * 100;
    }
  }
  const valueDodge = percentage < leftThreshold || percentage > rightThreshold;
  const handleOpacity = !isActive ? 0 : valueDodge ? 0.1 : isDragging ? 0.9 : 0.5;
  const discreteSteps = (max - min) / step;
  const hashMarks = discreteSteps <= 10 ? Array.from({ length: discreteSteps - 1 }, (_, i) => {
    const pct = (i + 1) * step / (max - min) * 100;
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      "div",
      {
        className: "dialkit-slider-hashmark",
        style: { left: `${pct}%` }
      },
      i
    );
  }) : Array.from({ length: 9 }, (_, i) => {
    const pct = (i + 1) * 10;
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      "div",
      {
        className: "dialkit-slider-hashmark",
        style: { left: `${pct}%` }
      },
      i
    );
  });
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { ref: wrapperRef, className: "dialkit-slider-wrapper", "data-hint": hint2, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
    import_react12.motion.div,
    {
      ref: trackRef,
      className: `dialkit-slider ${isActive ? "dialkit-slider-active" : ""}`,
      role: "slider",
      tabIndex: showInput ? -1 : 0,
      "aria-label": label,
      "aria-valuemin": min,
      "aria-valuemax": max,
      "aria-valuenow": value,
      "aria-valuetext": `${displayValue}${unit ? ` ${unit}` : ""}`,
      onKeyDown: (e) => handleSliderKey(e, value, min, max, step, (next) => {
        animRef.current?.stop();
        animRef.current = null;
        fillPercent.jump(percentFromValue(next));
        onChange(next);
      }, () => {
        editingEnded.current = false;
        setInputValue(value.toFixed(decimalsForStep(step, min, max)));
        setShowInput(true);
      }),
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerCancel,
      onLostPointerCapture: handlePointerCancel,
      onDoubleClick: handleDoubleClick,
      onMouseEnter: () => setIsHovered(true),
      onMouseLeave: () => setIsHovered(false),
      style: { width: rubberBandWidth, x: rubberBandX },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "dialkit-slider-hashmarks", children: hashMarks }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          import_react12.motion.div,
          {
            className: "dialkit-slider-fill",
            style: {
              width: fillWidth
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          import_react12.motion.div,
          {
            className: "dialkit-slider-handle",
            style: {
              left: handleLeft,
              y: "-50%"
            },
            animate: {
              opacity: handleOpacity,
              scaleX: isActive ? 1 : 0.25,
              scaleY: isActive && valueDodge ? 0.75 : 1
            },
            transition: {
              scaleX: { type: "spring", visualDuration: 0.25, bounce: 0.15 },
              scaleY: { type: "spring", visualDuration: 0.2, bounce: 0.1 },
              opacity: { duration: 0.15 }
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { ref: labelRef, className: "dialkit-slider-label", children: [
          label,
          shortcut && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: `dialkit-shortcut-pill${shortcutActive ? " dialkit-shortcut-pill-active" : ""}`, children: formatSliderShortcut(shortcut) })
        ] }),
        showInput ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "input",
          {
            ref: inputRef,
            type: "text",
            className: "dialkit-slider-input",
            "aria-label": `${label} value`,
            value: inputValue,
            onChange: handleInputChange,
            onKeyDown: handleInputKeyDown,
            onBlur: handleInputBlur,
            onPointerDown: (e) => e.stopPropagation(),
            onClick: (e) => e.stopPropagation(),
            onMouseDown: (e) => e.stopPropagation()
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "span",
          {
            ref: valueSpanRef,
            className: `dialkit-slider-value ${isValueEditable ? "dialkit-slider-value-editable" : ""}`,
            onMouseEnter: () => setIsValueHovered(true),
            onMouseLeave: () => setIsValueHovered(false),
            onClick: handleValueClick,
            onPointerDown: (e) => isValueEditable && e.stopPropagation(),
            onMouseDown: (e) => isValueEditable && e.stopPropagation(),
            style: { cursor: isValueEditable ? "text" : "default" },
            children: [
              displayValue,
              unit && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "dialkit-slider-unit", "data-spaced": isWordUnit(unit) || void 0, children: unit })
            ]
          }
        )
      ]
    }
  ) });
}

// src/components/SegmentedControl.tsx
var import_react13 = require("react");
var import_jsx_runtime6 = require("react/jsx-runtime");
function SegmentedControl({
  options,
  value,
  onChange,
  label
}) {
  const containerRef = (0, import_react13.useRef)(null);
  const hasAnimated = (0, import_react13.useRef)(false);
  const [pillStyle, setPillStyle] = (0, import_react13.useState)(null);
  const measure = (0, import_react13.useCallback)(() => {
    const container = containerRef.current;
    if (!container) return;
    labelSegmentedControl(container);
    const activeButton = container.querySelector('[data-active="true"]');
    if (!activeButton) return;
    const containerRect = container.getBoundingClientRect();
    const buttonRect = activeButton.getBoundingClientRect();
    if (!containerRect.width) return;
    setPillStyle({
      left: `${(buttonRect.left - containerRect.left) / containerRect.width * 100}%`,
      width: `${buttonRect.width / containerRect.width * 100}%`
    });
  }, []);
  (0, import_react13.useLayoutEffect)(() => {
    measure();
  }, [value, options.length, measure]);
  (0, import_react13.useLayoutEffect)(() => {
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    return () => observer.disconnect();
  }, [measure]);
  const shouldAnimate = hasAnimated.current;
  hasAnimated.current = true;
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "dialkit-segmented", ref: containerRef, role: "radiogroup", "aria-label": label, onKeyDown: handleSegmentKey, children: [
    pillStyle && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      "div",
      {
        className: "dialkit-segmented-pill",
        style: {
          left: pillStyle.left,
          width: pillStyle.width,
          transition: shouldAnimate ? "left 0.2s cubic-bezier(0.25, 1, 0.5, 1), width 0.2s cubic-bezier(0.25, 1, 0.5, 1)" : "none"
        }
      }
    ),
    options.map((option) => {
      const isActive = value === option.value;
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "button",
        {
          onClick: () => onChange(option.value),
          className: "dialkit-segmented-button",
          "data-active": String(isActive),
          type: "button",
          role: "radio",
          "aria-checked": isActive,
          tabIndex: isActive ? 0 : -1,
          "aria-label": option.icon ? option.label : void 0,
          children: option.icon ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("svg", { className: "dialkit-segmented-icon", viewBox: option.iconSize === 16 ? "0 0 16 16" : "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: option.iconSize === 16 ? 1.5 : 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: iconPaths(option.icon).map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d }, i)) }) : option.label
        },
        option.value
      );
    })
  ] });
}

// src/components/Toggle.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
function Toggle({ label, checked, onChange, shortcut, shortcutActive, hint: hint2 }) {
  useHints(!!hint2);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "dialkit-labeled-control", "data-hint": hint2, children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { className: "dialkit-labeled-control-label", children: [
      label,
      shortcut && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: `dialkit-shortcut-pill${shortcutActive ? " dialkit-shortcut-pill-active" : ""}`, children: formatToggleShortcut(shortcut) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      SegmentedControl,
      {
        options: [
          { value: "off", label: "Off" },
          { value: "on", label: "On" }
        ],
        value: checked ? "on" : "off",
        onChange: (val) => onChange(val === "on")
      }
    )
  ] });
}

// src/transition-math.ts
function round22(value) {
  return Math.round(value * 100) / 100;
}
function clamp2(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function isTransitionConfig(value) {
  return isSpringConfigValue(value) || isEasingConfigValue(value);
}
function isPhysicsSpring(transition) {
  return transition.type === "spring" && (transition.stiffness !== void 0 || transition.damping !== void 0 || transition.mass !== void 0);
}
function springParams(spring) {
  if (isPhysicsSpring(spring)) {
    return { stiffness: spring.stiffness ?? 200, damping: spring.damping ?? 25, mass: spring.mass ?? 1 };
  }
  const visualDuration = Math.max(0.05, spring.visualDuration ?? 0.3);
  const bounce = spring.bounce ?? 0.3;
  const root = 2 * Math.PI / (visualDuration * 1.2);
  const stiffness = root * root;
  const damping = 2 * Math.min(1, Math.max(0.05, 1 - bounce)) * Math.sqrt(stiffness);
  return { stiffness, damping, mass: 1 };
}
function springProgress(t, { stiffness, damping, mass }) {
  if (t <= 0) return 0;
  const w0 = Math.sqrt(stiffness / mass);
  const zeta = damping / (2 * Math.sqrt(stiffness * mass));
  if (zeta < 0.9999) {
    const wd2 = w0 * Math.sqrt(1 - zeta * zeta);
    return 1 - Math.exp(-zeta * w0 * t) * (Math.cos(wd2 * t) + zeta * w0 / wd2 * Math.sin(wd2 * t));
  }
  if (zeta < 1.0001) {
    return 1 - Math.exp(-w0 * t) * (1 + w0 * t);
  }
  const wd = w0 * Math.sqrt(zeta * zeta - 1);
  const r1 = -zeta * w0 + wd;
  const r2 = -zeta * w0 - wd;
  return 1 + (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r1 - r2);
}
var SPRING_GRAPH = { width: 256, height: 140, inset: 9, seconds: 2, steps: 100 };
var SPRING_GRAPH_BOX = {
  width: SPRING_GRAPH.width,
  viewBox: `-${SPRING_GRAPH.inset} 0 ${SPRING_GRAPH.width + 2 * SPRING_GRAPH.inset} ${SPRING_GRAPH.height}`,
  ticks: Array.from({ length: 21 }, (_, i) => `M${SPRING_GRAPH.width * i / 20} ${SPRING_GRAPH.height - 8}v-${i % 5 ? 5 : 11}`).join(" ")
};
function springGraph(spring, isSimpleMode) {
  const { width, height, seconds, steps } = SPRING_GRAPH;
  const params = springParams(isSimpleMode ? { type: "spring", visualDuration: spring.visualDuration ?? 0.3, bounce: spring.bounce ?? 0.2 } : { type: "spring", stiffness: spring.stiffness ?? 400, damping: spring.damping ?? 17, mass: spring.mass ?? 1 });
  const values = Array.from({ length: steps + 1 }, (_, i) => springProgress(i / steps * seconds, params));
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  const y = (value) => height * (0.8 - (value - min) / range * 0.6);
  return {
    path: values.map((value, i) => `${i ? "L" : "M"} ${i / steps * width} ${y(value)}`).join(" "),
    end: y(values[steps])
  };
}
function springSettleDuration(params) {
  const w0 = Math.sqrt(params.stiffness / params.mass);
  const zeta = params.damping / (2 * Math.sqrt(params.stiffness * params.mass));
  const decay = zeta >= 1 ? zeta * w0 - w0 * Math.sqrt(Math.max(0, zeta * zeta - 1)) : zeta * w0;
  const duration = Math.log(200) / Math.max(decay, 1e-6);
  return round22(clamp2(duration, 0.05, 10));
}
function clampPhysicsParam(current2, key, requested, cap) {
  const settleWith = (value) => springSettleDuration(springParams({ ...current2, [key]: value }));
  const requestedSettle = settleWith(requested);
  if (requestedSettle <= cap) return requested;
  const currentValue = springParams(current2)[key];
  const currentSettle = settleWith(currentValue);
  if (requestedSettle < currentSettle) return requested;
  if (currentSettle > cap) return currentValue;
  let good = currentValue;
  let bad = requested;
  for (let i = 0; i < 24; i++) {
    const mid = (good + bad) / 2;
    if (settleWith(mid) <= cap) good = mid;
    else bad = mid;
  }
  return good;
}
function springRestDuration(params, distance) {
  const size = Math.abs(distance);
  if (size === 0) return 0;
  const granular = size < 5;
  const restDelta = (granular ? 5e-3 : 0.5) / size;
  const restSpeed = (granular ? 0.01 : 2) / size;
  const bounces = params.damping < 2 * Math.sqrt(params.stiffness * params.mass);
  for (let t = 1e-3; t < 10; t += 1e-3) {
    const position = springProgress(t, params);
    if (Math.abs(1 - position) > restDelta) continue;
    if (!bounces || Math.abs(position - springProgress(t - 5e-3, params)) / 5e-3 <= restSpeed) return Math.round(t * 1e3) / 1e3;
  }
  return 10;
}
function cubicBezierProgress(p, [x1, y1, x2, y2]) {
  if (p <= 0) return 0;
  if (p >= 1) return 1;
  const sampleX = (t2) => bezierAxis(t2, x1, x2);
  const sampleY = (t2) => bezierAxis(t2, y1, y2);
  let t = p;
  for (let i = 0; i < 8; i++) {
    const x = sampleX(t) - p;
    if (Math.abs(x) < 1e-5) return sampleY(t);
    const dx = bezierAxisDerivative(t, x1, x2);
    if (Math.abs(dx) < 1e-6) break;
    t -= x / dx;
  }
  let lo = 0;
  let hi = 1;
  t = p;
  while (hi - lo > 1e-5) {
    if (sampleX(t) < p) lo = t;
    else hi = t;
    t = (lo + hi) / 2;
  }
  return sampleY(t);
}
function bezierAxis(t, a1, a2) {
  return (1 - 3 * a2 + 3 * a1) * t * t * t + (3 * a2 - 6 * a1) * t * t + 3 * a1 * t;
}
function bezierAxisDerivative(t, a1, a2) {
  return 3 * (1 - 3 * a2 + 3 * a1) * t * t + 2 * (3 * a2 - 6 * a1) * t + 3 * a1;
}
function resolveClipTransition(raw, clipDuration) {
  const safeDuration = Math.max(0.05, clipDuration);
  if (raw.type === "easing") {
    return {
      transition: { ...raw, duration: safeDuration },
      duration: safeDuration,
      isPhysics: false
    };
  }
  if (isPhysicsSpring(raw)) {
    return {
      transition: raw,
      duration: springSettleDuration(springParams(raw)),
      isPhysics: true
    };
  }
  return {
    transition: { type: "spring", bounce: raw.bounce ?? 0.2, visualDuration: safeDuration },
    duration: safeDuration,
    isPhysics: false
  };
}

// src/components/SpringVisualization.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
function SpringVisualization({ spring, isSimpleMode }) {
  const { path, end } = springGraph(spring, isSimpleMode);
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("svg", { viewBox: SPRING_GRAPH_BOX.viewBox, preserveAspectRatio: "none", className: "dialkit-spring-viz", role: "img", "aria-label": "Spring response curve", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("line", { className: "dialkit-spring-guide", x1: 0, x2: SPRING_GRAPH_BOX.width, y1: end, y2: end }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("path", { className: "dialkit-spring-curve", d: path }),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("path", { className: "dialkit-spring-ticks", d: SPRING_GRAPH_BOX.ticks })
  ] });
}

// src/components/SpringControl.tsx
var import_react14 = require("react");
var import_jsx_runtime9 = require("react/jsx-runtime");
function SpringControl({ panelId, path, label, spring, onChange, onReset, changed, lock, hint: hint2 }) {
  const subscribe2 = (0, import_react14.useCallback)(
    (callback) => DialStore.subscribe(panelId, callback),
    [panelId]
  );
  const getSnapshot = (0, import_react14.useCallback)(
    () => DialStore.getSpringMode(panelId, path),
    [panelId, path]
  );
  const mode = (0, import_react14.useSyncExternalStore)(subscribe2, getSnapshot, getSnapshot);
  const isSimpleMode = mode === "simple";
  const cache = (0, import_react14.useRef)({
    simple: spring.visualDuration !== void 0 ? spring : { type: "spring", visualDuration: 0.3, bounce: 0.2 },
    advanced: spring.stiffness !== void 0 ? spring : { type: "spring", stiffness: 200, damping: 25, mass: 1 }
  });
  if (isSimpleMode) {
    cache.current.simple = spring;
  } else {
    cache.current.advanced = spring;
  }
  const handleModeChange = (newMode) => {
    DialStore.updateSpringMode(panelId, path, newMode);
    if (newMode === "simple") {
      onChange(cache.current.simple);
    } else {
      onChange(cache.current.advanced);
    }
  };
  const startOf = (key) => startNumber(panelId, path, key);
  const handleUpdate = (key, value) => {
    if (isSimpleMode) {
      const { stiffness, damping, mass, ...rest } = spring;
      onChange({ ...rest, [key]: value });
    } else {
      const { visualDuration, bounce, ...rest } = spring;
      onChange({ ...rest, [key]: value });
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Folder, { title: label, defaultOpen: true, hint: hint2, onReset, changed, lock, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dialkit-transition-fields", children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "dialkit-labeled-control dialkit-transition-type", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "dialkit-labeled-control-label", children: "Type" }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        SegmentedControl,
        {
          options: [
            { value: "simple", label: "Time" },
            { value: "advanced", label: "Physics" }
          ],
          value: mode,
          onChange: handleModeChange
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(SpringVisualization, { spring, isSimpleMode }),
    isSimpleMode ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        Slider,
        {
          label: "Duration",
          value: spring.visualDuration ?? 0.3,
          onChange: (v) => handleUpdate("visualDuration", v),
          min: 0.1,
          max: 5,
          step: 0.05,
          unit: "s",
          hint: HINTS.springDuration,
          resetTo: () => startOf("visualDuration")
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        Slider,
        {
          label: "Bounce",
          value: spring.bounce ?? 0.2,
          onChange: (v) => handleUpdate("bounce", v),
          min: 0,
          max: 1,
          step: 0.05,
          hint: HINTS.bounce,
          resetTo: () => startOf("bounce")
        }
      )
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        Slider,
        {
          label: "Stiffness",
          value: spring.stiffness ?? 400,
          onChange: (v) => handleUpdate("stiffness", v),
          min: 1,
          max: 1e3,
          step: 10,
          hint: HINTS.stiffness,
          resetTo: () => startOf("stiffness")
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        Slider,
        {
          label: "Damping",
          value: spring.damping ?? 17,
          onChange: (v) => handleUpdate("damping", v),
          min: 1,
          max: 100,
          step: 1,
          hint: HINTS.damping,
          resetTo: () => startOf("damping")
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
        Slider,
        {
          label: "Mass",
          value: spring.mass ?? 1,
          onChange: (v) => handleUpdate("mass", v),
          min: 0.1,
          max: 10,
          step: 0.1,
          hint: HINTS.mass,
          resetTo: () => startOf("mass")
        }
      )
    ] })
  ] }) });
}

// src/easing-control.ts
var nextId = 0;
var MORPH_MS = 250;
function mountEasingVisualization(host, initial) {
  let props = initial;
  let value = normalizeEase(props.easing.ease);
  let width = 256;
  let height = 180;
  let shown;
  let morphFrame = 0;
  let lastOutsideChange = -Infinity;
  let drag;
  const root = document.createElement("div");
  root.className = "dialkit-easing-viz";
  root.setAttribute("aria-label", "B\xE9zier easing curve");
  const svg2 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg2.setAttribute("aria-hidden", "true");
  const shape = (tag, className) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    node.setAttribute("class", className);
    svg2.append(node);
    return node;
  };
  const tangents = [shape("line", "dialkit-easing-tangent"), shape("line", "dialkit-easing-tangent")];
  const path = shape("path", "dialkit-easing-curve");
  const endpoints = [shape("circle", "dialkit-easing-endpoint"), shape("circle", "dialkit-easing-endpoint")];
  const help = document.createElement("span");
  help.className = "dialkit-easing-instructions";
  help.id = `dialkit-easing-help-${++nextId}`;
  help.textContent = "Drag to adjust X from 0 to 1 and Y from -1 to 2. Arrow keys adjust by 0.01. Shift adjusts by 0.1. Escape cancels a drag.";
  root.append(svg2, help);
  const handles = [0, 1].map((handle) => {
    const button2 = document.createElement("button");
    button2.type = "button";
    button2.className = "dialkit-easing-handle";
    button2.setAttribute("aria-describedby", help.id);
    button2.addEventListener("pointerdown", (event) => {
      if (!props.onChange || event.button !== 0 || drag) return;
      event.preventDefault();
      event.stopPropagation();
      button2.focus({ preventScroll: true });
      stopMorph();
      measure();
      const bounds = root.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      drag = { id: event.pointerId, handle, x: event.clientX, y: event.clientY, scale: fitEasingGraph(value, width, height).scale, ratioX: width / bounds.width, ratioY: height / bounds.height, value: [...value] };
      button2.setPointerCapture(event.pointerId);
      button2.dataset.dragging = "true";
    });
    button2.addEventListener("pointermove", move);
    button2.addEventListener("pointerup", (event) => {
      if (event.pointerId !== drag?.id) return;
      move(event);
      endDrag();
    });
    button2.addEventListener("pointercancel", (event) => {
      if (event.pointerId === drag?.id) cancelDrag();
    });
    button2.addEventListener("lostpointercapture", (event) => {
      if (event.pointerId === drag?.id) endDrag();
    });
    button2.addEventListener("keydown", (event) => {
      if (!props.onChange || event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === "Escape" && drag) {
        event.preventDefault();
        event.stopPropagation();
        cancelDrag();
        return;
      }
      const next = easingHandleFromKey(value, handle, event.key, event.shiftKey);
      if (next) {
        event.preventDefault();
        event.stopPropagation();
        endDrag();
        commit(next);
      }
    });
    root.append(button2);
    return button2;
  });
  host.append(root);
  function line(node, a, b) {
    node.setAttribute("x1", String(a.x));
    node.setAttribute("y1", String(a.y));
    node.setAttribute("x2", String(b.x));
    node.setAttribute("y2", String(b.y));
  }
  function render() {
    const graph = fitEasingGraph(shown ?? value, width, height);
    svg2.setAttribute("viewBox", `0 0 ${width} ${height}`);
    [graph.start, graph.end].forEach((point, index) => {
      line(tangents[index], point, easingGuideEnd(point, graph.handles[index]));
      endpoints[index].setAttribute("cx", String(point.x));
      endpoints[index].setAttribute("cy", String(point.y));
      endpoints[index].setAttribute("r", "2.5");
      const button2 = handles[index];
      button2.style.left = `${graph.handles[index].x / width * 100}%`;
      button2.style.top = `${graph.handles[index].y / height * 100}%`;
      button2.disabled = !props.onChange;
      button2.setAttribute("aria-label", `B\xE9zier handle ${index + 1}: X ${value[index * 2]}, Y ${value[index * 2 + 1]}`);
    });
    root.setAttribute("role", props.onChange ? "group" : "img");
    const { start, end, handles: [a, b] } = graph;
    path.setAttribute("d", `M ${start.x} ${start.y} C ${a.x} ${a.y}, ${b.x} ${b.y}, ${end.x} ${end.y}`);
  }
  function measure() {
    width = root.clientWidth || width;
    height = root.clientHeight || height;
    render();
  }
  function commit(next) {
    if (next.every((part, index) => part === value[index])) return;
    stopMorph();
    value = next;
    render();
    props.onChange?.([...value]);
  }
  function move(event) {
    if (!drag || event.pointerId !== drag.id) return;
    commit(moveEasingHandle(drag.value, drag.handle, (event.clientX - drag.x) * drag.ratioX, (event.clientY - drag.y) * drag.ratioY, drag.scale));
  }
  function endDrag() {
    if (!drag) return;
    const { id, handle } = drag;
    drag = void 0;
    delete handles[handle].dataset.dragging;
    if (handles[handle].hasPointerCapture(id)) handles[handle].releasePointerCapture(id);
  }
  function morph(from) {
    cancelAnimationFrame(morphFrame);
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      shown = void 0;
      return;
    }
    const target = value;
    let start;
    const step = (now2) => {
      start ?? (start = now2);
      const t = Math.min(1, (now2 - start) / MORPH_MS);
      const k = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      shown = t < 1 ? from.map((part, index) => part + (target[index] - part) * k) : void 0;
      render();
      if (shown) morphFrame = requestAnimationFrame(step);
    };
    shown = from;
    morphFrame = requestAnimationFrame(step);
  }
  function stopMorph() {
    cancelAnimationFrame(morphFrame);
    shown = void 0;
  }
  function cancelDrag() {
    if (!drag) return;
    const original = drag.value;
    endDrag();
    commit(original);
  }
  const observer = new ResizeObserver(measure);
  observer.observe(root);
  measure();
  return {
    update(next) {
      const incoming = normalizeEase(next.easing.ease);
      const changed = incoming.some((part, index) => part !== value[index]);
      const from = drag ? void 0 : shown ?? value;
      if (!next.onChange || changed) endDrag();
      props = next;
      value = incoming;
      if (changed) {
        const now2 = performance.now();
        if (from && now2 - lastOutsideChange >= MORPH_MS) morph(from);
        else stopMorph();
        lastOutsideChange = now2;
      }
      render();
    },
    destroy() {
      endDrag();
      stopMorph();
      observer.disconnect();
      root.remove();
    }
  };
}
var EASE_FIELDS = [
  { name: "X1", min: 0, max: 1 },
  { name: "Y1", min: -1, max: 2 },
  { name: "X2", min: 0, max: 1 },
  { name: "Y2", min: -1, max: 2 }
];
var SCRUB_THRESHOLD = 3;
var formatEasePart = (value) => String(Number(value.toFixed(2)) || 0);
var EASE_FIELDS_HINT = "The two handles of the curve: the start point (X, Y) and the end point (X, Y). Drag a field or click it to type.";
function mountEaseFields(host, initial) {
  let props = initial;
  let value = normalizeEase(props.ease);
  let press;
  const root = document.createElement("div");
  root.className = "dialkit-ease-fields";
  const commitAll = (ease) => {
    if (ease.every((part, index) => part === value[index])) return;
    value = ease;
    render();
    props.onChange([...value]);
  };
  const commit = (index, next) => {
    const { min, max } = EASE_FIELDS[index];
    const ease = [...value];
    ease[index] = Number(Math.max(min, Math.min(max, next)).toFixed(3));
    commitAll(ease);
  };
  const fields = EASE_FIELDS.map((field2, index) => {
    const input = document.createElement("input");
    input.className = "dialkit-ease-field";
    input.type = "text";
    input.inputMode = "decimal";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.setAttribute("role", "spinbutton");
    input.setAttribute("aria-label", field2.name);
    input.setAttribute("aria-valuemin", String(field2.min));
    input.setAttribute("aria-valuemax", String(field2.max));
    root.append(input);
    input.addEventListener("focus", () => input.select());
    input.addEventListener("input", () => {
      fields[index].draft = true;
    });
    const accept = () => {
      if (!fields[index].draft) return;
      fields[index].draft = false;
      const curve = parseEase(input.value);
      const number2 = input.value.trim() === "" ? NaN : Number(input.value);
      if (curve) commitAll(curve);
      else if (Number.isFinite(number2)) commit(index, number2);
      input.value = formatEasePart(value[index]);
    };
    input.addEventListener("blur", accept);
    input.addEventListener("keydown", (event) => {
      event.stopPropagation();
      if (event.key === "Enter" || event.key === "Escape") {
        event.preventDefault();
        if (event.key === "Enter") accept();
        fields[index].draft = false;
        input.value = formatEasePart(value[index]);
        input.select();
      } else if (!event.altKey && !event.metaKey && !event.ctrlKey && ["ArrowUp", "ArrowDown"].includes(event.key)) {
        event.preventDefault();
        const draft = input.value.trim() === "" ? NaN : Number(input.value);
        const current2 = Number.isFinite(draft) ? draft : value[index];
        fields[index].draft = false;
        commit(index, current2 + (event.key === "ArrowUp" ? 1 : -1) * (event.shiftKey ? 0.1 : 0.01));
        input.value = formatEasePart(value[index]);
        input.select();
      }
    });
    input.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || press || document.activeElement === input) return;
      event.preventDefault();
      press = { id: event.pointerId, index, x: event.clientX, start: value[index], shift: event.shiftKey, last: event.clientX, moved: false };
      input.setPointerCapture(event.pointerId);
    });
    input.addEventListener("pointermove", (event) => {
      if (event.pointerId !== press?.id) return;
      if (!press.moved) {
        if (Math.abs(event.clientX - press.x) < SCRUB_THRESHOLD) return;
        press.moved = true;
        input.dataset.scrubbing = "true";
      }
      if (event.shiftKey !== press.shift) press = { ...press, x: press.last, start: value[index], shift: event.shiftKey };
      press.last = event.clientX;
      commit(index, press.start + (event.clientX - press.x) * (press.shift ? 0.1 : 0.01));
    });
    input.addEventListener("pointerup", (event) => {
      if (event.pointerId !== press?.id) return;
      const moved = press.moved;
      endPress();
      if (!moved) input.focus();
    });
    input.addEventListener("pointercancel", (event) => {
      if (event.pointerId === press?.id) endPress();
    });
    return { input, draft: false };
  });
  host.append(root);
  setHint(root, EASE_FIELDS_HINT);
  function endPress() {
    if (!press) return;
    const { id, index } = press;
    press = void 0;
    const { input } = fields[index];
    delete input.dataset.scrubbing;
    if (input.hasPointerCapture(id)) input.releasePointerCapture(id);
  }
  function render() {
    fields.forEach(({ input, draft }, index) => {
      input.setAttribute("aria-valuenow", String(value[index]));
      const focused = document.activeElement === input;
      if (focused && draft) return;
      const all = input.selectionStart === 0 && input.selectionEnd === input.value.length;
      input.value = formatEasePart(value[index]);
      if (focused && all) input.select();
    });
  }
  render();
  return {
    update(next) {
      props = next;
      value = normalizeEase(next.ease);
      render();
    },
    destroy() {
      endPress();
      setHint(root, void 0);
      root.remove();
    }
  };
}

// src/transition-presets-control.ts
function element(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  if (el instanceof HTMLButtonElement) el.type = "button";
  return el;
}
function svgIcon(paths, className, strokeWidth = 2) {
  const icon4 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon4.setAttribute("class", className);
  icon4.setAttribute("viewBox", "0 0 24 24");
  icon4.setAttribute("fill", "none");
  icon4.setAttribute("stroke", "currentColor");
  icon4.setAttribute("stroke-width", String(strokeWidth));
  icon4.setAttribute("stroke-linecap", "round");
  icon4.setAttribute("aria-hidden", "true");
  for (const d of paths) {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    icon4.append(path);
  }
  return icon4;
}
var THUMB_WIDTH = 24;
var THUMB_HEIGHT = 16;
function thumbnail(value) {
  const pad = 1.5;
  let points;
  if (value.type === "easing") {
    const [x1, y1, x2, y2] = value.ease;
    points = [[0, 0], [x1, y1], [x2, y2], [1, 1]];
  } else {
    const params = springParams(value);
    const end = springSettleDuration(params);
    points = Array.from({ length: 25 }, (_, i) => [i / 24, springProgress(i / 24 * end, params)]);
  }
  const low = Math.min(0, ...points.map(([, y]) => y));
  const high = Math.max(1, ...points.map(([, y]) => y));
  const coords = points.map(([x, y]) => `${pad + x * (THUMB_WIDTH - pad * 2)} ${THUMB_HEIGHT - pad - (y - low) / (high - low) * (THUMB_HEIGHT - pad * 2)}`);
  const icon4 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon4.setAttribute("class", "dialkit-transition-preset-thumb");
  icon4.setAttribute("viewBox", `0 0 ${THUMB_WIDTH} ${THUMB_HEIGHT}`);
  icon4.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", value.type === "easing" ? `M ${coords[0]} C ${coords.slice(1).join(", ")}` : `M ${coords.join(" L ")}`);
  icon4.append(path);
  return icon4;
}
function mountTransitionPresets(host, initial) {
  let props = initial;
  const saved = () => DialStore.getTransitionPresets().filter((preset) => preset.mode === props.mode);
  let tab = saved().some((preset) => sameTransition(preset.value, props.value, props.mode)) && !defaultTransitionPresets(props.mode).some((preset) => sameTransition(preset.value, props.value, props.mode)) ? "custom" : "defaults";
  let signature = "";
  let items = [];
  const root = element("div", "dialkit-transition-presets");
  const tabs = element("div", "dialkit-segmented dialkit-transition-preset-tabs");
  tabs.setAttribute("role", "radiogroup");
  tabs.setAttribute("aria-label", "Preset source");
  tabs.addEventListener("keydown", handleSegmentKey);
  const pill = element("div", "dialkit-segmented-pill");
  pill.setAttribute("aria-hidden", "true");
  tabs.append(pill);
  const tabButtons = ["defaults", "custom"].map((value) => {
    const button2 = element("button", "dialkit-segmented-button dialkit-transition-preset-tab", value === "defaults" ? "Defaults" : "Custom");
    button2.setAttribute("role", "radio");
    button2.addEventListener("click", () => {
      tab = value;
      render();
    });
    tabs.append(button2);
    return button2;
  });
  const list = element("div", "dialkit-transition-preset-list");
  list.setAttribute("role", "group");
  const fade = () => {
    list.toggleAttribute("data-above", list.scrollTop > 0);
    list.toggleAttribute("data-below", list.scrollTop + list.clientHeight < list.scrollHeight - 1);
  };
  list.addEventListener("scroll", fade, { passive: true });
  const resize = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(fade);
  resize?.observe(list);
  const empty = element("p", "dialkit-transition-preset-empty");
  const save = element("button", "dialkit-transition-preset-save");
  let busy = false;
  let status = "";
  const statusLine = element("p", "dialkit-transition-preset-status");
  statusLine.setAttribute("aria-live", "polite");
  async function run(task, failure) {
    if (busy) return;
    busy = true;
    status = "";
    render();
    try {
      await task();
    } catch (error) {
      status = error instanceof Error && error.message ? error.message : failure;
    } finally {
      busy = false;
      render();
    }
  }
  save.addEventListener("click", () => run(
    () => DialStore.requestSaveTransitionPreset(props.value, props.mode),
    `Could not save the ${presetNoun()}.`
  ));
  root.append(tabs, list, empty, save, statusLine);
  host.append(root);
  const presetNoun = () => props.mode === "easing" ? "curve" : "spring";
  const unhintItems = () => list.querySelectorAll("[data-hint]").forEach((part) => setHint(part, void 0));
  function buildItems(options) {
    unhintItems();
    items = options.map((option) => {
      const item = element("div", "dialkit-transition-preset");
      const pick2 = element("button", "dialkit-transition-preset-pick");
      pick2.append(thumbnail(option.value), element("span", "dialkit-transition-preset-name", option.name));
      setHint(pick2, option.description ?? `Uses this ${presetNoun()}.`);
      pick2.addEventListener("click", () => props.onChange(applyTransitionPreset(props.value, option.value, props.mode)));
      item.append(pick2);
      if (option.id) {
        const id = option.id;
        const remove = element("button", "dialkit-transition-preset-delete");
        remove.setAttribute("aria-label", `Delete ${option.name}`);
        setHint(remove, `Deletes this saved ${presetNoun()}.`);
        remove.append(svgIcon([ICON_CLOSE], ""));
        remove.addEventListener("click", () => run(
          () => DialStore.requestDeleteTransitionPreset(id),
          `Could not delete the ${presetNoun()}.`
        ));
        item.append(remove);
      }
      return { root: item, pick: pick2, option };
    });
    list.replaceChildren(...items.map((item) => item.root));
  }
  function render() {
    const custom = saved();
    const options = tab === "defaults" ? defaultTransitionPresets(props.mode) : custom.map(({ id, name, value }) => ({ id, name, value }));
    const nextSignature = `${props.mode}:${tab}:${tab === "custom" ? custom.map((preset) => preset.id).join(",") : ""}`;
    if (signature !== nextSignature) {
      const focused = items.findIndex((item) => item.root.contains(document.activeElement));
      signature = nextSignature;
      buildItems(options);
      if (focused >= 0) (items[Math.min(focused, items.length - 1)]?.pick ?? save).focus({ preventScroll: true });
    }
    tabButtons.forEach((button2, index) => {
      const active = index === 0 === (tab === "defaults");
      button2.dataset.active = String(active);
      button2.setAttribute("aria-checked", String(active));
      button2.tabIndex = active ? 0 : -1;
      if (active) pill.style.transform = `translateX(${index * 100}%)`;
    });
    for (const item of items) {
      const active = sameTransition(item.option.value, props.value, props.mode);
      item.root.dataset.active = String(active);
      item.pick.setAttribute("aria-pressed", String(active));
    }
    const noun = props.mode === "easing" ? "curve" : "spring";
    setHint(tabs, `Defaults: the ready-made ${noun}s. Custom: the ${noun}s you saved.`);
    list.setAttribute("aria-label", `${tab === "defaults" ? "Default" : "Custom"} ${noun}s`);
    list.hidden = !items.length;
    empty.hidden = tab === "defaults" || items.length > 0;
    empty.textContent = `No custom ${noun}s yet.`;
    save.hidden = tab === "defaults";
    const savedAs = custom.find((preset) => sameTransition(preset.value, props.value, props.mode));
    save.disabled = !!savedAs || busy;
    save.textContent = busy ? "Saving\u2026" : savedAs ? `Saved as ${savedAs.name}` : `Save current ${noun}`;
    statusLine.textContent = status;
    statusLine.hidden = !status;
    fade();
  }
  const stop2 = DialStore.subscribeTransitions(render);
  render();
  return {
    update(next) {
      props = next;
      render();
    },
    destroy() {
      stop2();
      resize?.disconnect();
      unhintItems();
      setHint(tabs, void 0);
      root.remove();
    }
  };
}
var COPY_DONE_MS = 1200;
var COPY_GROUP_SPRING = { visualDuration: 0.15, bounce: 0 };
var COPY_ICON_SPRING = { visualDuration: 0.2, bounce: 0.35 };
var COPY_ICON_STAGGER_MS = 45;
var COPY_ICON_HIDDEN = { scale: 0.6, x: 2 };
function playSpring(node, frame, spring, distance, delay = 0) {
  const params = springParams({ type: "spring", ...spring });
  const duration = springRestDuration(params, distance);
  const count = Math.max(2, Math.ceil(duration * 60));
  const frames = Array.from({ length: count + 1 }, (_, index) => frame(index === count ? 1 : springProgress(index / count * duration, params)));
  return node.animate(frames, { duration: duration * 1e3, delay, easing: "linear", fill: "backwards" });
}
var COPY_HINTS = {
  dots: "Shows copy and paste for this transition.",
  copy: "Copies this transition and its tab (Easing, Time or Physics).",
  paste: "Pastes the transition you copied, with its tab."
};
var TAB_NAMES = { easing: "Easing", simple: "Time", advanced: "Physics" };
function mountTransitionCopy(host, initial) {
  let props = initial;
  let open = false;
  let quiet = false;
  let opening = false;
  let doneTimer;
  let motion10 = [];
  const root = element("div", "dialkit-copy-actions");
  const group = element("div", "dialkit-copy-group");
  const action = (label, paths, run) => {
    const button2 = element("button", "dialkit-copy-action");
    button2.setAttribute("aria-label", label);
    button2.append(svgIcon(paths, ""));
    button2.addEventListener("click", () => {
      run();
      finish();
    });
    return button2;
  };
  const copy = action("Copy transition", ICON_COPY, () => DialStore.copyTransition(props.value, props.mode));
  const paste = action("Paste transition", ICON_PASTE, () => {
    const copied = DialStore.getCopiedTransition();
    if (copied) props.onPaste(copied);
  });
  const dots = element("button", "dialkit-copy-button");
  dots.setAttribute("aria-label", "Copy or paste");
  setHint(dots, COPY_HINTS.dots);
  setHint(copy, COPY_HINTS.copy);
  group.append(copy, paste);
  root.append(group, dots);
  host.append(root);
  function render() {
    root.dataset.open = String(open);
    group.inert = !open;
    dots.setAttribute("aria-expanded", String(open));
    const copied = DialStore.getCopiedTransition();
    paste.disabled = !copied;
    setHint(paste, copied ? `${COPY_HINTS.paste} Now: ${TAB_NAMES[copied.mode]} \xB7 ${transitionPresetName(copied.value, copied.mode, DialStore.getTransitionPresets())}.` : COPY_HINTS.paste);
  }
  function animateGroup() {
    const toIcon = open ? { scale: 1, x: 0 } : COPY_ICON_HIDDEN;
    const settle = () => {
      group.style.width = open ? "" : "0px";
      group.style.opacity = open ? "" : "0";
      for (const icon4 of [copy, paste]) icon4.style.transform = open ? "" : `translateX(${toIcon.x}px) scale(${toIcon.scale})`;
    };
    if (typeof group.animate !== "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const animation of motion10) animation.cancel();
      settle();
      group.hidden = !open;
      return;
    }
    const shown = !group.hidden;
    const style = getComputedStyle(group);
    const fromWidth = shown ? parseFloat(style.width) : 0;
    const fromOpacity = shown ? Number(style.opacity) : 0;
    const icons = [copy, paste].map((icon4) => {
      if (!shown) return { icon: icon4, ...COPY_ICON_HIDDEN };
      const matrix = new DOMMatrixReadOnly(getComputedStyle(icon4).transform);
      return { icon: icon4, scale: matrix.a, x: matrix.e };
    });
    for (const animation of motion10) animation.cancel();
    group.hidden = false;
    group.style.width = "";
    const toWidth = open ? parseFloat(getComputedStyle(group).width) : 0;
    const toOpacity = open ? 1 : 0;
    settle();
    motion10 = [
      playSpring(group, (p) => ({ width: `${fromWidth + (toWidth - fromWidth) * p}px` }), COPY_GROUP_SPRING, toWidth - fromWidth),
      playSpring(group, (p) => ({ opacity: String(fromOpacity + (toOpacity - fromOpacity) * p) }), COPY_GROUP_SPRING, toOpacity - fromOpacity)
    ];
    (open ? [...icons].reverse() : icons).forEach(({ icon: icon4, scale, x }, index) => {
      motion10.push(playSpring(icon4, (p) => ({
        transform: `translateX(${x + (toIcon.x - x) * p}px) scale(${scale + (toIcon.scale - scale) * p})`
      }), COPY_ICON_SPRING, Math.max(Math.abs(toIcon.x - x), Math.abs(toIcon.scale - scale)), index * COPY_ICON_STAGGER_MS));
    });
    if (open) return;
    const closing = motion10;
    Promise.all(closing.map((animation) => animation.finished)).then(() => {
      if (motion10 === closing) group.hidden = true;
    }, () => {
    });
  }
  function setOpen(next) {
    if (open === next) return;
    if (!next && group.contains(document.activeElement)) focusDots();
    open = next;
    opening = false;
    if (open) document.addEventListener("pointerdown", pointerOutside, true);
    else document.removeEventListener("pointerdown", pointerOutside, true);
    render();
    animateGroup();
  }
  function pointerOutside(event) {
    if (!event.composedPath().includes(root)) setOpen(false);
  }
  function showDots(done) {
    dots.replaceChildren(done ? svgIcon([ICON_CHECK], "") : svgIcon(ICON_MORE, "", 3));
  }
  function focusDots() {
    quiet = true;
    dots.focus({ preventScroll: true });
    quiet = false;
  }
  function finish() {
    setOpen(false);
    showDots(true);
    clearTimeout(doneTimer);
    doneTimer = setTimeout(() => showDots(false), COPY_DONE_MS);
  }
  root.addEventListener("click", (event) => event.stopPropagation());
  dots.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse" || open) return;
    setOpen(true);
    opening = true;
  });
  dots.addEventListener("pointerdown", () => {
    if (!open) opening = true;
  });
  root.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse" && !root.contains(document.activeElement)) setOpen(false);
  });
  dots.addEventListener("focus", () => {
    if (quiet) return;
    const keep = opening;
    setOpen(true);
    opening = keep;
  });
  dots.addEventListener("click", () => {
    const toggle = open && !opening;
    opening = false;
    setOpen(!toggle);
  });
  root.addEventListener("focusout", (event) => {
    if (!root.contains(event.relatedTarget) && !root.matches(":hover")) setOpen(false);
  });
  root.addEventListener("keydown", (event) => {
    if (!open) return;
    if (event.key === "Escape") {
      event.stopPropagation();
      setOpen(false);
    }
  });
  showDots(false);
  group.hidden = true;
  render();
  const stop2 = DialStore.subscribeTransitions(render);
  return {
    update(next) {
      props = next;
    },
    destroy() {
      stop2();
      clearTimeout(doneTimer);
      for (const animation of motion10) animation.cancel();
      document.removeEventListener("pointerdown", pointerOutside, true);
      [dots, copy, paste].forEach((part) => setHint(part, void 0));
      root.remove();
    }
  };
}

// src/components/TransitionCopy.tsx
var import_react15 = require("react");
var import_jsx_runtime10 = require("react/jsx-runtime");
function TransitionCopy(props) {
  const host = (0, import_react15.useRef)(null);
  const control = (0, import_react15.useRef)();
  const latest = (0, import_react15.useRef)(props);
  latest.current = props;
  (0, import_react15.useEffect)(() => {
    control.current = mountTransitionCopy(host.current, latest.current);
    return () => control.current?.destroy();
  }, []);
  (0, import_react15.useEffect)(() => {
    control.current?.update(props);
  });
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { ref: host });
}
function TransitionCopyMenu({ panelId, path, value }) {
  const subscribe2 = (0, import_react15.useCallback)((callback) => DialStore.subscribe(panelId, callback), [panelId]);
  const getMode = (0, import_react15.useCallback)(() => DialStore.getTransitionMode(panelId, path), [panelId, path]);
  const mode = (0, import_react15.useSyncExternalStore)(subscribe2, getMode, getMode);
  const paste = (copied) => {
    DialStore.updateTransitionMode(panelId, path, copied.mode);
    DialStore.updateValue(panelId, path, copied.value, { source: "user" });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(TransitionCopy, { mode, value, onPaste: paste });
}

// src/components/EasingVisualization.tsx
var import_react16 = require("react");
var import_jsx_runtime11 = require("react/jsx-runtime");
function EasingVisualization(props) {
  const host = (0, import_react16.useRef)(null);
  const control = (0, import_react16.useRef)();
  const latest = (0, import_react16.useRef)(props);
  latest.current = props;
  (0, import_react16.useEffect)(() => {
    control.current = mountEasingVisualization(host.current, latest.current);
    return () => control.current?.destroy();
  }, []);
  (0, import_react16.useEffect)(() => {
    control.current?.update(props);
  });
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { ref: host, className: "dialkit-easing-host" });
}

// src/components/TransitionControl.tsx
var import_react17 = require("react");
var import_jsx_runtime12 = require("react/jsx-runtime");
var subscribeTransitions = (callback) => DialStore.subscribeTransitions(callback);
var getTransitionPresets = () => DialStore.getTransitionPresets();
function TransitionControl({
  panelId,
  path,
  label,
  value,
  onChange,
  hideDuration = false,
  durationControl,
  physicsSettleCap,
  onReset,
  lock,
  changed,
  hint: hint2,
  bare = false
}) {
  const subscribe2 = (0, import_react17.useCallback)(
    (callback) => DialStore.subscribe(panelId, callback),
    [panelId]
  );
  const getSnapshot = (0, import_react17.useCallback)(
    () => DialStore.getTransitionMode(panelId, path),
    [panelId, path]
  );
  const mode = (0, import_react17.useSyncExternalStore)(subscribe2, getSnapshot, getSnapshot);
  const savedPresets = (0, import_react17.useSyncExternalStore)(subscribeTransitions, getTransitionPresets, getTransitionPresets);
  useHints(true);
  const isEasing = mode === "easing";
  const isSimpleSpring = mode === "simple";
  const cache = (0, import_react17.useRef)({
    easing: value.type === "easing" ? value : { type: "easing", duration: 0.3, ease: [1, -0.4, 0.5, 1] },
    simple: value.type === "spring" && value.visualDuration !== void 0 ? value : { type: "spring", visualDuration: 0.3, bounce: 0.2 },
    advanced: value.type === "spring" && value.stiffness !== void 0 ? value : { type: "spring", stiffness: 200, damping: 25, mass: 1 }
  });
  if (isEasing && value.type === "easing") {
    cache.current.easing = value;
  } else if (isSimpleSpring && value.type === "spring") {
    cache.current.simple = value;
  } else if (mode === "advanced" && value.type === "spring") {
    cache.current.advanced = value;
  }
  const spring = value.type === "spring" ? value : cache.current.simple;
  const easing = value.type === "easing" ? value : cache.current.easing;
  const handleModeChange = (newMode) => {
    DialStore.updateTransitionMode(panelId, path, newMode);
    if (newMode === "easing") {
      onChange(cache.current.easing);
    } else if (newMode === "simple") {
      onChange(cache.current.simple);
    } else {
      onChange(cache.current.advanced);
    }
  };
  const [intensity] = (0, import_react17.useState)(createEaseIntensity);
  const handlePaste = (copied) => {
    DialStore.updateTransitionMode(panelId, path, copied.mode);
    onChange(copied.value);
  };
  const startOf = (key) => startNumber(panelId, path, key);
  const handleSpringUpdate = (key, val) => {
    if (isSimpleSpring) {
      const { stiffness, damping, mass, ...rest } = spring;
      onChange({ ...rest, [key]: val });
    } else {
      const { visualDuration, bounce, ...rest } = spring;
      const next = physicsSettleCap !== void 0 && (key === "stiffness" || key === "damping" || key === "mass") ? clampPhysicsParam(rest, key, val, physicsSettleCap) : val;
      onChange({ ...rest, [key]: next });
    }
  };
  const durationSlider = !hideDuration && (isEasing || isSimpleSpring) ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
    Slider,
    {
      label: "Duration",
      value: durationControl?.value ?? (isEasing ? easing.duration : spring.visualDuration ?? 0.3),
      onChange: durationControl?.onChange ?? ((next) => {
        if (isEasing) onChange({ ...easing, duration: next });
        else handleSpringUpdate("visualDuration", next);
      }),
      min: durationControl?.min ?? 0.1,
      max: durationControl?.max ?? 5,
      step: durationControl?.step ?? 0.05,
      unit: "s",
      hint: durationControl?.hint ?? (isEasing ? HINTS.easingDuration : HINTS.springDuration),
      resetTo: () => durationControl ? void 0 : startOf(isEasing ? "duration" : "visualDuration")
    }
  ) : null;
  const body = /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dialkit-transition-fields", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "dialkit-labeled-control dialkit-transition-type", "data-hint": HINTS.transitionType, children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "dialkit-labeled-control-label", children: "Type" }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        SegmentedControl,
        {
          options: [
            { value: "easing", label: "Easing" },
            { value: "simple", label: "Time" },
            { value: "advanced", label: "Physics" }
          ],
          value: mode,
          onChange: handleModeChange
        }
      )
    ] }),
    isEasing ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(EasingVisualization, { easing, onChange: (ease) => onChange({ ...easing, ease }) }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(SpringVisualization, { spring, isSimpleMode: isSimpleSpring }),
    isEasing ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(EaseFields, { ease: easing.ease, onChange: (ease) => onChange({ ...easing, ease }) }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        Slider,
        {
          label: "Intensity",
          value: intensity.read(easing.ease),
          onChange: (v) => onChange({ ...easing, ease: intensity.apply(easing.ease, v) }),
          min: 0,
          max: 100,
          step: 1,
          unit: "%",
          hint: TRANSITION_HINTS.intensity
        }
      )
    ] }) : isSimpleSpring ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Slider, { label: "Bounce", value: spring.bounce ?? 0.2, onChange: (v) => handleSpringUpdate("bounce", v), min: 0, max: 1, step: 0.05, hint: HINTS.bounce, resetTo: () => startOf("bounce") }) : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Slider, { label: "Stiffness", value: spring.stiffness ?? 400, onChange: (v) => handleSpringUpdate("stiffness", v), min: 1, max: 1e3, step: 10, hint: HINTS.stiffness, resetTo: () => startOf("stiffness") }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Slider, { label: "Damping", value: spring.damping ?? 17, onChange: (v) => handleSpringUpdate("damping", v), min: 1, max: 100, step: 1, hint: HINTS.damping, resetTo: () => startOf("damping") }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Slider, { label: "Mass", value: spring.mass ?? 1, onChange: (v) => handleSpringUpdate("mass", v), min: 0.1, max: 10, step: 0.1, hint: HINTS.mass, resetTo: () => startOf("mass") })
    ] }),
    durationSlider,
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Folder, { title: "Presets", defaultOpen: DialStore.isFolderOpen(panelId, `${path}.presets`, false), onOpenChange: (open) => DialStore.rememberFolder(panelId, `${path}.presets`, open), hint: TRANSITION_HINTS.presets, meta: transitionPresetName(isEasing ? easing : spring, mode, savedPresets), children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(TransitionPresets, { mode, value: isEasing ? easing : spring, onChange }) })
  ] });
  if (bare) return body;
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Folder, { title: label, defaultOpen: DialStore.isFolderOpen(panelId, path, true), onOpenChange: (open) => DialStore.rememberFolder(panelId, path, open), hint: hint2, onReset, changed, lock, actions: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(TransitionCopy, { mode, value: isEasing ? easing : spring, onPaste: handlePaste }), children: body });
}
function TransitionPresets(props) {
  const host = (0, import_react17.useRef)(null);
  const control = (0, import_react17.useRef)();
  const latest = (0, import_react17.useRef)(props);
  latest.current = props;
  (0, import_react17.useEffect)(() => {
    control.current = mountTransitionPresets(host.current, latest.current);
    return () => control.current?.destroy();
  }, []);
  (0, import_react17.useEffect)(() => {
    control.current?.update(props);
  });
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { ref: host });
}
function EaseFields(props) {
  const host = (0, import_react17.useRef)(null);
  const control = (0, import_react17.useRef)();
  const latest = (0, import_react17.useRef)(props);
  latest.current = props;
  (0, import_react17.useEffect)(() => {
    control.current = mountEaseFields(host.current, latest.current);
    return () => control.current?.destroy();
  }, []);
  (0, import_react17.useEffect)(() => {
    control.current?.update(props);
  });
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { ref: host });
}

// src/components/TextControl.tsx
var import_react18 = require("react");

// src/text-autosize.ts
function observeTextSize(input) {
  const row = input.parentElement;
  const mirror = input.ownerDocument.createElement("textarea");
  mirror.className = input.className;
  mirror.rows = 1;
  mirror.tabIndex = -1;
  mirror.readOnly = true;
  mirror.inert = true;
  mirror.setAttribute("aria-hidden", "true");
  Object.assign(mirror.style, {
    position: "absolute",
    visibility: "hidden",
    pointerEvents: "none",
    top: "0",
    left: "0",
    height: "0",
    minHeight: "0",
    maxHeight: "none",
    overflow: "hidden",
    transition: "none"
  });
  row.append(mirror);
  let frame = 0;
  let width = 0;
  let disposed = false;
  const update = () => {
    if (disposed || !input.isConnected || !input.offsetWidth) return;
    const style = getComputedStyle(input);
    const lineHeight = parseFloat(style.lineHeight);
    const padding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
    const border = parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
    const gutter = Math.max(0, input.offsetWidth - input.clientWidth - border);
    row.style.setProperty("--dial-text-gutter", `${gutter}px`);
    mirror.style.width = style.width;
    mirror.value = input.value || input.placeholder;
    const minimum = lineHeight + padding + border;
    const maximum = lineHeight * 5 + padding + border;
    const contentHeight = mirror.scrollHeight + border;
    const height = Math.max(minimum, Math.min(maximum, contentHeight));
    input.style.height = `${height}px`;
    input.style.overflowY = contentHeight > maximum ? "auto" : "hidden";
    if (contentHeight <= maximum) input.scrollTop = 0;
    const rowStyle = getComputedStyle(row);
    const rowInsets = parseFloat(rowStyle.paddingTop) + parseFloat(rowStyle.paddingBottom) + parseFloat(rowStyle.borderTopWidth) + parseFloat(rowStyle.borderBottomWidth);
    row.style.height = `${height + rowInsets}px`;
    if (!row.hasAttribute("data-autosized")) {
      void row.offsetHeight;
      row.setAttribute("data-autosized", "true");
    }
  };
  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(update);
  };
  const resize = new ResizeObserver(() => {
    if (input.offsetWidth === width) return;
    width = input.offsetWidth;
    schedule();
  });
  resize.observe(input);
  input.addEventListener("input", update);
  input.ownerDocument.fonts?.addEventListener("loadingdone", schedule);
  update();
  return {
    update,
    destroy() {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      input.removeEventListener("input", update);
      input.ownerDocument.fonts?.removeEventListener("loadingdone", schedule);
      mirror.remove();
      row.removeAttribute("data-autosized");
      row.style.removeProperty("height");
      row.style.removeProperty("--dial-text-gutter");
    }
  };
}

// src/components/TextControl.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
function TextControl({ label, value, onChange, placeholder, hint: hint2 }) {
  useHints(!!hint2);
  const inputRef = (0, import_react18.useRef)(null);
  const sizeRef = (0, import_react18.useRef)();
  (0, import_react18.useLayoutEffect)(() => {
    sizeRef.current = observeTextSize(inputRef.current);
    return () => sizeRef.current?.destroy();
  }, []);
  (0, import_react18.useLayoutEffect)(() => sizeRef.current?.update(), [value, placeholder]);
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("label", { className: "dialkit-text-control", "data-hint": hint2, children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "dialkit-text-label", children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
      "textarea",
      {
        ref: inputRef,
        rows: 1,
        className: "dialkit-text-input",
        value,
        onChange: (e) => onChange(e.target.value),
        placeholder
      }
    )
  ] });
}

// src/dropdown-position.ts
function getDropdownPosition(trigger, portalRoot, options = {}) {
  const scale = options.scale ?? 1;
  const dropdownHeight = (options.dropdownHeight ?? 0) * scale;
  const gap = (options.gap ?? 4) * scale;
  const { allowAbove = true } = options;
  const triggerRect = trigger.getBoundingClientRect();
  const rootRect = portalRoot.getBoundingClientRect();
  const viewport = window.visualViewport;
  const viewportTop = viewport?.offsetTop ?? 0;
  const viewportLeft = viewport?.offsetLeft ?? 0;
  const viewportHeight = viewport?.height ?? window.innerHeight;
  const viewportWidth = viewport?.width ?? window.innerWidth;
  const margin = 8;
  const spaceBelow = Math.max(0, viewportTop + viewportHeight - triggerRect.bottom - gap - margin);
  const spaceAbove = Math.max(0, triggerRect.top - viewportTop - gap - margin);
  const above = allowAbove && spaceBelow < dropdownHeight && spaceAbove > spaceBelow;
  let maxHeight = Math.min((options.maxHeight ?? 320) * scale, above ? spaceAbove : spaceBelow);
  const height = Math.min(dropdownHeight, maxHeight);
  const width = Math.min(options.width !== void 0 ? options.width * scale : triggerRect.width, Math.max(0, viewportWidth - margin * 2));
  let left = Math.max(viewportLeft + margin, Math.min(triggerRect.left, viewportLeft + viewportWidth - width - margin));
  let top = Math.max(viewportTop + margin, above ? triggerRect.top - height - gap : triggerRect.bottom + gap);
  if (options.preferSide) {
    const sideRect = trigger.closest(".dialkit-panel-inner")?.getBoundingClientRect() ?? triggerRect;
    const before = sideRect.left - width - gap;
    const after = sideRect.right + gap;
    const room = (width + gap) / scale;
    if (sideRect.left - room >= viewportLeft + margin) left = before;
    else if (sideRect.right + room <= viewportLeft + viewportWidth - margin) left = after;
    maxHeight = Math.min((options.maxHeight ?? 480) * scale, viewportHeight - margin * 2);
    top = Math.max(viewportTop + margin, Math.min(triggerRect.top - 32 * scale, viewportTop + viewportHeight - Math.min(dropdownHeight, maxHeight) - margin));
  }
  return {
    top: options.fixed ? top : top - rootRect.top + portalRoot.scrollTop - portalRoot.clientTop,
    left: options.fixed ? left : left - rootRect.left + portalRoot.scrollLeft - portalRoot.clientLeft,
    width,
    above,
    maxHeight
  };
}
function opensAbove(trigger, height, viewportHeight, gap = 4) {
  const spaceBelow = viewportHeight - trigger.bottom - gap;
  return spaceBelow < height && trigger.top > spaceBelow;
}
function observeDropdownPosition(trigger, update, popup) {
  let frame = 0;
  let disposed = false;
  let previous = "";
  const tick = () => {
    if (disposed) return;
    const floating = popup?.();
    if (floating?.isConnected && floating.style.position === "fixed" && typeof floating.showPopover === "function" && !floating.matches(":popover-open")) {
      floating.setAttribute("popover", "manual");
      floating.showPopover();
    }
    const rect = trigger.getBoundingClientRect();
    const root = getDialKitPortalRoot(trigger)?.getBoundingClientRect();
    const viewport = window.visualViewport;
    const next = [
      rect.x,
      rect.y,
      rect.width,
      rect.height,
      root?.x,
      root?.y,
      popup?.()?.scrollHeight,
      window.innerWidth,
      window.innerHeight,
      viewport?.height,
      viewport?.offsetTop,
      viewport?.offsetLeft
    ].join(",");
    if (next !== previous) {
      previous = next;
      update();
    }
    if (!disposed) frame = requestAnimationFrame(tick);
  };
  tick();
  window.addEventListener("scroll", update, true);
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", update, true);
  };
}
function getDialKitPortalRoot(trigger) {
  return trigger?.closest(".dialkit-root") ?? null;
}

// src/dropdown-keyboard.ts
var dropdownId = 0;
var PRESET_MENU_MAX_WIDTH = 280;
function observeDropdownKeyboard(trigger, getPopup, close2, kind = "select") {
  let frame = 0;
  let dispose;
  let stopped = false;
  const connect = () => {
    if (stopped || dispose) return;
    const popup = getPopup();
    if (!popup?.isConnected) {
      frame = requestAnimationFrame(() => connect());
      return;
    }
    popup.inert = false;
    popup.removeAttribute("aria-hidden");
    popup.id || (popup.id = `dialkit-dropdown-${++dropdownId}`);
    popup.setAttribute("role", kind === "select" ? "listbox" : kind === "presets" ? "menu" : "dialog");
    popup.setAttribute("aria-label", trigger.getAttribute("aria-label") || trigger.querySelector(".dialkit-select-label")?.textContent?.trim() || trigger.getAttribute("title") || trigger.textContent?.trim() || "Options");
    popup.tabIndex = -1;
    trigger.setAttribute("aria-controls", popup.id);
    const selector = kind === "select" ? ".dialkit-select-option" : ".dialkit-preset-name, .dialkit-preset-more, .dialkit-preset-rename, .dialkit-preset-lock, .dialkit-preset-delete, .dialkit-preset-create";
    let active;
    let activeIndex = 0;
    let query = "";
    let typedAt = 0;
    let leaving = false;
    const items = () => Array.from(popup.querySelectorAll(selector)).filter((el) => !el.hasAttribute("disabled"));
    const focusItem = (index) => {
      const options = items();
      activeIndex = Math.max(0, Math.min(options.length - 1, index));
      active = options[activeIndex];
      (active ?? popup).focus({ preventScroll: true });
      active?.scrollIntoView({ block: "nearest", inline: "nearest" });
    };
    const refresh = () => {
      if (trigger.matches(":disabled")) {
        leaving = true;
        const previous = adjacentTabStop(trigger, true);
        close2();
        queueMicrotask(() => previous?.focus());
        return;
      }
      const options = items();
      options.forEach((el) => {
        el.tabIndex = -1;
        el.setAttribute("role", kind === "select" ? "option" : !el.classList.contains("dialkit-preset-name") ? "menuitem" : "menuitemradio");
        if (kind === "select") el.setAttribute("aria-selected", el.dataset.selected ?? "false");
        else if (el.classList.contains("dialkit-preset-name")) el.setAttribute("aria-checked", el.parentElement?.dataset.active ?? "false");
      });
      if (active && !leaving && !popup.contains(document.activeElement)) focusItem(activeIndex);
    };
    refresh();
    const observer = new MutationObserver(refresh);
    observer.observe(popup, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-active", "data-selected"] });
    const restore = () => {
      leaving = true;
      trigger.focus({ preventScroll: true });
    };
    const keydown = (event) => {
      if (event.altKey || event.metaKey || event.ctrlKey || event.isComposing) return;
      if (event.target instanceof HTMLInputElement && event.key !== "Tab") return;
      if (event.key === "Tab") {
        const next2 = adjacentTabStop(trigger, event.shiftKey);
        restore();
        close2();
        if (next2) {
          event.preventDefault();
          event.stopPropagation();
          queueMicrotask(() => next2.focus());
        }
        return;
      }
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        restore();
        close2();
        return;
      }
      const options = items();
      const index = options.indexOf(document.activeElement);
      const next = optionKeyIndex(event.key, Math.max(0, index), options.length);
      if (next !== void 0) {
        event.preventDefault();
        event.stopPropagation();
        focusItem(next);
        return;
      }
      if (["Enter", " "].includes(event.key) && index >= 0) {
        event.preventDefault();
        event.stopPropagation();
        options[index].click();
        return;
      }
      if (event.key.length === 1 && event.key !== " " && !isHintKey(event)) {
        const now2 = Date.now();
        query = now2 - typedAt < 700 ? query + event.key.toLocaleLowerCase() : event.key.toLocaleLowerCase();
        typedAt = now2;
        const search = [...query].every((c) => c === query[0]) ? query[0] : query;
        for (let offset = search.length > 1 ? 0 : 1; offset <= options.length; offset++) {
          const candidate = (Math.max(0, index) + offset) % options.length;
          if (options[candidate]?.textContent?.trim().toLocaleLowerCase().startsWith(search)) {
            focusItem(candidate);
            break;
          }
        }
        event.preventDefault();
        event.stopPropagation();
      }
    };
    const click = (event) => {
      const target = event.target.closest(selector);
      if (popup.getAttribute("aria-multiselectable") === "true") return;
      if (target && (target.classList.contains("dialkit-preset-lock") || !target.closest(".dialkit-preset-actions"))) restore();
    };
    const focusin = (event) => {
      const target = event.target;
      const index = items().indexOf(target);
      if (index >= 0) {
        active = target;
        activeIndex = index;
      }
      if (!leaving && !popup.contains(target) && !trigger.contains(target)) {
        leaving = true;
        close2();
      }
    };
    popup.addEventListener("keydown", keydown);
    popup.addEventListener("click", click, true);
    document.addEventListener("focusin", focusin);
    let stopPosition;
    if (kind !== "select") {
      const root = getDialKitPortalRoot(trigger);
      if (root) {
        popup.dataset.theme = root.dataset.theme ?? "dark";
        const styles = getComputedStyle(root);
        for (const property of Array.from(styles)) {
          if (property.startsWith("--dial-")) popup.style.setProperty(property, styles.getPropertyValue(property));
        }
      }
      const position = () => {
        const pos = getDropdownPosition(trigger, root ?? document.body, { fixed: true, dropdownHeight: popup.scrollHeight + 2, width: kind === "help" ? 280 : trigger.getBoundingClientRect().width });
        Object.assign(popup.style, { position: "fixed", top: `${pos.top}px`, left: `${pos.left}px`, right: "auto", maxHeight: `${pos.maxHeight}px` });
        if (kind === "presets") {
          const maxWidth = Math.max(pos.width, Math.min(PRESET_MENU_MAX_WIDTH, window.innerWidth - pos.left - 8));
          Object.assign(popup.style, { width: "auto", minWidth: `${pos.width}px`, maxWidth: `${maxWidth}px` });
        } else Object.assign(popup.style, { width: `${pos.width}px`, minWidth: "0" });
      };
      stopPosition = observeDropdownPosition(trigger, position, () => popup);
    }
    const selected = items().findIndex((el) => el.dataset.selected === "true" || el.classList.contains("dialkit-preset-name") && el.parentElement?.dataset.active === "true");
    focusItem(Math.max(0, selected));
    dispose = () => {
      leaving = true;
      if (popup.contains(document.activeElement)) trigger.focus({ preventScroll: true });
      popup.inert = true;
      popup.setAttribute("aria-hidden", "true");
      observer.disconnect();
      stopPosition?.();
      popup.removeEventListener("keydown", keydown);
      popup.removeEventListener("click", click, true);
      document.removeEventListener("focusin", focusin);
      trigger.removeAttribute("aria-controls");
    };
  };
  frame = requestAnimationFrame(() => connect());
  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
    dispose?.();
  };
}

// src/components/SelectControl.tsx
var import_react19 = require("react");
var import_react_dom = require("react-dom");
var import_react20 = require("motion/react");
var import_jsx_runtime14 = require("react/jsx-runtime");
function toTitleCase(s) {
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}
function normalizeOptions(options) {
  return options.map(
    (opt) => typeof opt === "string" ? { value: opt, label: toTitleCase(opt) } : opt
  );
}
function selectRows(options, label, byGroup) {
  const rows2 = /* @__PURE__ */ new Map();
  for (const option of options) {
    const { value, label: optionLabel, group } = typeof option === "string" ? { value: option, label: option, group: void 0 } : option;
    const key = byGroup && group !== void 0 ? `group:${group}` : "";
    let row = rows2.get(key);
    if (!row) rows2.set(key, row = { key, label: key ? group : label, options: [] });
    row.options.push({ value, label: optionLabel });
  }
  return rows2.size ? [...rows2.values()] : [{ key: "", label, options: [] }];
}
function toggleSelectValue(value, option) {
  return value.includes(option) ? value.filter((item) => item !== option) : [...value, option];
}
function clearSelectRow(value, row) {
  const own = new Set(row.options.map((option) => option.value));
  return value.filter((item) => !own.has(item));
}
function selectRowText(value, row) {
  const ticked = row.options.filter((option) => value.includes(option.value)).map((option) => option.label);
  if (!ticked.length) return "All";
  return ticked.length <= 2 ? ticked.join(", ") : `${ticked.slice(0, 2).join(", ")} +${ticked.length - 2}`;
}
function SelectControl(props) {
  useHints(!!props.hint || !props.multiple && !!props.add?.hint);
  if (props.multiple) return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(MultiSelect, { ...props });
  return props.display === "segmented" ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(SegmentedSelect, { ...props }) : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(SelectDropdown, { ...props });
}
function SegmentedSelect({ label, value, options, onChange, hideLabel, hint: hint2 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dialkit-labeled-control", "data-hide-label": hideLabel ? "true" : void 0, "data-hint": hint2, children: [
    !hideLabel && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dialkit-labeled-control-label", children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
      SegmentedControl,
      {
        options: normalizeOptions(options),
        value,
        onChange,
        label
      }
    )
  ] });
}
function OptionTiles({ tiles }) {
  if (!tiles) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dialkit-select-tiles", style: { "--dial-tile-columns": Math.sqrt(tiles.length) }, "aria-hidden": "true", children: tiles.map((at, i) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("i", { style: { "--dial-tile-at": at } }, i)) });
}
function SelectDropdown({ label, value, options, onChange, hint: hint2, add }) {
  const [isOpen, setIsOpen] = (0, import_react19.useState)(false);
  const normalized = normalizeOptions(options);
  const selectedOption = normalized.find((o) => o.value === value);
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
    DropdownRow,
    {
      label,
      valueText: selectedOption?.label ?? value,
      valueTiles: selectedOption?.tiles,
      open: isOpen,
      onOpenChange: setIsOpen,
      rows: normalized.length + (add ? 1 : 0),
      disabled: !options.length && !add,
      hint: hint2,
      children: [
        add && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
          "button",
          {
            type: "button",
            className: "dialkit-select-option dialkit-select-add-option",
            "data-hint": add.hint,
            onClick: () => {
              setIsOpen(false);
              add.onClick();
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: ICON_PLUS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("path", { d }, d)) }),
              add.label
            ]
          }
        ),
        normalized.map((option) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
          "button",
          {
            className: "dialkit-select-option",
            "data-selected": String(option.value === value),
            onClick: () => {
              onChange(option.value);
              setIsOpen(false);
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(OptionTiles, { tiles: option.tiles }),
              option.label
            ]
          },
          option.value
        ))
      ]
    }
  );
}
function MultiSelect({ label, value, options, onChange, display, hint: hint2 }) {
  const [openRow, setOpenRow] = (0, import_react19.useState)(null);
  const ticked = Array.isArray(value) ? value : [];
  const byGroup = display === "rows";
  const rows2 = selectRows(options, label, byGroup).map((row) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
    DropdownRow,
    {
      label: row.label,
      valueText: selectRowText(ticked, row),
      open: openRow === row.key,
      onOpenChange: (open) => setOpenRow((current2) => open ? row.key : current2 === row.key ? null : current2),
      rows: row.options.length + 1,
      disabled: !row.options.length,
      hint: byGroup ? void 0 : hint2,
      multiple: true,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(CheckOption, { label: "All", selected: !row.options.some((option) => ticked.includes(option.value)), onClick: () => onChange(clearSelectRow(ticked, row)) }),
        row.options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
          CheckOption,
          {
            label: option.label,
            selected: ticked.includes(option.value),
            onClick: () => onChange(toggleSelectValue(ticked, option.value))
          },
          option.value
        ))
      ]
    },
    row.key
  ));
  return byGroup ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "dialkit-select-rows", "data-hint": hint2, children: rows2 }) : rows2[0];
}
function CheckOption({ label, selected, onClick }) {
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("button", { type: "button", className: "dialkit-select-option dialkit-select-check-option", "data-selected": String(selected), onClick, children: [
    label,
    selected && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("svg", { className: "dialkit-select-check", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("path", { d: ICON_CHECK }) })
  ] });
}
function DropdownRow({ label, valueText, valueTiles, open: isOpen, onOpenChange: setIsOpen, rows: rows2, disabled, hint: hint2, multiple, children }) {
  const resyncPresence = usePresenceResync();
  const triggerRef = (0, import_react19.useRef)(null);
  const dropdownRef = (0, import_react19.useRef)(null);
  const [portalTarget, setPortalTarget] = (0, import_react19.useState)(null);
  const [pos, setPos] = (0, import_react19.useState)(null);
  const updatePos = (0, import_react19.useCallback)(() => {
    const el = triggerRef.current;
    if (!el || !portalTarget) return;
    const dropdownHeight = dropdownRef.current ? dropdownRef.current.scrollHeight + 2 : 10 + rows2 * 36;
    setPos(getDropdownPosition(el, portalTarget, { dropdownHeight, fixed: true }));
  }, [rows2, portalTarget]);
  (0, import_react19.useEffect)(() => {
    setPortalTarget(getDialKitPortalRoot(triggerRef.current) ?? document.body);
  }, []);
  (0, import_react19.useEffect)(() => {
    if (!isOpen) return;
    if (!triggerRef.current) return;
    const stopPosition = observeDropdownPosition(triggerRef.current, updatePos, () => dropdownRef.current);
    const stopKeyboard = observeDropdownKeyboard(triggerRef.current, () => dropdownRef.current, () => setIsOpen(false));
    return () => {
      stopKeyboard();
      stopPosition();
    };
  }, [isOpen, updatePos]);
  (0, import_react19.useEffect)(() => {
    if (!isOpen) return;
    const handleClick = (e) => {
      const target = e.target;
      if (triggerRef.current && !triggerRef.current.contains(target) && dropdownRef.current && !dropdownRef.current.contains(target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen]);
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dialkit-select-row", "data-hint": hint2, children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
      "button",
      {
        ref: triggerRef,
        className: "dialkit-select-trigger",
        onClick: () => setIsOpen(!isOpen),
        "data-open": String(isOpen),
        type: "button",
        "aria-haspopup": "listbox",
        "aria-expanded": isOpen,
        disabled,
        onKeyDown: (e) => openDropdownOnKey(e, () => setIsOpen(true)),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dialkit-select-label", children: label }),
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: "dialkit-select-right", children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(OptionTiles, { tiles: valueTiles }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "dialkit-select-value", children: valueText }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
              import_react20.motion.svg,
              {
                className: "dialkit-select-chevron",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2.5",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                animate: { rotate: isOpen ? 180 : 0 },
                transition: { type: "spring", visualDuration: 0.2, bounce: 0.15 },
                children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("path", { d: ICON_CHEVRON })
              }
            )
          ] })
        ]
      }
    ),
    portalTarget && (0, import_react_dom.createPortal)(
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_react20.AnimatePresence, { onExitComplete: resyncPresence, children: isOpen && pos && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
        import_react20.motion.div,
        {
          ref: dropdownRef,
          className: "dialkit-select-dropdown",
          "aria-multiselectable": multiple ? "true" : void 0,
          initial: { opacity: 0, y: pos.above ? 8 : -8, scale: 0.95 },
          animate: { opacity: 1, y: 0, scale: 1 },
          exit: { opacity: 0, y: pos.above ? 8 : -8, scale: 0.95 },
          transition: { type: "spring", visualDuration: 0.15, bounce: 0 },
          style: {
            position: "fixed",
            left: pos.left,
            top: pos.top,
            width: pos.width,
            maxHeight: pos.maxHeight,
            transformOrigin: pos.above ? "bottom" : "top"
          },
          children
        }
      ) }),
      portalTarget
    )
  ] });
}

// src/components/ColorControl.tsx
var import_react21 = require("react");

// src/control-fields.ts
function element2(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  if (el instanceof HTMLButtonElement) el.type = "button";
  return el;
}
function segmentedControl(className, label, options, pick2, buttonClassName = "") {
  const root = element2("div", `dialkit-segmented ${className}`);
  root.setAttribute("role", "radiogroup");
  root.setAttribute("aria-label", label);
  root.addEventListener("keydown", handleSegmentKey);
  const pill = element2("div", "dialkit-segmented-pill");
  pill.setAttribute("aria-hidden", "true");
  root.append(pill);
  const buttons = options.map((option) => {
    const button2 = element2("button", `dialkit-segmented-button ${buttonClassName}`.trim(), option.icon ? void 0 : option.label);
    button2.setAttribute("role", "radio");
    if (option.icon) button2.append(option.icon);
    const name = option.ariaLabel ?? (option.icon && option.label);
    if (name) button2.setAttribute("aria-label", name);
    button2.addEventListener("click", () => pick2(option.value));
    root.append(button2);
    return button2;
  });
  const width = (button2) => {
    const style = getComputedStyle(button2);
    const inner = parseFloat(style.width);
    if (style.boxSizing === "border-box") return inner;
    return inner + parseFloat(style.paddingLeft) + parseFloat(style.paddingRight) + parseFloat(style.borderLeftWidth) + parseFloat(style.borderRightWidth);
  };
  const place3 = (slide) => {
    const index = buttons.findIndex((button2) => button2.dataset.active === "true");
    if (!buttons[index]?.offsetWidth) return;
    const row = getComputedStyle(root);
    const gap = parseFloat(row.columnGap) || 0;
    let left = parseFloat(row.paddingLeft);
    for (const button2 of buttons.slice(0, index)) left += width(button2) + gap;
    if (!slide) pill.style.transition = "none";
    pill.style.left = `${left}px`;
    pill.style.width = `${width(buttons[index])}px`;
    if (!slide) {
      void pill.offsetWidth;
      pill.style.transition = "";
    }
  };
  const observer = new ResizeObserver(() => place3(false));
  buttons.forEach((button2) => observer.observe(button2));
  let current2;
  return {
    root,
    buttons,
    set(value) {
      options.forEach((option, i) => {
        const active = option.value === value;
        buttons[i].setAttribute("aria-checked", String(active));
        buttons[i].tabIndex = active ? 0 : -1;
        buttons[i].dataset.active = String(active);
      });
      if (value !== current2) {
        current2 = value;
        place3(true);
      }
    },
    disconnect: () => observer.disconnect()
  };
}
function textField(className, label, text, accept) {
  const root = element2("label", className);
  const input = element2("input", `${className}-input`);
  input.type = "text";
  input.spellcheck = false;
  input.autocomplete = "off";
  input.setAttribute("aria-label", label);
  root.append(input);
  let shown = "";
  const show = () => {
    input.value = shown = text();
    input.removeAttribute("aria-invalid");
  };
  const commit = () => {
    if (accept(input.value.trim())) show();
    else input.setAttribute("aria-invalid", "true");
  };
  input.addEventListener("change", commit);
  input.addEventListener("blur", () => {
    if (input.getAttribute("aria-invalid")) show();
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      commit();
    }
    if (e.key === "Escape" && input.value !== text()) {
      e.preventDefault();
      e.stopPropagation();
      show();
    }
  });
  const sync = () => {
    const focused = document.activeElement === input;
    if (focused && input.value !== shown) return;
    const all = input.selectionStart === 0 && input.selectionEnd === input.value.length;
    show();
    if (focused && all) input.select();
  };
  return { root, input, show, sync };
}
function numberField(options) {
  const { digits, step, read } = options;
  const suffix = options.unit ?? "%";
  const parse = (text) => text ? Number(text.endsWith(suffix) ? text.slice(0, -suffix.length) : text) : NaN;
  const set = (n) => {
    const next = options.limit(Number(n.toFixed(digits)));
    if (next !== Number(read().toFixed(digits))) options.write(next);
    field2.show();
  };
  const field2 = textField(options.className, options.label, () => read().toFixed(digits), (text) => {
    const n = parse(text);
    if (Number.isFinite(n)) set(n);
    return Number.isFinite(n);
  });
  const { input } = field2;
  input.setAttribute("role", "spinbutton");
  input.inputMode = "decimal";
  input.setAttribute("aria-valuemin", String(options.min));
  if (Number.isFinite(options.max)) input.setAttribute("aria-valuemax", String(options.max));
  input.addEventListener("keydown", (e) => {
    if (!["ArrowUp", "ArrowDown"].includes(e.key) || e.altKey || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    e.stopPropagation();
    const draft = parse(input.value.trim());
    const position = (Number.isFinite(draft) ? draft : read()) / step;
    const steps = e.shiftKey ? 10 : 1;
    set((e.key === "ArrowUp" ? Math.floor(position + 1e-9) + steps : Math.ceil(position - 1e-9) - steps) * step);
  });
  const grips = [options.name, options.unit].map((text) => {
    if (!text) return void 0;
    const grip = element2("span", `${options.className}-name`, text);
    grip.setAttribute("aria-hidden", "true");
    let drag;
    let moved = false;
    grip.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      drag = { id: e.pointerId, x: e.clientX, start: read() };
      moved = false;
      grip.setPointerCapture(e.pointerId);
      options.onScrub?.(true);
    });
    grip.addEventListener("pointermove", (e) => {
      if (e.pointerId !== drag?.id) return;
      const dx = e.clientX - drag.x;
      if (!moved && Math.abs(dx) < 3) return;
      moved = true;
      set(drag.start + dx * step * (e.shiftKey ? 10 : 1));
    });
    const end = (e) => {
      if (e.pointerId !== drag?.id) return;
      drag = void 0;
      options.onScrub?.(false);
    };
    grip.addEventListener("pointerup", end);
    grip.addEventListener("lostpointercapture", end);
    grip.addEventListener("click", (e) => {
      if (moved) e.preventDefault();
    });
    return grip;
  });
  if (grips[0]) field2.root.prepend(grips[0]);
  if (grips[1]) field2.root.append(grips[1]);
  return { ...field2, sync: () => {
    input.setAttribute("aria-valuenow", read().toFixed(digits));
    field2.sync();
  } };
}

// src/saved-swatches.ts
function button(className, text = "") {
  const el = document.createElement("button");
  el.type = "button";
  el.className = className;
  el.textContent = text;
  return el;
}
function closeIcon() {
  const svg2 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg2.setAttribute("viewBox", "0 0 24 24");
  svg2.setAttribute("fill", "none");
  svg2.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(svg2.namespaceURI, "path");
  path.setAttribute("d", ICON_CLOSE);
  path.setAttribute("stroke", "currentColor");
  path.setAttribute("stroke-width", "2");
  path.setAttribute("stroke-linecap", "round");
  path.setAttribute("stroke-linejoin", "round");
  svg2.append(path);
  return svg2;
}
function savedSwatches(options) {
  const { noun, hints, hint: hint2 } = options;
  const saveButton = button("dialkit-saved-save");
  hint2(saveButton, hints.save);
  const statusLine = document.createElement("div");
  statusLine.className = "dialkit-background-status";
  statusLine.setAttribute("role", "status");
  const row = document.createElement("div");
  row.className = "dialkit-saved";
  row.setAttribute("role", "group");
  row.setAttribute("aria-label", options.label);
  let saving = false;
  let status = "";
  let signature = "";
  const currentSignature = () => JSON.stringify([options.list(), !!options.remove()]);
  const attempt = async (run, verb) => {
    status = "";
    try {
      await run();
    } catch (error) {
      status = error instanceof Error && error.message ? error.message : `Could not ${verb} the ${noun}.`;
    }
  };
  const keepFocus = (hadFocus) => {
    if (hadFocus && document.activeElement === document.body) saveButton.focus({ preventScroll: true });
  };
  const deleteSaved = async (id, deleteButton) => {
    const remove = options.remove();
    if (!remove) return;
    const hadFocus = document.activeElement === deleteButton;
    deleteButton.disabled = true;
    await attempt(() => remove(id), "delete");
    deleteButton.disabled = false;
    options.render();
    keepFocus(hadFocus);
  };
  const swatchItem = ({ id, value }, name) => {
    const item = document.createElement("div");
    item.className = "dialkit-saved-item";
    const swatch = button("dialkit-saved-swatch");
    swatch.setAttribute("aria-label", `Use ${name}`);
    swatch.style.setProperty("--dial-gradient", options.fill(value));
    swatch.addEventListener("click", () => options.use(value));
    hint2(swatch, hints.use);
    item.append(swatch);
    if (options.remove()) {
      const deleteButton = button("dialkit-background-icon-button dialkit-saved-delete");
      deleteButton.setAttribute("aria-label", `Delete ${name}`);
      deleteButton.append(closeIcon());
      hint2(deleteButton, hints.remove);
      deleteButton.addEventListener("click", () => void deleteSaved(id, deleteButton));
      item.append(deleteButton);
    }
    return item;
  };
  const sync = () => {
    const list = options.list();
    const next = currentSignature();
    if (next !== signature) {
      signature = next;
      row.querySelectorAll("[data-hint]").forEach((part) => hint2(part, void 0));
      row.replaceChildren(...list.map((swatch, i) => swatchItem(swatch, `saved ${noun} ${options.name?.(swatch.value) ?? i + 1}`)));
    }
    row.hidden = list.length === 0;
    list.forEach(({ value }, i) => row.children[i].firstElementChild.setAttribute("aria-pressed", String(options.isCurrent(value))));
    saveButton.hidden = !options.save();
    saveButton.disabled = saving;
    saveButton.textContent = saving ? "Saving\u2026" : `Save ${noun}`;
    statusLine.textContent = status;
    statusLine.hidden = !status;
  };
  saveButton.addEventListener("click", async () => {
    const save = options.save();
    if (!save || saving) return;
    const hadFocus = document.activeElement === saveButton;
    saving = true;
    options.render();
    await attempt(save, "save");
    saving = false;
    options.render();
    keepFocus(hadFocus);
  });
  return {
    parts: [saveButton, statusLine, row],
    sync,
    /** Whether the list differs from the row drawn last. */
    isStale: () => currentSignature() !== signature
  };
}

// src/store/ColorHost.ts
var STATE_KEY = /* @__PURE__ */ Symbol.for("dialkit.colorHost");
function state() {
  const scope = globalThis;
  return scope[STATE_KEY] ?? (scope[STATE_KEY] = { host: {}, saved: [], listeners: /* @__PURE__ */ new Set() });
}
function notify() {
  state().listeners.forEach((listener) => listener());
}
function setColorHost(host) {
  state().host = { ...host };
  notify();
}
function getColorHost() {
  return state().host;
}
function setSavedColors(list) {
  state().saved = list.filter(({ color }) => parseColor(color) !== null).map(({ id, color }) => ({ id, color }));
  notify();
}
function getSavedColors() {
  return state().saved;
}
function subscribeColorHost(listener) {
  const listeners = state().listeners;
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// src/color-control.ts
var FORMATS = [
  { value: "hex", label: "Hex" },
  { value: "rgb", label: "RGB" },
  { value: "hsl", label: "HSL" },
  { value: "oklch", label: "OKLCH" },
  { value: "p3", label: "P3", ariaLabel: "Display P3" }
];
var PICKER_HINTS = {
  format: "Shows the color as hex, RGB, HSL, OKLCH or P3.",
  fields: "Type a value, or drag a letter or the % to change it.",
  eyedropper: "Picks a color from anywhere on the screen.",
  save: "Keeps this color in your list.",
  swatch: "Click to use this color.",
  swatchDelete: "Deletes this saved color."
};
var colorKey = (color) => formatColor(color, "hex");
var OPACITY = { name: "%", label: "Opacity", max: 100, step: 1, digits: 0 };
function element3(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  if (el instanceof HTMLButtonElement) el.type = "button";
  return el;
}
function eyedropperIcon() {
  const svg2 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg2.setAttribute("viewBox", "0 0 24 24");
  svg2.setAttribute("fill", "none");
  svg2.setAttribute("stroke", "currentColor");
  svg2.setAttribute("stroke-width", "2");
  svg2.setAttribute("stroke-linecap", "round");
  svg2.setAttribute("stroke-linejoin", "round");
  svg2.setAttribute("aria-hidden", "true");
  for (const d of ["m2 22 1-1h3l9-9", "M3 21v-3l9-9", "m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z"]) {
    const path = document.createElementNS(svg2.namespaceURI, "path");
    path.setAttribute("d", d);
    svg2.append(path);
  }
  return svg2;
}
function hsvChannels(h, s, v) {
  const f = (n) => {
    const k = (n + h / 60) % 6;
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return [f(5), f(3), f(1)];
}
function hslChannels(h, s, l) {
  const k = s * Math.min(l, 1 - l);
  const f = (n) => {
    const t = (n + h / 30) % 12;
    return l - k * Math.max(-1, Math.min(t - 3, 9 - t, 1));
  };
  return [f(0), f(8), f(4)];
}
function mountColorControl(host, initial, presentation = "popover") {
  const inline = presentation === "inline";
  let props = initial;
  let color = parseColor(props.value) ?? { l: 0, c: 0, h: 0, a: 1 };
  let format = colorFormat(props.value);
  let lastEmitted;
  let popup;
  let stopPosition;
  let paintFrame = 0;
  let stopFormats;
  let eyedropperAbort;
  let stopSwatches;
  let updatePicker = () => {
  };
  const row = element3("div", "dialkit-color-control");
  const label = element3("span", "dialkit-color-label");
  const inputs = element3("div", "dialkit-color-inputs");
  const valueInput = element3("input", "dialkit-color-value");
  valueInput.type = "text";
  valueInput.spellcheck = false;
  valueInput.autocomplete = "off";
  const swatch = element3("button", "dialkit-color-swatch");
  swatch.setAttribute("aria-haspopup", "dialog");
  swatch.setAttribute("aria-expanded", "false");
  inputs.append(valueInput, swatch);
  row.append(label, inputs);
  host.append(row);
  if (inline) row.style.display = "none";
  const render = () => {
    label.textContent = props.label;
    setHint(row, props.hint);
    valueInput.setAttribute("aria-label", `${props.label} color value`);
    if (document.activeElement !== valueInput) valueInput.value = shownColorValue(props.value);
    swatch.style.setProperty("--dial-color", props.value);
    swatch.setAttribute("aria-label", `Pick ${props.label.toLowerCase()} color`);
    updatePicker();
  };
  const commit = (next, nextFormat = format) => {
    format = nextFormat;
    color = format === "oklch" ? next : fitGamut(next, formatGamut(format));
    const value = formatColor(color, format);
    lastEmitted = value;
    props = { ...props, value };
    render();
    props.onChange(value);
  };
  const acceptText = (input) => {
    const parsed = parseColor(input.value);
    if (!parsed) {
      input.setAttribute("aria-invalid", "true");
      return false;
    }
    input.removeAttribute("aria-invalid");
    color = parsed;
    format = colorFormat(input.value);
    const value = input.value.trim();
    lastEmitted = value;
    props = { ...props, value };
    render();
    props.onChange(value);
    return true;
  };
  valueInput.addEventListener("focus", () => valueInput.select());
  valueInput.addEventListener("change", () => acceptText(valueInput));
  valueInput.addEventListener("blur", () => {
    if (valueInput.getAttribute("aria-invalid")) {
      valueInput.value = shownColorValue(props.value);
      valueInput.removeAttribute("aria-invalid");
    }
  });
  valueInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      if (acceptText(valueInput)) valueInput.blur();
    }
    if (e.key === "Escape") {
      valueInput.value = shownColorValue(props.value);
      valueInput.removeAttribute("aria-invalid");
      valueInput.blur();
    }
    e.stopPropagation();
  });
  const close2 = (restoreFocus = false) => {
    stopPosition?.();
    stopPosition = void 0;
    cancelAnimationFrame(paintFrame);
    if (popup) popup.querySelectorAll("[data-hint]").forEach((part) => setHint(part, void 0));
    stopFormats?.();
    stopFormats = void 0;
    stopSwatches?.();
    stopSwatches = void 0;
    eyedropperAbort?.abort();
    eyedropperAbort = void 0;
    popup?.remove();
    popup = void 0;
    updatePicker = () => {
    };
    delete row.dataset.open;
    swatch.setAttribute("aria-expanded", "false");
    document.removeEventListener("pointerdown", outside);
    document.removeEventListener("focusin", focusOutside);
    if (restoreFocus) swatch.focus({ preventScroll: true });
  };
  const outside = (e) => {
    if (!popup?.contains(e.target) && !row.contains(e.target)) close2();
  };
  const focusOutside = (e) => {
    if (!popup?.contains(e.target) && !row.contains(e.target)) close2();
  };
  const open = () => {
    if (popup) {
      if (!inline) close2();
      return;
    }
    const root = inline ? host : getDialKitPortalRoot(host) ?? host;
    popup = element3("div", "dialkit-color-popover");
    popup.dataset.presentation = presentation;
    popup.style.position = inline ? "static" : "fixed";
    popup.setAttribute("role", inline ? "group" : "dialog");
    popup.setAttribute("aria-label", `${props.label} color picker`);
    const plane = element3("div", "dialkit-color-plane");
    plane.setAttribute("role", "group");
    plane.tabIndex = 0;
    let canvas = element3("canvas", "dialkit-color-canvas");
    canvas.width = 252;
    canvas.height = 160;
    canvas.setAttribute("aria-hidden", "true");
    const marker = element3("span", "dialkit-color-marker");
    marker.setAttribute("aria-hidden", "true");
    plane.append(canvas, marker);
    setHint(plane, HINTS.colorPlane);
    const tracks = element3("div", "dialkit-color-tracks");
    function track(name, max, step, className, hint2) {
      const line = element3("label", "dialkit-color-track-row");
      const input = element3("input", `dialkit-color-track ${className}`);
      input.type = "range";
      input.min = "0";
      input.max = String(max);
      input.step = String(step);
      input.setAttribute("aria-label", name);
      line.append(input);
      tracks.append(line);
      setHint(line, hint2);
      return input;
    }
    const hue = track("Hue", 360, 0.1, "dialkit-color-hue", HINTS.colorHue);
    const opacity = track("Opacity", 100, 1, "dialkit-color-opacity", HINTS.colorOpacity);
    hue.addEventListener("input", () => {
      const at = handle();
      commit(colorAt(at.x, at.y, Number(hue.value)));
    });
    opacity.addEventListener("input", () => commit({ ...color, a: Number(opacity.value) / 100 }));
    const formatRow = element3("div", "dialkit-labeled-control dialkit-color-format-row");
    const formats = segmentedControl("dialkit-color-formats", "Color format", FORMATS, (f) => commit(color, f), "dialkit-color-format");
    formatRow.append(formats.root);
    stopFormats = formats.disconnect;
    setHint(formats.root, PICKER_HINTS.format);
    const fieldsRow = element3("div", "dialkit-color-fields-row");
    const fields = element3("div", "dialkit-color-fields");
    setHint(fields, PICKER_HINTS.fields);
    const EyeDropper = window.EyeDropper;
    if (EyeDropper) {
      const eyedropper = element3("button", "dialkit-color-eyedropper");
      eyedropper.setAttribute("aria-label", "Pick a color from the screen");
      setHint(eyedropper, PICKER_HINTS.eyedropper);
      eyedropper.append(eyedropperIcon());
      eyedropper.addEventListener("click", async () => {
        eyedropperAbort?.abort();
        const abort = eyedropperAbort = new AbortController();
        try {
          const picked = parseColor((await new EyeDropper().open({ signal: abort.signal })).sRGBHex);
          if (picked && !abort.signal.aborted) commit({ ...picked, a: color.a });
        } catch {
        }
        if (eyedropperAbort === abort) eyedropperAbort = void 0;
      });
      fieldsRow.append(eyedropper);
    }
    fieldsRow.append(fields);
    let fieldsFormat;
    let syncFields = [];
    let typed;
    const channelKey = () => formatColor({ ...color, a: 1 }, format);
    const channelValues = (f) => typed?.key === channelKey() ? typed.values : colorChannels(color, f);
    const channelField = (channel, label2, read, write) => {
      const field2 = numberField({
        className: "dialkit-color-field",
        label: label2,
        // Opacity's % follows its number; a channel's letter leads.
        ...channel === OPACITY ? { unit: channel.name } : { name: channel.name },
        min: 0,
        max: channel.max,
        step: channel.step,
        digits: channel.digits,
        limit: (n) => clampChannel(channel, n),
        read,
        write
      });
      field2.root.dataset.channel = channel.label.toLowerCase();
      return field2;
    };
    const hexField = () => {
      const field2 = textField("dialkit-color-field", "Hex value", () => formatColor({ ...color, a: 1 }, "hex"), (text) => {
        const hex = text.replace(/^#?/, "#");
        if (/^#[\da-f]+$/i.test(hex)) {
          const parsed2 = parseColor(hex);
          if (!parsed2) return false;
          const next = { ...parsed2, a: hex.length === 5 || hex.length === 9 ? parsed2.a : color.a };
          if (formatColor(next, "hex") !== formatColor(color, "hex")) commit(next);
          return true;
        }
        const parsed = parseColor(text);
        if (parsed) commit(parsed, colorFormat(text));
        return !!parsed;
      });
      field2.root.dataset.channel = "hex";
      return field2;
    };
    const opacityField = channelField(OPACITY, "Alpha percentage", () => color.a * 100, (n) => commit({ ...color, a: n / 100 }));
    fields.append(opacityField.root);
    let channelFields = [];
    const buildFields = () => {
      const f = format;
      const mode = FORMATS.find((option) => option.value === f);
      const channels = f === "hex" ? [hexField()] : COLOR_CHANNELS[f].map((channel, i) => channelField(channel, `${mode.ariaLabel ?? mode.label} ${channel.label}`, () => channelValues(f)[i], (n) => {
        const values = channelValues(f).slice();
        values[i] = n;
        const converted = channelsToColor(values, f, color.a);
        const next = f === "oklch" || f === "hsl" || converted.c > 1e-7 ? converted : { ...converted, h: color.h };
        typed = { key: formatColor({ ...next, a: 1 }, f), values };
        commit(next);
      }));
      fieldsFormat = f;
      syncFields = [...channels, opacityField].map((field2) => field2.sync);
      const focused = channelFields.findIndex((field2) => field2.input === document.activeElement);
      channelFields.forEach((field2) => field2.root.remove());
      opacityField.root.before(...channels.map((field2) => field2.root));
      channelFields = channels;
      if (focused >= 0) {
        const field2 = channels[focused] ?? channels[0];
        field2.show();
        field2.input.focus({ preventScroll: true });
        field2.input.select();
      }
    };
    const planeKind = () => format === "oklch" ? "oklch" : format === "hsl" ? "hsl" : "hsv";
    const gamut = () => formatGamut(format);
    const PLANE_LABEL = {
      hsv: "Color field; use arrow keys to adjust saturation and brightness",
      hsl: "Color field; use arrow keys to adjust saturation and lightness",
      oklch: "Color field; use arrow keys to adjust chroma and lightness"
    };
    let saturation = 0;
    const planeHue = () => planeKind() === "oklch" ? color.h : planeKind() === "hsl" ? colorChannels(color, "hsl")[0] : colorToHsv(color, gamut())[0];
    const handle = () => {
      if (planeKind() === "hsv") {
        const [, s, v] = colorToHsv(color, gamut());
        if (v > 0) saturation = s;
        return { x: saturation, y: 1 - v };
      }
      if (planeKind() === "hsl") {
        const [, s, l] = colorChannels(color, "hsl");
        if (l > 0 && l < 100) saturation = s / 100;
        return { x: saturation, y: 1 - l / 100 };
      }
      const max = maxChroma(color.l, color.h, gamut());
      if (max > 0) saturation = clamp(color.c / max);
      return { x: saturation, y: 1 - color.l };
    };
    const colorAt = (x, y, h = planeHue()) => {
      saturation = x;
      if (planeKind() === "hsv") return hsvToColor(h, x, 1 - y, color.a, gamut());
      if (planeKind() === "hsl") return channelsToColor([h, x * 100, (1 - y) * 100], "hsl", color.a);
      return { ...color, l: 1 - y, c: x * maxChroma(1 - y, h, gamut()), h };
    };
    let lastPaint = "";
    let lastHueTrack = "";
    let ctx = null;
    let ctxGamut;
    let canvasSpace = "srgb";
    const context = (space) => {
      if (ctxGamut === space) return ctx;
      if (ctxGamut) {
        const next = canvas.cloneNode();
        canvas.replaceWith(next);
        canvas = next;
      }
      ctxGamut = space;
      ctx = canvas.getContext("2d", { colorSpace: space === "p3" ? "display-p3" : "srgb" });
      canvasSpace = ctx?.getContextAttributes?.().colorSpace === "display-p3" ? "p3" : "srgb";
      return ctx;
    };
    const paint = () => {
      const kind = planeKind(), space = gamut(), h = planeHue();
      const key = `${kind}:${space}:${h}`;
      if (key === lastPaint) return;
      const target = context(space);
      if (!target) return;
      lastPaint = key;
      const pixels = target.createImageData(canvas.width, canvas.height);
      for (let y = 0; y < canvas.height; y++) {
        const t = 1 - y / (canvas.height - 1);
        const max = kind === "oklch" ? maxChroma(t, h, space) : 0;
        for (let x = 0; x < canvas.width; x++) {
          const u = x / (canvas.width - 1);
          const rgb = kind === "hsv" && canvasSpace === space ? hsvChannels(h, u, t) : kind === "hsl" && canvasSpace === "srgb" ? hslChannels(h, u, t) : colorToRgb(kind === "hsv" ? hsvToColor(h, u, t, 1, space) : kind === "hsl" ? channelsToColor([h, u * 100, t * 100], "hsl") : { l: t, c: u * max, h, a: 1 }, canvasSpace);
          const index = (y * canvas.width + x) * 4;
          rgb.forEach((n, i) => {
            pixels.data[index + i] = Math.round(clamp(n) * 255);
          });
          pixels.data[index + 3] = 255;
        }
      }
      target.putImageData(pixels, 0, 0);
    };
    const hueTrack = (at) => {
      const kind = planeKind(), space = gamut();
      const stops = Array.from({ length: 73 }, (_, i) => {
        const h = i * 5;
        if (kind === "hsl") return `hsl(${h} ${(at.x * 100).toFixed(2)}% ${((1 - at.y) * 100).toFixed(2)}%)`;
        if (kind === "hsv") return formatColor(hsvToColor(h, at.x, 1 - at.y, 1, space), space === "p3" ? "p3" : "rgb");
        return formatColor({ l: color.l, c: at.x * maxChroma(color.l, h, space), h, a: 1 }, "oklch");
      });
      const interpolation = kind === "oklch" ? " in oklab" : space === "p3" ? " in display-p3" : "";
      return `linear-gradient(to right${interpolation}, ${stops.join(", ")})`;
    };
    let savedList = [];
    const readSaved = () => {
      savedList = getSavedColors().map(({ id, color: css }) => ({ id, value: { css, key: colorKey(parseColor(css)) } }));
    };
    readSaved();
    const swatches = savedSwatches({
      noun: "color",
      label: "Saved colors",
      hints: { save: PICKER_HINTS.save, use: PICKER_HINTS.swatch, remove: PICKER_HINTS.swatchDelete },
      hint: setHint,
      list: () => savedList,
      name: ({ css }) => shownColorValue(css),
      fill: ({ css }) => `linear-gradient(${css}, ${css})`,
      isCurrent: ({ key }) => key === colorKey(color),
      // The color keeps the format tab that is open.
      use: ({ css }) => commit(parseColor(css)),
      save: () => {
        const save = getColorHost().saveColor;
        return save && (async () => {
          const key = colorKey(color);
          if (savedList.some(({ value }) => value.key === key)) return;
          const entry = await save(formatColor(color, format));
          if (entry && typeof entry.id === "string" && !getSavedColors().some(({ id }) => id === entry.id)) {
            setSavedColors([...getSavedColors(), entry]);
          }
        });
      },
      remove: () => {
        const remove = getColorHost().deleteColor;
        return remove && (async (id) => {
          await remove(id);
          if (getSavedColors().some((entry) => entry.id === id)) setSavedColors(getSavedColors().filter((entry) => entry.id !== id));
        });
      },
      render: () => {
        if (popup) swatches.sync();
      }
    });
    stopSwatches = subscribeColorHost(() => {
      readSaved();
      swatches.sync();
    });
    updatePicker = () => {
      popup?.setAttribute("aria-label", `${props.label} color picker`);
      plane.setAttribute("aria-label", PLANE_LABEL[planeKind()]);
      const at = handle();
      const h = planeHue();
      marker.style.left = `${at.x * 100}%`;
      marker.style.top = `${at.y * 100}%`;
      marker.style.background = formatColor({ ...color, a: 1 }, "oklch");
      hue.value = String(h);
      opacity.value = String(color.a * 100);
      hue.setAttribute("aria-valuetext", `${Math.round(h)} degrees`);
      opacity.setAttribute("aria-valuetext", `${Math.round(color.a * 100)} percent`);
      const hueTrackKey = `${planeKind()}:${gamut()}:${at.x.toFixed(5)}:${at.y.toFixed(5)}:${color.l.toFixed(5)}`;
      if (hueTrackKey !== lastHueTrack) {
        lastHueTrack = hueTrackKey;
        hue.style.setProperty("--dial-color-track-bg", hueTrack(at));
      }
      hue.style.setProperty("--dial-color-thumb", formatColor({ ...color, a: 1 }, "oklch"));
      opacity.style.setProperty("--dial-color-thumb", formatColor(color, "oklch"));
      opacity.style.setProperty("--dial-color-opaque", formatColor({ ...color, a: 1 }, "oklch"));
      formats.set(format);
      if (fieldsFormat !== format) buildFields();
      syncFields.forEach((sync) => sync());
      swatches.sync();
      cancelAnimationFrame(paintFrame);
      paintFrame = requestAnimationFrame(paint);
    };
    const move = (e) => {
      const rect = plane.getBoundingClientRect();
      commit(colorAt(clamp((e.clientX - rect.left) / rect.width), clamp((e.clientY - rect.top) / rect.height)));
    };
    plane.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      plane.focus({ preventScroll: true });
      plane.setPointerCapture(e.pointerId);
      move(e);
    });
    plane.addEventListener("keydown", (e) => {
      if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
      e.preventDefault();
      const step = e.shiftKey ? 0.1 : 0.01;
      const at = handle();
      const x = clamp(at.x + (e.key === "ArrowRight" ? step : e.key === "ArrowLeft" ? -step : 0));
      const y = clamp(at.y + (e.key === "ArrowDown" ? step : e.key === "ArrowUp" ? -step : 0));
      commit(colorAt(x, y));
    });
    plane.addEventListener("pointermove", (e) => {
      if (plane.hasPointerCapture(e.pointerId)) move(e);
    });
    plane.addEventListener("pointerup", (e) => {
      if (plane.hasPointerCapture(e.pointerId)) plane.releasePointerCapture(e.pointerId);
    });
    popup.addEventListener("keydown", (e) => {
      if (inline) return;
      if (e.key === "Escape") {
        e.preventDefault();
        close2(true);
      }
      if (e.key === "Tab") {
        const first = formats.buttons.find((button2) => button2.tabIndex === 0);
        const last = [...popup.querySelectorAll("input, button:not(:disabled)")].filter((part) => !part.closest("[hidden]")).pop();
        if (e.shiftKey && document.activeElement === first || !e.shiftKey && document.activeElement === last) {
          swatch.focus({ preventScroll: true });
          close2();
        }
      }
      if (!isHintKey(e)) e.stopPropagation();
    });
    popup.append(formatRow, plane, tracks, fieldsRow, ...swatches.parts);
    root.append(popup);
    const updatePosition = () => {
      if (!popup) return;
      if (!host.isConnected || row.getClientRects().length === 0) {
        close2();
        return;
      }
      const p = getDropdownPosition(row, root, { dropdownHeight: popup.scrollHeight + 2, width: 280, maxHeight: 480, preferSide: true, fixed: true, gap: 8 });
      Object.assign(popup.style, { left: `${p.left}px`, top: `${p.top}px`, width: `${p.width}px`, maxHeight: `${p.maxHeight}px`, transformOrigin: p.above ? "bottom" : "top" });
    };
    updatePicker();
    if (inline) return;
    stopPosition = observeDropdownPosition(row, updatePosition, () => popup);
    row.dataset.open = "true";
    swatch.setAttribute("aria-expanded", "true");
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", focusOutside);
    formats.buttons.find((button2) => button2.getAttribute("aria-checked") === "true")?.focus({ preventScroll: true });
  };
  swatch.addEventListener("click", open);
  render();
  if (inline) open();
  return {
    update(next) {
      const parsed = parseColor(next.value);
      if (parsed && next.value !== lastEmitted && next.value !== props.value) {
        color = { ...parsed, h: parsed.c < 1e-7 && colorFormat(next.value) !== "hsl" ? color.h : parsed.h };
        format = colorFormat(next.value);
      }
      props = next;
      render();
    },
    /** Closes the popover picker. */
    close() {
      if (!inline) close2();
    },
    destroy() {
      close2();
      setHint(row, void 0);
      row.remove();
    }
  };
}

// src/components/ColorControl.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
function ColorControl(props) {
  const host = (0, import_react21.useRef)(null);
  const control = (0, import_react21.useRef)();
  const latest = (0, import_react21.useRef)(props);
  latest.current = props;
  (0, import_react21.useLayoutEffect)(() => {
    control.current = mountColorControl(host.current, latest.current);
    return () => control.current?.destroy();
  }, []);
  (0, import_react21.useEffect)(() => {
    control.current?.update(props);
  });
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { ref: host, className: "dialkit-color-host" });
}

// src/components/ImageControl.tsx
var import_react22 = require("react");

// src/image-control.ts
var imageControlId = 0;
var MAX_FILE_SIZE = 10 * 1024 * 1024;
function element4(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  if (tag === "button") el.type = "button";
  return el;
}
function icon(kind) {
  const svg2 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg2.setAttribute("viewBox", "0 0 24 24");
  svg2.setAttribute("fill", "none");
  svg2.setAttribute("stroke", "currentColor");
  svg2.setAttribute("stroke-width", "1.5");
  svg2.setAttribute("stroke-linecap", "round");
  svg2.setAttribute("stroke-linejoin", "round");
  svg2.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(svg2.namespaceURI, "path");
  path.setAttribute("d", kind === "upload" ? "M12 16V3m-4 4 4-4 4 4M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5" : "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm-2 13 5-5 4 4 3-3 6 6M15 7h.01");
  svg2.append(path);
  return svg2;
}
function imageLabel(value) {
  if (!value) return "No image";
  if (value.startsWith("data:") || value.startsWith("blob:")) return "Uploaded image";
  const name = value.split(/[?#]/)[0].split("/").filter(Boolean).pop();
  try {
    return name ? decodeURIComponent(name) : "Image";
  } catch {
    return name || "Image";
  }
}
function imageOptions(options = [], uploaded = [], value = "") {
  const unique = /* @__PURE__ */ new Map();
  for (const option of [...options, ...uploaded]) {
    const item = typeof option === "string" ? { value: option, label: imageLabel(option) } : option;
    if (item.value && !unique.has(item.value)) unique.set(item.value, item);
  }
  if (value && !unique.has(value)) unique.set(value, { value, label: imageLabel(value) });
  return [...unique.values()];
}
function preview(className) {
  const frame = element4("span", `dialkit-image-frame ${className}`);
  const fallback = element4("span", "dialkit-image-fallback");
  fallback.append(icon("image"));
  const img = element4("img", "dialkit-image-img");
  img.alt = "";
  img.draggable = false;
  img.decoding = "async";
  img.hidden = true;
  frame.append(fallback, img);
  let current2;
  img.addEventListener("load", () => {
    img.hidden = false;
    fallback.hidden = true;
  });
  img.addEventListener("error", () => {
    img.hidden = true;
    fallback.hidden = false;
  });
  return {
    frame,
    update(value) {
      if (value === current2) return;
      current2 = value;
      img.hidden = true;
      fallback.hidden = false;
      if (value) img.src = value;
      else img.removeAttribute("src");
    }
  };
}
function mountImageControl(host, initial, presentation = "popover") {
  const inline = presentation === "inline";
  let props = initial;
  const uploaded = [];
  let popup;
  let stopPosition;
  let updatePicker = () => {
  };
  let resetUpload = () => {
  };
  let reader;
  let uploadRequest = 0;
  const popupId = `dialkit-image-picker-${++imageControlId}`;
  const trigger = element4("button", "dialkit-image-control");
  const label = element4("span", "dialkit-image-label");
  const name = element4("span", "dialkit-image-value");
  const thumbnail2 = preview("dialkit-image-thumbnail");
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.setAttribute("aria-expanded", "false");
  trigger.append(label, name, thumbnail2.frame);
  const fileInput = element4("input", "dialkit-image-file");
  fileInput.type = "file";
  fileInput.accept = "image/*";
  fileInput.hidden = true;
  host.append(trigger, fileInput);
  if (inline) trigger.style.display = "none";
  const choices = () => imageOptions(props.options, uploaded, props.value);
  const render = () => {
    label.textContent = props.label;
    setHint(trigger, props.hint);
    name.textContent = choices().find((item) => item.value === props.value)?.label ?? "No image";
    trigger.setAttribute("aria-label", `Choose ${props.label.toLowerCase()} image: ${name.textContent}`);
    thumbnail2.update(props.value);
    updatePicker();
  };
  const commit = (value) => {
    props = { ...props, value };
    render();
    props.onChange(value);
  };
  const close2 = (restoreFocus = false) => {
    uploadRequest++;
    reader?.abort();
    reader = void 0;
    fileInput.onchange = null;
    stopPosition?.();
    stopPosition = void 0;
    if (popup) popup.querySelectorAll("[data-hint]").forEach((part) => setHint(part, void 0));
    popup?.remove();
    popup = void 0;
    updatePicker = () => {
    };
    resetUpload = () => {
    };
    delete trigger.dataset.open;
    trigger.setAttribute("aria-expanded", "false");
    trigger.removeAttribute("aria-controls");
    document.removeEventListener("pointerdown", outside);
    document.removeEventListener("focusin", focusOutside);
    if (restoreFocus) trigger.focus({ preventScroll: true });
  };
  const outside = (event) => {
    if (!popup?.contains(event.target) && !host.contains(event.target)) close2();
  };
  const focusOutside = (event) => {
    if (!popup?.contains(event.target) && !host.contains(event.target)) close2();
  };
  const open = () => {
    if (popup) {
      if (!inline) close2();
      return;
    }
    const root = inline ? host : getDialKitPortalRoot(host) ?? host;
    popup = element4("div", "dialkit-image-popover");
    popup.dataset.presentation = presentation;
    popup.style.position = inline ? "static" : "fixed";
    popup.id = popupId;
    popup.setAttribute("role", inline ? "group" : "dialog");
    const heading = element4("div", "dialkit-image-heading");
    const title = element4("span", "dialkit-image-title");
    const clear = element4("button", "dialkit-image-clear", "Remove");
    clear.addEventListener("click", () => {
      commit("");
      if (!inline) close2(true);
    });
    heading.append(title, clear);
    setHint(clear, HINTS.imageClear);
    const grid = element4("div", "dialkit-image-grid");
    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", "Available images");
    const empty = element4("div", "dialkit-image-empty", "Choose an image to get started.");
    const upload = element4("button", "dialkit-button dialkit-image-upload");
    const uploadText = element4("span", "", "Upload image");
    upload.append(icon("upload"), uploadText);
    setHint(upload, HINTS.imageUpload);
    const status = element4("div", "dialkit-image-status");
    status.setAttribute("role", "status");
    status.hidden = true;
    upload.addEventListener("click", () => {
      if (!busy) fileInput.click();
    });
    let buttons = [];
    let previousItems = [];
    let busy = false;
    const setBusy = (next) => {
      busy = next;
      upload.setAttribute("aria-disabled", String(next));
      uploadText.textContent = next ? "Loading image\u2026" : "Upload image";
      grid.setAttribute("aria-busy", String(next));
    };
    resetUpload = () => {
      uploadRequest++;
      reader?.abort();
      reader = void 0;
      setBusy(false);
      status.hidden = true;
    };
    const acceptFile = (file) => {
      if (busy) return;
      status.hidden = true;
      if (!file.type.startsWith("image/") || file.size > MAX_FILE_SIZE) {
        status.textContent = file.size > MAX_FILE_SIZE ? "Choose an image smaller than 10 MB." : "Choose an image file, such as PNG, JPG, WebP, GIF, or SVG.";
        status.hidden = false;
        return;
      }
      const request = ++uploadRequest;
      setBusy(true);
      const fail = () => {
        if (request !== uploadRequest) return;
        setBusy(false);
        status.textContent = "This image could not be opened. Try another file.";
        status.hidden = false;
      };
      reader = new FileReader();
      reader.addEventListener("error", fail);
      reader.addEventListener("load", () => {
        if (request !== uploadRequest) return;
        const value = reader?.result;
        reader = void 0;
        if (typeof value !== "string") {
          fail();
          return;
        }
        const check = new Image();
        check.onerror = fail;
        check.onload = () => {
          if (request !== uploadRequest) return;
          setBusy(false);
          if (!uploaded.some((item) => item.value === value)) uploaded.push({ value, label: file.name });
          commit(value);
          buttons.find((button2) => button2.getAttribute("aria-pressed") === "true")?.focus({ preventScroll: true });
        };
        check.src = value;
      });
      reader.readAsDataURL(file);
    };
    fileInput.onchange = () => {
      const file = fileInput.files?.[0];
      fileInput.value = "";
      if (file) acceptFile(file);
    };
    popup.addEventListener("dragover", (event) => {
      if (!event.dataTransfer?.types.includes("Files")) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = "copy";
      popup.dataset.dragging = "true";
    });
    popup.addEventListener("dragleave", (event) => {
      if (!popup?.contains(event.relatedTarget)) delete popup.dataset.dragging;
    });
    popup.addEventListener("drop", (event) => {
      event.preventDefault();
      delete popup.dataset.dragging;
      const file = event.dataTransfer?.files[0];
      if (file) acceptFile(file);
    });
    grid.addEventListener("keydown", (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const index = buttons.indexOf(document.activeElement);
      if (index < 0) return;
      const columns = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
      const next = event.key === "ArrowRight" ? index + 1 : event.key === "ArrowLeft" ? index - 1 : event.key === "ArrowDown" ? index + columns : event.key === "ArrowUp" ? index - columns : event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : void 0;
      if (next === void 0) return;
      event.preventDefault();
      const button2 = buttons[Math.max(0, Math.min(buttons.length - 1, next))];
      buttons.forEach((item) => {
        item.tabIndex = item === button2 ? 0 : -1;
      });
      button2.focus({ preventScroll: true });
      button2.scrollIntoView({ block: "nearest" });
    });
    popup.addEventListener("keydown", (event) => {
      if (inline) return;
      if (!isHintKey(event)) event.stopPropagation();
      if (event.key === "Escape") {
        event.preventDefault();
        close2(true);
      }
      if (event.key === "Tab") {
        const first = clear.hidden ? buttons.find((button2) => button2.tabIndex === 0) ?? upload : clear;
        if (event.shiftKey && document.activeElement === first || !event.shiftKey && document.activeElement === upload) {
          const next = adjacentTabStop(trigger, event.shiftKey);
          close2(true);
          if (next) {
            event.preventDefault();
            next.focus();
          }
        }
      }
    });
    updatePicker = () => {
      popup?.setAttribute("aria-label", `${props.label} image picker`);
      title.textContent = props.label;
      clear.hidden = !props.value;
      clear.setAttribute("aria-label", `Remove ${props.label.toLowerCase()} image`);
      const items = choices();
      empty.hidden = items.length > 0;
      grid.hidden = items.length === 0;
      if (items.length !== previousItems.length || items.some((item, i) => item.value !== previousItems[i].value || item.label !== previousItems[i].label)) {
        const focusedIndex = buttons.indexOf(document.activeElement);
        previousItems = items;
        buttons = items.map((item) => {
          const button2 = element4("button", "dialkit-image-option");
          button2.setAttribute("aria-label", item.label);
          const thumb = preview("dialkit-image-option-preview");
          thumb.update(item.value);
          button2.append(thumb.frame);
          button2.addEventListener("click", () => {
            resetUpload();
            commit(item.value);
          });
          return button2;
        });
        grid.replaceChildren(...buttons);
        if (focusedIndex >= 0) buttons[Math.min(focusedIndex, buttons.length - 1)]?.focus({ preventScroll: true });
      }
      const selected = items.findIndex((item) => item.value === props.value);
      buttons.forEach((button2, index) => {
        button2.setAttribute("aria-pressed", String(index === selected));
        button2.tabIndex = index === Math.max(0, selected) ? 0 : -1;
      });
    };
    popup.append(heading, grid, empty, upload, status);
    root.append(popup);
    render();
    const position = () => {
      if (!popup) return;
      if (!host.isConnected || trigger.getClientRects().length === 0) {
        close2();
        return;
      }
      const p = getDropdownPosition(trigger, root, { dropdownHeight: popup.scrollHeight + 2, width: 320, maxHeight: 560, preferSide: true, fixed: true, gap: 8 });
      Object.assign(popup.style, { left: `${p.left}px`, top: `${p.top}px`, width: `${p.width}px`, maxHeight: `${p.maxHeight}px`, transformOrigin: p.above ? "bottom" : "top" });
    };
    if (inline) return;
    stopPosition = observeDropdownPosition(trigger, position, () => popup);
    trigger.dataset.open = "true";
    trigger.setAttribute("aria-expanded", "true");
    trigger.setAttribute("aria-controls", popupId);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", focusOutside);
    (buttons.find((button2) => button2.tabIndex === 0) ?? upload).focus({ preventScroll: true });
  };
  trigger.addEventListener("click", open);
  trigger.addEventListener("keydown", (event) => {
    if (!isHintKey(event)) event.stopPropagation();
    if (event.key === "Escape") {
      event.preventDefault();
      close2();
    }
    if (event.key === "ArrowDown" && !popup) {
      event.preventDefault();
      open();
    }
  });
  render();
  if (inline) open();
  return {
    update(next) {
      if (next.value !== props.value) resetUpload();
      props = next;
      render();
    },
    destroy() {
      close2();
      fileInput.onchange = null;
      setHint(trigger, void 0);
      trigger.remove();
      fileInput.remove();
    }
  };
}

// src/components/ImageControl.tsx
var import_jsx_runtime16 = require("react/jsx-runtime");
function ImageControl(props) {
  const host = (0, import_react22.useRef)(null);
  const control = (0, import_react22.useRef)();
  const latest = (0, import_react22.useRef)(props);
  latest.current = props;
  (0, import_react22.useLayoutEffect)(() => {
    control.current = mountImageControl(host.current, latest.current);
    return () => control.current?.destroy();
  }, []);
  (0, import_react22.useEffect)(() => {
    control.current?.update(props);
  });
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { ref: host, className: "dialkit-image-host" });
}

// src/components/DialPad.tsx
var import_react23 = require("react");

// src/dial-pad-control.ts
var nextId2 = 0;
function element5(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  return el;
}
function mountDialPad(host, initial) {
  let props = initial;
  let value = normalizePadValue(props.value, props);
  let drag;
  let labelDrag;
  let suppressClick = false;
  const root = element5("div", "dialkit-pad");
  const fields = element5("div", "dialkit-pad-fields");
  const caption = element5("div", "dialkit-pad-caption");
  const label = element5("span", "dialkit-pad-label");
  caption.append(label);
  fields.append(caption);
  const surface = element5("div", "dialkit-pad-surface");
  surface.tabIndex = 0;
  surface.setAttribute("role", "group");
  const plane = element5("div", "dialkit-pad-plane");
  plane.setAttribute("aria-hidden", "true");
  const grid = element5("div", "dialkit-pad-grid");
  grid.setAttribute("aria-hidden", "true");
  for (let index = 1; index < PAD_GRID_DIVISIONS; index++) {
    const vertical = element5("span", "dialkit-pad-grid-line dialkit-pad-grid-vertical");
    const horizontal = element5("span", "dialkit-pad-grid-line dialkit-pad-grid-horizontal");
    vertical.style.left = `${index / PAD_GRID_DIVISIONS * 100}%`;
    horizontal.style.top = `${index / PAD_GRID_DIVISIONS * 100}%`;
    grid.append(vertical, horizontal);
  }
  const center = element5("span", "dialkit-pad-center");
  const point = element5("span", "dialkit-pad-point");
  plane.append(center, point);
  surface.append(grid, plane);
  const instructions = element5("span", "dialkit-pad-instructions", "Arrow keys adjust each axis. Shift adjusts by ten steps. Home resets both axes. Hold Shift while dragging to lock an axis.");
  instructions.id = `dialkit-pad-help-${++nextId2}`;
  surface.setAttribute("aria-describedby", instructions.id);
  const inputs = ["x", "y"].map((axis) => {
    const field2 = element5("label", "dialkit-pad-field");
    const name = element5("span", "dialkit-pad-axis");
    const input = element5("input", "dialkit-pad-value");
    input.type = "text";
    input.inputMode = "decimal";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.setAttribute("role", "spinbutton");
    field2.append(name, input);
    fields.append(field2);
    input.addEventListener("focus", () => input.select());
    name.addEventListener("pointerdown", (event) => {
      suppressClick = false;
      if (!props.dragLabels || event.button !== 0 || labelDrag) return;
      event.preventDefault();
      if (document.activeElement === input) input.blur();
      labelDrag = { axis, name, field: field2, id: event.pointerId, x: event.clientX, start: value[axis], value: value[axis], moved: false, cancelled: false };
      name.setPointerCapture(event.pointerId);
      window.addEventListener("keydown", cancelLabelDrag, true);
    });
    name.addEventListener("pointermove", (event) => {
      if (event.pointerId !== labelDrag?.id || labelDrag.cancelled) return;
      if (!labelDrag.moved && Math.abs(event.clientX - labelDrag.x) < 3) return;
      labelDrag.moved = true;
      field2.dataset.dragging = "true";
      labelDrag.value = padValueFromDrag(labelDrag.value, event.clientX - labelDrag.x, event.shiftKey, props[axis]);
      labelDrag.x = event.clientX;
      commit({ ...value, [axis]: labelDrag.value });
    });
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
      name.addEventListener(type, (event) => {
        if (event.pointerId === labelDrag?.id) endLabelDrag();
      });
    }
    name.addEventListener("click", (event) => {
      if (suppressClick) event.preventDefault();
      suppressClick = false;
    });
    input.addEventListener("blur", () => {
      const number2 = input.value.trim() === "" ? NaN : Number(input.value);
      if (Number.isFinite(number2)) commit({ ...value, [axis]: number2 });
      input.value = String(value[axis]);
    });
    input.addEventListener("keydown", (event) => {
      event.stopPropagation();
      if (event.key === "Enter" || event.key === "Escape") {
        event.preventDefault();
        if (event.key === "Escape") input.value = String(value[axis]);
        input.blur();
        surface.focus({ preventScroll: true });
      } else if (!event.altKey && !event.metaKey && !event.ctrlKey && ["ArrowUp", "ArrowDown"].includes(event.key)) {
        event.preventDefault();
        const range = resolvePadAxis(props[axis]);
        const draft = input.value.trim() === "" ? NaN : Number(input.value);
        const current2 = Number.isFinite(draft) ? draft : value[axis];
        const direction = event.key === "ArrowUp" ? 1 : -1;
        commit({ ...value, [axis]: snapPadAxis(current2 + direction * range.step * (event.shiftKey ? 10 : 1), range) });
        input.value = String(value[axis]);
      }
    });
    return { axis, name, input };
  });
  root.append(fields, surface, instructions);
  host.append(root);
  function render() {
    label.textContent = props.label;
    setHint(root, props.hint);
    if (props.hideLabel) root.dataset.hideLabel = "true";
    else delete root.dataset.hideLabel;
    if (props.dragLabels) root.dataset.dragLabels = "true";
    else delete root.dataset.dragLabels;
    const names = { x: props.labels?.x ?? "X", y: props.labels?.y ?? "Y" };
    const axes = `${names.x} ${value.x}, ${names.y} ${value.y}`;
    const named = padAxisLabel(props.label, names.x) === names.x && padAxisLabel(props.label, names.y) === names.y;
    surface.setAttribute("aria-label", named ? axes : `${props.label}: ${axes}`);
    inputs.forEach(({ axis, name, input }) => {
      const range = resolvePadAxis(props[axis]);
      name.textContent = names[axis];
      input.setAttribute("aria-label", padAxisLabel(props.label, names[axis]));
      input.setAttribute("aria-valuemin", String(range.min));
      input.setAttribute("aria-valuemax", String(range.max));
      input.setAttribute("aria-valuenow", String(value[axis]));
      if (document.activeElement !== input) input.value = String(value[axis]);
      const fraction = padFraction(value[axis], range, props.mapping);
      point.style[axis === "x" ? "left" : "top"] = `${(axis === "x" ? fraction : 1 - fraction) * 100}%`;
    });
  }
  function commit(next) {
    const normalized = normalizePadValue(next, props);
    if (normalized.x === value.x && normalized.y === value.y) return;
    value = normalized;
    render();
    props.onChange({ ...value });
  }
  function endLabelDrag() {
    if (!labelDrag) return;
    const { name, field: field2, id, moved, cancelled } = labelDrag;
    labelDrag = void 0;
    suppressClick = moved || cancelled;
    delete field2.dataset.dragging;
    window.removeEventListener("keydown", cancelLabelDrag, true);
    if (name.hasPointerCapture(id)) name.releasePointerCapture(id);
  }
  function cancelLabelDrag(event) {
    if (event.key !== "Escape" || !labelDrag) return;
    event.preventDefault();
    event.stopPropagation();
    labelDrag.cancelled = true;
    delete labelDrag.field.dataset.dragging;
    window.removeEventListener("keydown", cancelLabelDrag, true);
    commit({ ...value, [labelDrag.axis]: labelDrag.start });
  }
  function endDrag() {
    const id = drag?.id;
    drag = void 0;
    delete surface.dataset.dragging;
    if (id !== void 0 && surface.hasPointerCapture(id)) surface.releasePointerCapture(id);
  }
  function move(event, released = false) {
    if (!drag || event.pointerId !== drag.id) return;
    if (Math.max(Math.abs(event.clientX - drag.start.x), Math.abs(event.clientY - drag.start.y)) >= 3) {
      drag.moved = true;
      surface.dataset.dragging = "true";
    }
    const bounds = plane.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    let x = event.clientX - drag.offset.x;
    let y = event.clientY - drag.offset.y;
    if (released && !drag.moved && !event.shiftKey) {
      const gridBounds = grid.getBoundingClientRect();
      const intersection = padGridIntersection(event.clientX - gridBounds.left, event.clientY - gridBounds.top, gridBounds.width, gridBounds.height);
      if (intersection) {
        x = gridBounds.left + intersection.x;
        y = gridBounds.top + intersection.y;
      }
    }
    const next = padValueFromPoint(
      (x - bounds.left) / bounds.width,
      (y - bounds.top) / bounds.height,
      props
    );
    if (event.shiftKey) {
      if (!drag.lock) {
        const dx = Math.abs(event.clientX - drag.start.x);
        const dy = Math.abs(event.clientY - drag.start.y);
        if (Math.max(dx, dy) < 3) return;
        drag.lock = dx >= dy ? "x" : "y";
        drag.lockValue = { ...value };
      }
      const fixed = drag.lock === "x" ? "y" : "x";
      next[fixed] = drag.lockValue[fixed];
    } else {
      drag.lock = void 0;
      drag.lockValue = void 0;
    }
    commit(next);
  }
  surface.addEventListener("dblclick", () => commit(normalizePadValue(void 0, props)));
  surface.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || drag) return;
    event.preventDefault();
    surface.focus({ preventScroll: true });
    const bounds = point.getBoundingClientRect();
    const onPoint = event.target === point;
    drag = {
      id: event.pointerId,
      start: { x: event.clientX, y: event.clientY },
      value: { ...value },
      offset: onPoint ? { x: event.clientX - bounds.left - bounds.width / 2, y: event.clientY - bounds.top - bounds.height / 2 } : { x: 0, y: 0 },
      moved: false
    };
    surface.setPointerCapture(event.pointerId);
    move(event);
  });
  surface.addEventListener("pointermove", move);
  surface.addEventListener("pointerup", (event) => {
    if (event.pointerId !== drag?.id) return;
    move(event, true);
    endDrag();
  });
  surface.addEventListener("pointercancel", (event) => {
    if (event.pointerId === drag?.id) endDrag();
  });
  surface.addEventListener("lostpointercapture", (event) => {
    if (event.pointerId === drag?.id) endDrag();
  });
  surface.addEventListener("keydown", (event) => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const next = padValueFromKey(value, event.key, event.shiftKey, props);
    if (next || event.key === "Home" || event.key === "Escape" && drag) {
      event.preventDefault();
      event.stopPropagation();
      if (next) commit(next);
      else if (event.key === "Home") {
        endDrag();
        commit(normalizePadValue(void 0, props));
      } else if (drag) {
        const start = drag.value;
        endDrag();
        commit(start);
      }
    }
  });
  render();
  return {
    update(next) {
      props = next;
      const incoming = normalizePadValue(next.value, props);
      if (labelDrag && !props.dragLabels) endLabelDrag();
      if (labelDrag && incoming[labelDrag.axis] !== value[labelDrag.axis]) {
        labelDrag.start = labelDrag.value = incoming[labelDrag.axis];
      }
      value = incoming;
      render();
    },
    destroy() {
      endDrag();
      endLabelDrag();
      setHint(root, void 0);
      root.remove();
    }
  };
}

// src/components/DialPad.tsx
var import_jsx_runtime17 = require("react/jsx-runtime");
function DialPad(props) {
  const host = (0, import_react23.useRef)(null);
  const control = (0, import_react23.useRef)();
  const latest = (0, import_react23.useRef)(props);
  latest.current = props;
  (0, import_react23.useLayoutEffect)(() => {
    control.current = mountDialPad(host.current, latest.current);
    return () => control.current?.destroy();
  }, []);
  (0, import_react23.useEffect)(() => {
    control.current?.update(props);
  });
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { ref: host, className: "dialkit-pad-host" });
}

// src/components/PadGroup.tsx
var import_jsx_runtime18 = require("react/jsx-runtime");
function PadGroup({ panelId, control, values }) {
  const stored = usePanelValues(values ? void 0 : panelId);
  const [x, y] = (control.children ?? []).filter((child) => child.type === "slider");
  if (!x || !y) return null;
  const options = control.padGroup ?? {};
  const axis = (child) => {
    const min = child.min ?? 0;
    const max = child.max ?? 1;
    const reset = DialStore.getResetValue(panelId, child.path);
    return [typeof reset === "number" ? reset : min, min, max, child.step];
  };
  const current2 = (child) => {
    const value = (values ?? stored)[child.path];
    return typeof value === "number" ? value : child.min ?? 0;
  };
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
    DialPad,
    {
      label: control.label,
      hint: control.hint,
      value: { x: current2(x), y: current2(y) },
      x: axis(x),
      y: axis(y),
      labels: options.labels,
      mapping: options.mapping,
      hideLabel: options.hideLabel,
      dragLabels: options.dragLabels,
      onChange: (next) => DialStore.updateValues(panelId, { [x.path]: next.x, [y.path]: next.y }, { source: "user" })
    }
  );
}

// src/components/Trackball.tsx
var import_react24 = require("react");

// src/fields-control.ts
function scaleFields(ranges, values, index, next) {
  const base = values.map((value, i) => Math.max(ranges[i].min, Math.min(ranges[i].max, value)));
  const from = base[index];
  const ratio = from !== 0;
  let low = -Infinity;
  let high = Infinity;
  ranges.forEach(({ min, max }, i) => {
    const value = base[i];
    if (!ratio) {
      low = Math.max(low, min - value);
      high = Math.min(high, max - value);
    } else if (value !== 0) {
      low = Math.max(low, Math.min(min / value, max / value));
      high = Math.min(high, Math.max(min / value, max / value));
    }
  });
  const amount = Math.max(low, Math.min(high, ratio ? next / from : next - from));
  return base.map((value, i) => {
    const { min, max, step } = ranges[i];
    return roundValue(ratio ? value * amount : value + amount, step, min, max);
  });
}
function createFieldLock() {
  let anchor;
  return {
    /** Every field's value after moving field `index` to `next`. */
    change(ranges, current2, index, next) {
      if (!anchor || anchor.index !== index || anchor.written.some((value, i) => value !== current2[i])) {
        anchor = { index, base: current2, written: current2 };
      }
      anchor.written = scaleFields(ranges, anchor.base, index, next);
      return anchor.written;
    },
    /**
     * Ends a scrub or a committed edit. A field that started at 0 moved the
     * others by an amount, not a ratio, so its next edit starts again from
     * the values it reached.
     */
    settle() {
      if (anchor && anchor.base[anchor.index] === 0) anchor = void 0;
    },
    reset() {
      anchor = void 0;
    }
  };
}
function fieldText(value, { min, max, step }, decimals, trim = false) {
  const own = decimalsForStep(step, min, max);
  const capped = decimals !== void 0 && decimals < own;
  let text = value.toFixed(capped ? Math.max(0, Math.floor(decimals)) : own);
  if (trim && text.includes(".")) text = text.replace(/0+$/, "").replace(/\.$/, "");
  if (!capped && !trim) return text;
  return Number(text) === 0 ? text.replace("-", "") : text;
}
function resetFields(controls, values, defaults) {
  const updates = {};
  for (const { path } of controls) {
    if (path in defaults && values[path] !== defaults[path]) updates[path] = defaults[path];
  }
  return updates;
}
function element6(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  if (tag === "button") el.type = "button";
  return el;
}
function strokeIcon(paths) {
  const svg2 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg2.setAttribute("viewBox", "0 0 24 24");
  svg2.setAttribute("fill", "none");
  svg2.setAttribute("stroke", "currentColor");
  svg2.setAttribute("stroke-width", "2");
  svg2.setAttribute("stroke-linecap", "round");
  svg2.setAttribute("stroke-linejoin", "round");
  svg2.setAttribute("aria-hidden", "true");
  for (const d of paths) {
    const path = document.createElementNS(svg2.namespaceURI, "path");
    path.setAttribute("d", d);
    svg2.append(path);
  }
  return svg2;
}
function rangeOf(control) {
  return { min: control.min ?? 0, max: control.max ?? 1, step: control.step ?? 0.01 };
}
function mountFields(host, initial, captioned = true) {
  let props = initial;
  let values = props.values;
  let signature = "";
  const fieldLock = createFieldLock();
  let scrub;
  let fields = [];
  const root = element6("div", "dialkit-fields");
  root.setAttribute("role", "group");
  const caption = element6("div", "dialkit-fields-caption");
  const label = element6("span", "dialkit-fields-label");
  const reset = element6("button", "dialkit-fields-reset");
  reset.append(strokeIcon(ICON_RESET));
  const lock = element6("button", "dialkit-fields-lock");
  lock.append(strokeIcon(ICON_LINK));
  const row = element6("div", "dialkit-fields-row");
  caption.append(label, reset);
  if (captioned) root.append(caption);
  root.append(row);
  host.append(root);
  const axes = () => props.controls.filter((control) => control.type === "slider");
  const lockControl = () => props.controls.find((control) => control.type === "toggle");
  const locked = () => {
    const control = lockControl();
    return control ? values[control.path] === true : false;
  };
  const read = (control) => {
    const value = values[control.path];
    return typeof value === "number" ? value : rangeOf(control).min;
  };
  const format = (control) => fieldText(read(control), rangeOf(control), void 0, props.trim);
  const display = (control) => fieldText(read(control), rangeOf(control), props.decimals, props.trim);
  function emit(updates) {
    if (Object.keys(updates).length === 0) return;
    values = { ...values, ...updates };
    render();
    props.onChange(updates);
  }
  function change(index, next) {
    const controls = axes();
    const ranges = controls.map(rangeOf);
    const current2 = controls.map(read);
    let result;
    if (locked()) {
      result = fieldLock.change(ranges, current2, index, next);
    } else {
      const { min, max, step } = ranges[index];
      result = current2.map((value, i) => i === index ? roundValue(next, step, min, max) : value);
    }
    const updates = {};
    controls.forEach((control, i) => {
      if (result[i] !== current2[i]) updates[control.path] = result[i];
    });
    emit(updates);
    return result[index];
  }
  function commit(index, next) {
    change(index, next);
    fieldLock.settle();
  }
  function endScrub() {
    const id = scrub?.id;
    if (scrub?.moved) fieldLock.settle();
    scrub = void 0;
    fields.forEach(({ field: field2, axis }) => {
      delete field2.dataset.scrubbing;
      if (id !== void 0 && axis.hasPointerCapture(id)) axis.releasePointerCapture(id);
    });
  }
  function createField(index) {
    const field2 = element6("div", "dialkit-fields-field");
    const axis = element6("span", "dialkit-fields-axis");
    axis.setAttribute("aria-hidden", "true");
    const value = element6("button", "dialkit-fields-value");
    field2.append(axis, value);
    const state4 = { field: field2, axis, value };
    const control = () => axes()[index];
    let scrubbed = false;
    const finish = (apply) => {
      const input = state4.input;
      if (!input) return;
      state4.input = void 0;
      const text = input.value.trim();
      const number2 = text === "" ? NaN : Number(text);
      if (apply && text !== format(control()) && Number.isFinite(number2)) commit(index, number2);
      input.replaceWith(value);
      render();
    };
    value.addEventListener("click", () => {
      if (state4.input) return;
      const input = element6("input", "dialkit-fields-input");
      input.type = "text";
      input.inputMode = "decimal";
      input.autocomplete = "off";
      input.spellcheck = false;
      input.setAttribute("aria-label", `${props.label} ${control().label}`);
      input.value = input.defaultValue = format(control());
      input.addEventListener("blur", () => finish(true));
      input.addEventListener("keydown", (event) => {
        event.stopPropagation();
        if (event.key === "Enter" || event.key === "Escape") {
          event.preventDefault();
          finish(event.key === "Enter");
          return;
        }
        if (event.altKey || event.metaKey || event.ctrlKey || !["ArrowUp", "ArrowDown", "PageUp", "PageDown"].includes(event.key)) return;
        event.preventDefault();
        const { min, max, step } = rangeOf(control());
        const draft = input.value.trim() === "" ? NaN : Number(input.value);
        const next = sliderKeyValue(event.key, Number.isFinite(draft) ? draft : read(control()), min, max, props.nudge ?? step, event.shiftKey);
        if (next !== void 0) commit(index, next);
        input.value = input.defaultValue = format(control());
        input.select();
      });
      state4.input = input;
      value.replaceWith(input);
      input.focus();
      input.select();
    });
    axis.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || scrub) return;
      event.preventDefault();
      const active = document.activeElement;
      if (active instanceof HTMLElement && root.contains(active)) active.blur();
      const current2 = read(control());
      scrub = { id: event.pointerId, index, x: event.clientX, value: current2, applied: current2, moved: false };
      scrubbed = false;
      axis.setPointerCapture(event.pointerId);
    });
    axis.addEventListener("pointermove", (event) => {
      if (!scrub || event.pointerId !== scrub.id) return;
      const dx = event.clientX - scrub.x;
      if (!scrub.moved && Math.abs(dx) < 3) return;
      scrub.moved = true;
      scrubbed = true;
      field2.dataset.scrubbing = "true";
      scrub.x = event.clientX;
      const { min, max, step } = rangeOf(control());
      const target = Math.max(min, Math.min(max, scrub.value + dx * (props.nudge ?? step) * (event.shiftKey ? 10 : 1)));
      scrub.applied = change(index, target);
      scrub.value = Math.abs(scrub.applied - target) > step / 2 ? scrub.applied : target;
    });
    axis.addEventListener("pointerup", (event) => {
      if (event.pointerId === scrub?.id) endScrub();
    });
    axis.addEventListener("pointercancel", (event) => {
      if (event.pointerId === scrub?.id) endScrub();
    });
    axis.addEventListener("lostpointercapture", (event) => {
      if (event.pointerId === scrub?.id) endScrub();
    });
    axis.addEventListener("click", (event) => {
      if (scrubbed) event.preventDefault();
      scrubbed = false;
    });
    row.append(field2);
    return state4;
  }
  reset.addEventListener("click", () => {
    fieldLock.reset();
    emit(resetFields(props.controls, values, props.defaults));
  });
  lock.addEventListener("click", () => {
    const control = lockControl();
    if (!control) return;
    fieldLock.reset();
    emit({ [control.path]: !locked() });
  });
  function build() {
    const next = axes().map((control) => control.path).join("\n");
    if (next === signature) return;
    signature = next;
    endScrub();
    fieldLock.reset();
    fields.forEach(({ field: field2, lock: own }) => {
      own?.destroy();
      setHint(field2, void 0);
      field2.remove();
    });
    fields = axes().map((_, index) => createField(index));
  }
  function renderLock(index, { path, label: name }) {
    const state4 = fields[index];
    const { locks } = props;
    state4.field.classList.toggle("dialkit-lock-row", locks !== void 0);
    if (!locks) {
      state4.lock?.destroy();
      state4.lock = void 0;
      return;
    }
    const next = { label: name, locked: locks.paths.includes(path), onToggle: (on) => locks.onToggle(path, on) };
    if (state4.lock) state4.lock.update(next);
    else state4.lock = mountLock(state4.field, next);
  }
  function render() {
    root.setAttribute("aria-label", props.label);
    setHint(root, props.hint);
    label.textContent = props.label;
    reset.setAttribute("aria-label", `Reset ${props.label}`);
    if (Object.keys(resetFields(props.controls, values, props.defaults)).length > 0) {
      reset.dataset.changed = "true";
    } else {
      if (document.activeElement === reset) fields[0]?.value.focus();
      delete reset.dataset.changed;
    }
    const lockMeta = lockControl();
    if (lockMeta) {
      if (lock.parentNode !== caption) caption.append(lock);
      lock.setAttribute("aria-label", `${lockMeta.label} ${props.label}`);
      lock.setAttribute("aria-pressed", String(locked()));
    } else {
      lock.remove();
    }
    axes().forEach((control, index) => {
      const { field: field2, axis, value, input } = fields[index];
      const text = format(control);
      const shown = display(control) + (props.units && control.unit ? control.unit : "");
      axis.textContent = control.label;
      setHint(field2, control.hint);
      value.textContent = shown;
      value.setAttribute("aria-label", `${props.label} ${control.label}: ${shown}`);
      if (input && input.value === input.defaultValue && input.value !== text) {
        input.value = input.defaultValue = text;
        if (document.activeElement === input) input.select();
      }
      renderLock(index, control);
    });
  }
  build();
  render();
  return {
    /** Shakes the locks of the numbers at `paths`, after an edit they stopped. */
    shake(paths) {
      axes().forEach(({ path }, index) => {
        const own = fields[index].lock;
        if (own && paths.includes(path)) own.shake();
      });
    },
    update(next) {
      props = next;
      values = next.values;
      build();
      const scrubbed = scrub && axes()[scrub.index];
      if (scrub && scrubbed && read(scrubbed) !== scrub.applied) {
        scrub.value = scrub.applied = read(scrubbed);
      }
      render();
    },
    destroy() {
      endScrub();
      fields.forEach(({ field: field2, lock: own }) => {
        own?.destroy();
        setHint(field2, void 0);
      });
      setHint(root, void 0);
      root.remove();
    }
  };
}

// src/trackball.ts
var TO_RAD = Math.PI / 180;
var TO_DEG = 180 / Math.PI;
function rollPoint({ x, y, z }, roll) {
  return {
    x: x * Math.cos(roll) - y * Math.sin(roll),
    y: x * Math.sin(roll) + y * Math.cos(roll),
    z
  };
}
function turnPoint(point, turn, tilt) {
  const x = point.x * Math.cos(turn) + point.z * Math.sin(turn);
  const depth = point.z * Math.cos(turn) - point.x * Math.sin(turn);
  return {
    x,
    y: point.y * Math.cos(tilt) - depth * Math.sin(tilt),
    z: point.y * Math.sin(tilt) + depth * Math.cos(tilt)
  };
}
function projectToBall(point, pose, turns = "view") {
  const turn = pose.turn * TO_RAD;
  const tilt = pose.tilt * TO_RAD;
  const roll = pose.roll * TO_RAD;
  if (turns === "object") return turnPoint(rollPoint(point, roll), turn, tilt);
  return rollPoint(turnPoint(point, -turn, tilt), roll);
}
function ballDrag(dx, dy, pose, turns = "view") {
  if (turns === "object") {
    const upright = Math.abs(wrapDegrees(pose.tilt)) <= 90 ? 1 : -1;
    return { turn: dx * upright * TO_DEG, tilt: dy * TO_DEG };
  }
  const angle = pose.roll * TO_RAD;
  const along = dx * Math.cos(angle) - dy * Math.sin(angle);
  const across = dx * Math.sin(angle) + dy * Math.cos(angle);
  return { turn: -along * TO_DEG, tilt: across * TO_DEG };
}
function ringDrag(from, to) {
  return wrapDegrees((Math.atan2(from.y, from.x) - Math.atan2(to.y, to.x)) * TO_DEG);
}
function rollDirection(pose, turns = "view") {
  return turns === "object" && projectToBall({ x: 0, y: 0, z: 1 }, pose, turns).z < -1e-9 ? -1 : 1;
}
function ringArc(roll, radius) {
  if (roll === 0) return "";
  const angle = roll * TO_RAD;
  const end = `${(-Math.sin(angle) * radius).toFixed(2)} ${(-Math.cos(angle) * radius).toFixed(2)}`;
  return `M0 ${-radius}A${radius} ${radius} 0 ${Math.abs(roll) > 180 ? 1 : 0} ${roll < 0 ? 1 : 0} ${end}`;
}
function wrapDegrees(value) {
  const wrapped = value - 360 * Math.ceil((value - 180) / 360);
  return wrapped + 0;
}
function fitAngle(value, { min, max }) {
  if (max - min < 360) return Math.max(min, Math.min(max, value));
  if (value > max) return value - 360 * Math.ceil((value - max) / 360);
  if (value < min) return value + 360 * Math.ceil((min - value) / 360);
  return value;
}
function snapAngle(value, range) {
  return roundValue(fitAngle(value, range), range.step, range.min, range.max) + 0;
}
var CIRCLE_STEPS = 72;
var BALL_CIRCLES = [
  (angle) => ({ x: Math.sin(angle), y: 0, z: Math.cos(angle) }),
  (angle) => ({ x: 0, y: Math.sin(angle), z: Math.cos(angle) })
];
function circlePaths(circle, pose, radius, turns = "view") {
  const paths = { front: "", back: "" };
  let last;
  let side;
  const at = (point) => `${(point.x * radius).toFixed(2)} ${(-point.y * radius).toFixed(2)}`;
  for (let index = 0; index <= CIRCLE_STEPS; index++) {
    const point = projectToBall(circle(index / CIRCLE_STEPS * 2 * Math.PI), pose, turns);
    const next = point.z >= 0 ? "front" : "back";
    if (next !== side) paths[next] += `M${at(last ?? point)}`;
    paths[next] += `L${at(point)}`;
    side = next;
    last = point;
  }
  return paths;
}

// src/trackball-control.ts
var AXES = ["turn", "tilt", "roll"];
var PART_AXES = { ball: ["turn", "tilt"], ring: ["roll"] };
var BALL_RADIUS = 26;
var RING_RADIUS = 38;
var KEY_STEP = 1;
var RING_SNAP = 15;
var DRAG_START = 3;
var SVG = "http://www.w3.org/2000/svg";
var nextId3 = 0;
function svgElement(tag, className, attributes = {}) {
  const el = document.createElementNS(SVG, tag);
  el.setAttribute("class", className);
  for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, String(value));
  return el;
}
function mountTrackball(host, initial) {
  let props = initial;
  let values = props.values;
  let shownRoll = 0;
  let drag;
  let dragged = false;
  const fieldProps = () => ({ ...props, values, units: true, nudge: KEY_STEP, onChange: emit });
  const root = document.createElement("div");
  root.className = "dialkit-trackball";
  const surface = document.createElement("div");
  surface.className = "dialkit-trackball-surface";
  const help = document.createElement("span");
  help.className = "dialkit-pad-instructions";
  help.id = `dialkit-trackball-help-${++nextId3}`;
  help.textContent = "Arrow keys turn and tilt by one degree. Shift moves by ten. Home resets the angles. Hold Shift while dragging to lock a direction.";
  const svg2 = svgElement("svg", "dialkit-trackball-view", { viewBox: "-50 -50 100 100" });
  const ring = svgElement("g", "dialkit-trackball-ring", { tabindex: 0, role: "slider" });
  const arc = svgElement("path", "dialkit-trackball-line");
  const knob = svgElement("circle", "dialkit-trackball-knob", { r: 4 });
  ring.append(
    svgElement("circle", "dialkit-trackball-ring-line", { r: RING_RADIUS }),
    svgElement("path", "dialkit-trackball-tick", { d: `M0 ${-RING_RADIUS - 3}V${-RING_RADIUS + 3}` }),
    arc,
    knob,
    svgElement("circle", "dialkit-trackball-ring-hit", { r: RING_RADIUS })
  );
  const ball = svgElement("g", "dialkit-trackball-ball", { tabindex: 0, role: "group", "aria-describedby": help.id });
  const circles = BALL_CIRCLES.map((circle) => ({
    circle,
    back: svgElement("path", "dialkit-trackball-line dialkit-trackball-back"),
    front: svgElement("path", "dialkit-trackball-line")
  }));
  const point = svgElement("circle", "dialkit-trackball-point", { r: 4 });
  ball.append(
    svgElement("circle", "dialkit-trackball-fill", { r: BALL_RADIUS }),
    ...circles.map(({ back }) => back),
    ...circles.map(({ front }) => front),
    point
  );
  svg2.append(ring, ball);
  const parts = { ball, ring };
  surface.append(svg2, help);
  const fields = mountFields(root, fieldProps(), false);
  root.append(surface);
  host.append(root);
  const control = (axis) => props.controls.filter((child) => child.type === "slider")[AXES.indexOf(axis)];
  const isLocked = (axis) => {
    const meta = control(axis);
    return meta !== void 0 && props.locks?.paths.includes(meta.path) === true;
  };
  const unblock = {};
  const rangeOf2 = ({ min = -180, max = 180, step = 1 }) => ({ min, max, step });
  function read(source) {
    const pose = { turn: 0, tilt: 0, roll: 0 };
    for (const axis of AXES) {
      const meta = control(axis);
      const value = meta && source[meta.path];
      if (typeof value === "number") pose[axis] = value;
    }
    return pose;
  }
  function emit(updates) {
    values = { ...values, ...updates };
    render();
    props.onChange(updates);
  }
  function commit(pose, rolling = false) {
    const current2 = read(values);
    const reached = { ...current2 };
    const updates = {};
    for (const axis of AXES) {
      const meta = control(axis);
      if (!meta || isLocked(axis) || pose[axis] === current2[axis]) continue;
      reached[axis] = snapAngle(pose[axis], rangeOf2(meta));
      if (reached[axis] !== current2[axis]) updates[meta.path] = reached[axis];
    }
    if (Object.keys(updates).length > 0) {
      if (drag) drag.applied = reached;
      if (rolling) shownRoll = (shownRoll + wrapDegrees(reached.roll - current2.roll)) % 360;
      emit(updates);
      fields.update(fieldProps());
    }
  }
  function resetPart(part) {
    const { turn, tilt, roll } = read(props.defaults);
    commit({ ...read(values), ...part === "ball" ? { turn, tilt } : { roll } });
  }
  function render() {
    const pose = read(values);
    for (const { circle, front: front2, back } of circles) {
      const paths = circlePaths(circle, pose, BALL_RADIUS, props.turns);
      front2.setAttribute("d", paths.front);
      back.setAttribute("d", paths.back);
    }
    const front = projectToBall({ x: 0, y: 0, z: 1 }, pose, props.turns);
    point.setAttribute("cx", (front.x * BALL_RADIUS).toFixed(2));
    point.setAttribute("cy", (-front.y * BALL_RADIUS).toFixed(2));
    point.toggleAttribute("data-behind", front.z < 0);
    if (Math.abs(wrapDegrees(shownRoll - pose.roll)) > 1e-6) shownRoll = pose.roll;
    const direction = rollDirection(pose, props.turns);
    arc.setAttribute("d", ringArc(direction * shownRoll, RING_RADIUS));
    knob.setAttribute("transform", `rotate(${-direction * pose.roll}) translate(0 ${-RING_RADIUS})`);
    const text = (axis) => {
      const meta = control(axis);
      return meta ? `${meta.label} ${pose[axis]}` : "";
    };
    ball.setAttribute("aria-label", `${props.label}: ${text("turn")}, ${text("tilt")}`);
    const roll = control("roll");
    ring.style.display = roll ? "" : "none";
    if (roll) {
      const { min, max } = rangeOf2(roll);
      ring.setAttribute("aria-label", `${props.label} ${roll.label}`);
      ring.setAttribute("aria-valuemin", String(min));
      ring.setAttribute("aria-valuemax", String(max));
      ring.setAttribute("aria-valuenow", String(pose.roll));
    }
    setHint(surface, props.hint);
    for (const part of ["ball", "ring"]) {
      if (PART_AXES[part].every(isLocked)) {
        unblock[part] ?? (unblock[part] = blockLocked(parts[part], () => fields.shake(PART_AXES[part].map((axis) => control(axis).path))));
      } else {
        unblock[part]?.();
        unblock[part] = void 0;
      }
    }
  }
  function endDrag() {
    if (!drag) return;
    const { id, part } = drag;
    dragged = drag.moved;
    drag = void 0;
    delete surface.dataset.dragging;
    window.removeEventListener("keydown", cancelDrag, true);
    if (parts[part].hasPointerCapture(id)) parts[part].releasePointerCapture(id);
  }
  function cancelDrag(event) {
    if (event.key !== "Escape" || !drag || drag.cancelled) return;
    event.preventDefault();
    event.stopPropagation();
    drag.cancelled = true;
    delete surface.dataset.dragging;
    commit(drag.start);
  }
  function startDrag(event, part) {
    if (event.button !== 0 || drag) return;
    const active = document.activeElement;
    if (active instanceof HTMLElement && root.contains(active)) active.blur();
    event.preventDefault();
    parts[part].focus({ preventScroll: true });
    const at = { x: event.clientX, y: event.clientY };
    const pose = read(values);
    drag = { id: event.pointerId, part, last: at, from: at, start: pose, pose: { ...pose }, applied: pose, moved: false, cancelled: false };
    parts[part].setPointerCapture(event.pointerId);
    window.addEventListener("keydown", cancelDrag, true);
  }
  function moveDrag(event) {
    if (!drag || drag.cancelled || event.pointerId !== drag.id) return;
    const at = { x: event.clientX, y: event.clientY };
    const fromX = Math.abs(at.x - drag.from.x);
    const fromY = Math.abs(at.y - drag.from.y);
    if (!drag.moved && Math.max(fromX, fromY) < DRAG_START) return;
    drag.moved = true;
    surface.dataset.dragging = drag.part;
    const box = svg2.getBoundingClientRect();
    if (!box.width) return;
    if (drag.part === "ball") {
      let dx = at.x - drag.last.x;
      let dy = at.y - drag.last.y;
      if (event.shiftKey) {
        drag.lock ?? (drag.lock = fromX >= fromY ? "x" : "y");
        if (drag.lock === "x") dy = 0;
        else dx = 0;
      } else {
        drag.lock = void 0;
      }
      const radius = box.width * BALL_RADIUS / 100;
      const { turn, tilt } = ballDrag(dx / radius, dy / radius, drag.pose, props.turns);
      if (!isLocked("turn")) drag.pose.turn += turn;
      if (!isLocked("tilt")) drag.pose.tilt += tilt;
    } else {
      const middle = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
      const fromMiddle = ({ x, y }) => ({ x: x - middle.x, y: y - middle.y });
      drag.pose.roll += rollDirection(drag.pose, props.turns) * ringDrag(fromMiddle(drag.last), fromMiddle(at));
    }
    drag.last = at;
    for (const axis of AXES) {
      const meta = control(axis);
      if (meta) drag.pose[axis] = fitAngle(drag.pose[axis], rangeOf2(meta));
    }
    const snapped = drag.part === "ring" && event.shiftKey;
    commit(snapped ? { ...drag.pose, roll: Math.round(drag.pose.roll / RING_SNAP) * RING_SNAP } : drag.pose, true);
  }
  function pressKey(event, part) {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const pose = read(values);
    const step = KEY_STEP * (event.shiftKey ? 10 : 1);
    if (event.key === "Home") {
      resetPart(part);
    } else if (part === "ball") {
      const right = Math.sign(ballDrag(1, 0, { ...pose, roll: 0 }, props.turns).turn) * step;
      if (event.key === "ArrowRight") pose.turn += right;
      else if (event.key === "ArrowLeft") pose.turn -= right;
      else if (event.key === "ArrowDown") pose.tilt += step;
      else if (event.key === "ArrowUp") pose.tilt -= step;
      else return;
      commit(pose, true);
    } else {
      if (event.key === "ArrowRight" || event.key === "ArrowUp") pose.roll += step;
      else if (event.key === "ArrowLeft" || event.key === "ArrowDown") pose.roll -= step;
      else return;
      commit(pose, true);
    }
    event.preventDefault();
    event.stopPropagation();
  }
  for (const part of ["ball", "ring"]) {
    const el = parts[part];
    el.addEventListener("pointerdown", (event) => startDrag(event, part));
    el.addEventListener("keydown", (event) => pressKey(event, part));
    el.addEventListener("dblclick", () => {
      if (!dragged) resetPart(part);
    });
  }
  svg2.addEventListener("pointermove", moveDrag);
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    svg2.addEventListener(type, (event) => {
      if (event.pointerId === drag?.id) endDrag();
    });
  }
  render();
  return {
    update(next) {
      props = next;
      values = next.values;
      if (drag) {
        const pose = read(values);
        const { applied } = drag;
        if (AXES.some((axis) => pose[axis] !== applied[axis])) {
          drag.pose = { ...pose };
          drag.applied = pose;
        }
      }
      fields.update(fieldProps());
      render();
    },
    destroy() {
      endDrag();
      unblock.ball?.();
      unblock.ring?.();
      fields.destroy();
      setHint(surface, void 0);
      root.remove();
    }
  };
}

// src/components/Trackball.tsx
var import_jsx_runtime19 = require("react/jsx-runtime");
function Trackball(props) {
  const host = (0, import_react24.useRef)(null);
  const control = (0, import_react24.useRef)();
  const latest = (0, import_react24.useRef)(props);
  latest.current = props;
  (0, import_react24.useLayoutEffect)(() => {
    control.current = mountTrackball(host.current, latest.current);
    return () => control.current?.destroy();
  }, []);
  (0, import_react24.useEffect)(() => {
    control.current?.update(props);
  });
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { ref: host, className: "dialkit-trackball-host" });
}

// src/components/AnchorControl.tsx
var import_react25 = require("react");

// src/anchor-control.ts
function element7(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  return el;
}
var sameCell = (a, b) => a.x === b?.x && a.y === b.y;
var nearest = (options, ratio) => options[Math.min(options.length - 1, Math.max(0, Math.floor(ratio * options.length)))];
var MIDDLE = { x: "center", y: "center" };
function anchorKeyPick(value, key) {
  if (value) return anchorValueFromKey(value, key);
  const next = anchorValueFromKey(MIDDLE, key);
  return next && key.startsWith("Arrow") ? { ...MIDDLE } : next;
}
function mountAnchorControl(host, initial) {
  let props = initial;
  let value = normalizeAnchorValue(props.value);
  let drag;
  const row = element7("div", "dialkit-anchor");
  const name = element7("span", "dialkit-anchor-label");
  const grid = element7("div", "dialkit-anchor-grid");
  grid.setAttribute("role", "radiogroup");
  row.append(name, grid);
  const cells = ANCHOR_ROWS.flatMap((y) => ANCHOR_COLUMNS.map((x) => {
    const cell = element7("button", "dialkit-anchor-cell");
    const option = { x, y };
    cell.type = "button";
    cell.setAttribute("role", "radio");
    cell.setAttribute("aria-label", anchorLabel(option));
    cell.append(element7("span", "dialkit-anchor-dot"));
    cell.addEventListener("click", (event) => {
      if (event.detail === 0) commit(option);
    });
    grid.append(cell);
    return { cell, option };
  }));
  host.append(row);
  function render() {
    setHint(row, props.hint);
    name.textContent = props.label;
    grid.setAttribute("aria-label", props.label);
    const stop2 = value ?? MIDDLE;
    for (const { cell, option } of cells) {
      cell.setAttribute("aria-checked", String(sameCell(option, value)));
      cell.tabIndex = sameCell(option, stop2) ? 0 : -1;
    }
  }
  function commit(next) {
    if (sameCell(next, value)) return;
    value = next;
    render();
    props.onChange({ ...value });
  }
  const focusPick = () => cells.find(({ option }) => sameCell(option, value))?.cell.focus({ preventScroll: true });
  function pickAt(event) {
    const rect = grid.getBoundingClientRect();
    commit({
      x: nearest(ANCHOR_COLUMNS, (event.clientX - rect.left) / rect.width),
      y: nearest(ANCHOR_ROWS, (event.clientY - rect.top) / rect.height)
    });
  }
  function cancelDrag(event) {
    if (event.key !== "Escape" || !drag) return;
    event.preventDefault();
    event.stopPropagation();
    const { from } = drag;
    endDrag();
    if (from) commit(from);
  }
  function endDrag() {
    if (!drag) return;
    const { pointerId } = drag;
    drag = void 0;
    window.removeEventListener("keydown", cancelDrag, true);
    if (grid.hasPointerCapture(pointerId)) grid.releasePointerCapture(pointerId);
  }
  grid.addEventListener("pointerdown", (event) => {
    if (drag || !event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    drag = { pointerId: event.pointerId, from: value };
    grid.setPointerCapture(event.pointerId);
    window.addEventListener("keydown", cancelDrag, true);
    pickAt(event);
    focusPick();
  });
  grid.addEventListener("pointermove", (event) => {
    if (event.pointerId === drag?.pointerId) pickAt(event);
  });
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    grid.addEventListener(type, (event) => {
      if (event.pointerId !== drag?.pointerId) return;
      endDrag();
      focusPick();
    });
  }
  grid.addEventListener("keydown", (event) => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const next = anchorKeyPick(value, event.key);
    if (!next) return;
    event.preventDefault();
    event.stopPropagation();
    commit(next);
    focusPick();
  });
  render();
  return {
    update(next) {
      props = next;
      value = normalizeAnchorValue(next.value);
      render();
    },
    destroy() {
      endDrag();
      setHint(row, void 0);
      row.remove();
    }
  };
}

// src/components/AnchorControl.tsx
var import_jsx_runtime20 = require("react/jsx-runtime");
function AnchorControl(props) {
  const host = (0, import_react25.useRef)(null);
  const control = (0, import_react25.useRef)();
  const latest = (0, import_react25.useRef)(props);
  latest.current = props;
  (0, import_react25.useEffect)(() => {
    control.current = mountAnchorControl(host.current, latest.current);
    return () => control.current?.destroy();
  }, []);
  (0, import_react25.useEffect)(() => {
    control.current?.update(props);
  });
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { ref: host, className: "dialkit-anchor-host" });
}

// src/components/Fields.tsx
var import_react26 = require("react");
var import_jsx_runtime21 = require("react/jsx-runtime");
function Fields(props) {
  const host = (0, import_react26.useRef)(null);
  const control = (0, import_react26.useRef)();
  const latest = (0, import_react26.useRef)(props);
  latest.current = props;
  (0, import_react26.useEffect)(() => {
    control.current = mountFields(host.current, latest.current);
    return () => control.current?.destroy();
  }, []);
  (0, import_react26.useEffect)(() => {
    control.current?.update(props);
  });
  return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { ref: host, className: "dialkit-fields-host" });
}

// src/components/BackgroundControl.tsx
var import_react27 = require("react");

// src/animation.ts
function animateSpring(node, frame, visualDuration = 0.35, bounce = 0.1) {
  if (typeof node.animate !== "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    return;
  const params = springParams({ type: "spring", visualDuration, bounce });
  const duration = springSettleDuration(params);
  const count = Math.max(2, Math.ceil(duration * 60));
  const frames = Array.from({ length: count + 1 }, (_, index) => frame(index === count ? 1 : springProgress(index / count * duration, params)));
  return node.animate(frames, { duration: duration * 1e3, easing: "linear" });
}

// src/gradient-gizmo.ts
var toPx = (p, box) => ({ x: p.x * box.width, y: p.y * box.height });
var round4 = (n) => Math.round(n * 1e4) / 1e4 || 0;
var toFraction = (p, box) => ({
  x: round4(p.x / Math.max(box.width, 1e-6)),
  y: round4(p.y / Math.max(box.height, 1e-6))
});
function gizmoPoints(handles, box) {
  const f = gradientFrame(handles, box.width, box.height);
  return {
    start: { x: f.cx, y: f.cy },
    end: { x: f.cx + f.ax * f.r1, y: f.cy + f.ay * f.r1 },
    width: { x: f.cx + f.nx * f.r2, y: f.cy + f.ny * f.r2 }
  };
}
function sideOf(handles, box) {
  const f = gradientFrame(handles, box.width, box.height);
  return f.nx === -f.ay && f.ny === f.ax ? 1 : -1;
}
function fromFrame(start, end, r2, side, box) {
  let ax = end.x - start.x;
  let ay = end.y - start.y;
  const length = Math.hypot(ax, ay);
  if (length < 1e-6) {
    ax = 0;
    ay = 1;
  } else {
    ax /= length;
    ay /= length;
  }
  const width = { x: start.x - ay * side * r2, y: start.y + ax * side * r2 };
  return { start: toFraction(start, box), end: toFraction(end, box), width: toFraction(width, box) };
}
function rotateGradientHandles(handles, radians, box) {
  const p = gizmoPoints(handles, box);
  const f = gradientFrame(handles, box.width, box.height);
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  const turn = (v) => {
    const dx = v.x - p.start.x;
    const dy = v.y - p.start.y;
    return { x: p.start.x + dx * cos - dy * sin, y: p.start.y + dx * sin + dy * cos };
  };
  return fromFrame(p.start, turn(p.end), f.r2, sideOf(handles, box), box);
}
function rotateGradientQuarter(shape, handles, box) {
  if (shape !== "linear") return rotateGradientHandles(handles, Math.PI / 2, box);
  const { start, end, width } = handles;
  const near = (a, b) => Math.abs(a - b) < 1e-4;
  const evenInset = (a, b) => near(a + b, 1) && (near(Math.min(a, b), 0.1) || near(Math.min(a, b), 0));
  const atDefault = near(start.x, 0.5) && near(end.x, 0.5) && evenInset(start.y, end.y) || near(start.y, 0.5) && near(end.y, 0.5) && evenInset(start.x, end.x);
  if (atDefault) {
    const turn2 = (p) => ({ x: round4(1 - p.y), y: round4(p.x) });
    return { start: turn2(start), end: turn2(end), width: turn2(width) };
  }
  const s = toPx(start, box);
  const e = toPx(end, box);
  const mid = { x: (s.x + e.x) / 2, y: (s.y + e.y) / 2 };
  const turn = (p) => {
    const v = toPx(p, box);
    return toFraction({ x: mid.x - (v.y - mid.y), y: mid.y + (v.x - mid.x) }, box);
  };
  return { start: turn(start), end: turn(end), width: turn(width) };
}
function dragGradientEnd(handles, pointer, box) {
  const f = gradientFrame(handles, box.width, box.height);
  const start = { x: f.cx, y: f.cy };
  const reach = Math.hypot(pointer.x - start.x, pointer.y - start.y);
  const end = reach >= 1 ? pointer : { x: start.x + f.ax, y: start.y + f.ay };
  const r1 = Math.max(reach, 1);
  return fromFrame(start, end, f.r2 * (r1 / f.r1), sideOf(handles, box), box);
}
function dragGradientCentre(handles, pointer, box) {
  const f = gradientFrame(handles, box.width, box.height);
  const end = { x: f.cx + f.ax * f.r1, y: f.cy + f.ay * f.r1 };
  const r1 = Math.hypot(end.x - pointer.x, end.y - pointer.y);
  return fromFrame(pointer, end, f.r2 * (r1 / f.r1), sideOf(handles, box), box);
}
function dragGradientWidth(handles, pointer, box) {
  const f = gradientFrame(handles, box.width, box.height);
  const start = { x: f.cx, y: f.cy };
  const end = { x: f.cx + f.ax * f.r1, y: f.cy + f.ay * f.r1 };
  const signed = (pointer.x - start.x) * -f.ay + (pointer.y - start.y) * f.ax;
  const r2 = Math.max(Math.abs(signed), 1);
  return fromFrame(start, end, r2, signed < 0 ? -1 : 1, box);
}
function stopPositionAt(shape, handles, pointer, box) {
  const f = gradientFrame(handles, box.width, box.height);
  const dx = pointer.x - f.cx;
  const dy = pointer.y - f.cy;
  const u = (dx * f.ax + dy * f.ay) / f.r1;
  if (shape !== "angular") return Math.min(100, Math.max(0, u * 100));
  const v = (dx * f.nx + dy * f.ny) / f.r2;
  const turn = Math.atan2(v, u) / (2 * Math.PI);
  return (turn < 0 ? turn + 1 : turn) * 100;
}
function ghostPositionAt(shape, handles, pointer, box) {
  if (shape !== "angular") return stopPositionAt(shape, handles, pointer, box);
  const f = gradientFrame(handles, box.width, box.height);
  const dx = pointer.x - f.cx;
  const dy = pointer.y - f.cy;
  const u = dx * f.ax + dy * f.ay;
  const v = dx * f.nx + dy * f.ny;
  let theta = Math.atan2(v / f.r2, u / f.r1);
  for (let i = 0; i < 8; i++) {
    const sin = Math.sin(theta);
    const cos = Math.cos(theta);
    const g = (f.r2 * f.r2 - f.r1 * f.r1) * sin * cos + u * f.r1 * sin - v * f.r2 * cos;
    const dg = (f.r2 * f.r2 - f.r1 * f.r1) * (cos * cos - sin * sin) + u * f.r1 * cos + v * f.r2 * sin;
    if (Math.abs(dg) < 1e-9) break;
    const step = g / dg;
    theta -= step;
    if (Math.abs(step) < 1e-7) break;
  }
  const turn = theta / (2 * Math.PI);
  return (turn - Math.floor(turn)) * 100;
}
function stopPlacement(shape, handles, at, box) {
  const f = gradientFrame(handles, box.width, box.height);
  const t = at / 100;
  let x;
  let y;
  let ox;
  let oy;
  if (shape === "angular") {
    const theta = t * 2 * Math.PI;
    const cos = Math.cos(theta);
    const sin = Math.sin(theta);
    x = f.cx + f.ax * f.r1 * cos + f.nx * f.r2 * sin;
    y = f.cy + f.ay * f.r1 * cos + f.ny * f.r2 * sin;
    const nx = f.ax * cos / f.r1 + f.nx * sin / f.r2;
    const ny = f.ay * cos / f.r1 + f.ny * sin / f.r2;
    const length = Math.hypot(nx, ny) || 1;
    ox = nx / length;
    oy = ny / length;
  } else {
    x = f.cx + f.ax * f.r1 * t;
    y = f.cy + f.ay * f.r1 * t;
    ox = f.ay;
    oy = -f.ax;
  }
  return { x, y, ox, oy, rotation: Math.atan2(ox, -oy) };
}
function gizmoAngle(handles, box) {
  const f = gradientFrame(handles, box.width, box.height);
  let degrees = Math.atan2(f.ay, f.ax) * 180 / Math.PI - 90;
  if (degrees <= -180) degrees += 360;
  if (degrees > 180) degrees -= 360;
  return Math.round(degrees) || 0;
}
var formatGizmoAngle = (degrees) => `${degrees}\xB0`;
var GIZMO_SWATCH_OFFSET = 18;
var GHOST_BAND_OUT = GIZMO_SWATCH_OFFSET + 10;
var GHOST_BAND_IN = 8;
function ghostBandPath(shape, handles, box) {
  const edge = (at, offset) => {
    const p = stopPlacement(shape, handles, at, box);
    return `${(p.x + p.ox * offset).toFixed(2)} ${(p.y + p.oy * offset).toFixed(2)}`;
  };
  if (shape !== "angular") return `M${edge(0, GHOST_BAND_OUT)}L${edge(100, GHOST_BAND_OUT)}L${edge(100, -GHOST_BAND_IN)}L${edge(0, -GHOST_BAND_IN)}Z`;
  const steps = 120;
  const outer = [];
  const inner = [];
  for (let i = 0; i < steps; i++) {
    outer.push(edge(i / steps * 100, GHOST_BAND_OUT));
    inner.push(edge((steps - i) / steps * 100, -GHOST_BAND_IN));
  }
  return `M${outer.join("L")}ZM${inner.join("L")}Z`;
}
var formatGizmoPercent = (at) => `${Math.round(at)}%`;
var SVG2 = "http://www.w3.org/2000/svg";
var MOVE_RADIUS = 7;
var SWATCH_OFFSET = GIZMO_SWATCH_OFFSET;
var STOP_STRIP = 2.5;
var TIP_EDGE = SWATCH_OFFSET + 10 + 6;
var DRAG_THRESHOLD = 3;
var ARROW_STEPS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
var cursors = /* @__PURE__ */ new Map();
function rotateCursor(degrees) {
  const step = Math.round(degrees / 15) * 15;
  let cursor = cursors.get(step);
  if (!cursor) {
    const arc = "M6 15a7.5 7.5 0 0 1 12 0";
    const heads = "M4 12.5 6 15l3-.5M20 12.5 18 15l-3-.5";
    const svg2 = `<svg xmlns="${SVG2}" width="24" height="24" viewBox="0 0 24 24"><g transform="rotate(${step + 90} 12 12)" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${arc}" stroke="#fff" stroke-width="4"/><path d="${heads}" stroke="#fff" stroke-width="4"/><path d="${arc}" stroke="#000" stroke-width="1.5"/><path d="${heads}" stroke="#000" stroke-width="1.5"/></g></svg>`;
    cursor = `url("data:image/svg+xml,${encodeURIComponent(svg2)}") 12 12, grab`;
    cursors.set(step, cursor);
  }
  return cursor;
}
function element8(tag, className) {
  const el = document.createElement(tag);
  el.className = className;
  return el;
}
function svgElement2(tag, attrs) {
  const el = document.createElementNS(SVG2, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  return el;
}
function mountGradientGizmo(target, initial, callbacks) {
  let props = initial;
  let box = { width: 1, height: 1 };
  let press;
  let hoverStop = -1;
  let destroyed = false;
  const root = element8("div", "dialkit-background-gizmo");
  const svg2 = svgElement2("svg", { class: "dialkit-background-gizmo-lines", "aria-hidden": "true" });
  const shadowLine = svgElement2("line", { class: "dialkit-background-gizmo-shadow" });
  const line = svgElement2("line", { class: "dialkit-background-gizmo-line" });
  const shadowRim = svgElement2("ellipse", { class: "dialkit-background-gizmo-shadow" });
  const rim = svgElement2("ellipse", { class: "dialkit-background-gizmo-line" });
  const band = svgElement2("path", { class: "dialkit-background-gizmo-hit", "fill-rule": "evenodd" });
  svg2.append(shadowRim, rim, shadowLine, line, band);
  const handles = {
    start: element8("div", "dialkit-background-gizmo-handle"),
    end: element8("div", "dialkit-background-gizmo-handle"),
    width: element8("div", "dialkit-background-gizmo-handle")
  };
  for (const [role, el] of Object.entries(handles)) {
    el.dataset.role = role;
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-keyshortcuts", "ArrowUp ArrowDown ArrowLeft ArrowRight");
    el.append(element8("span", "dialkit-background-gizmo-dot"));
  }
  const swatchLayer = element8("div", "dialkit-background-gizmo-stops");
  swatchLayer.setAttribute("aria-hidden", "true");
  const ghost = element8("div", "dialkit-background-gizmo-stop dialkit-background-gizmo-ghost");
  ghost.setAttribute("aria-hidden", "true");
  ghost.hidden = true;
  const tip = element8("div", "dialkit-background-gizmo-tip");
  tip.setAttribute("aria-hidden", "true");
  tip.hidden = true;
  let swatches = [];
  root.append(svg2, swatchLayer, ghost, handles.width, handles.start, handles.end, tip);
  document.body.append(root);
  root.addEventListener("pointerdown", (event) => event.stopPropagation());
  root.addEventListener("focusin", (event) => event.stopPropagation());
  const local = (event) => {
    const rect = root.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };
  const showTip = (text, x, y, place3) => {
    tip.textContent = text;
    tip.hidden = false;
    tip.dataset.place = place3;
    tip.style.transform = `translate(${x}px, ${y}px)`;
  };
  const hideTip = () => {
    tip.hidden = true;
  };
  const percentTipAt = (text, place3) => {
    showTip(text, place3.x, place3.y, "center");
    const reach = TIP_EDGE + tip.offsetWidth / 2 * Math.abs(place3.ox) + tip.offsetHeight / 2 * Math.abs(place3.oy);
    tip.style.transform = `translate(${place3.x + place3.ox * reach}px, ${place3.y + place3.oy * reach}px)`;
  };
  const zone = (role, p) => {
    const point = gizmoPoints(props.gradient.handles, box)[role];
    return Math.hypot(p.x - point.x, p.y - point.y) <= MOVE_RADIUS ? "move" : "rotate";
  };
  const angleText = () => formatGizmoAngle(gizmoAngle(props.gradient.handles, box));
  for (const [key, el] of Object.entries(handles)) {
    const role = key;
    el.addEventListener("pointermove", (event) => {
      const p = local(event);
      if (press) {
        if (press.id !== event.pointerId) return;
        if (press.kind === "move") {
          const h = props.gradient.handles;
          callbacks.onHandles(role === "end" ? dragGradientEnd(h, p, box) : role === "start" ? dragGradientCentre(h, p, box) : dragGradientWidth(h, p, box));
        } else if (press.kind === "rotate") {
          const centre = gizmoPoints(press.base, box).start;
          const angle = Math.atan2(p.y - centre.y, p.x - centre.x);
          callbacks.onHandles(rotateGradientHandles(press.base, angle - press.from, box));
          el.style.cursor = rotateCursor(angle * 180 / Math.PI);
          showTip(angleText(), p.x, p.y, "right");
        }
        return;
      }
      if (zone(role, p) === "move") {
        el.style.cursor = "move";
        hideTip();
      } else {
        const point = gizmoPoints(props.gradient.handles, box)[role];
        el.style.cursor = rotateCursor(Math.atan2(p.y - point.y, p.x - point.x) * 180 / Math.PI);
        showTip(angleText(), p.x, p.y, "right");
      }
    });
    el.addEventListener("pointerleave", () => {
      if (!press) hideTip();
    });
    el.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || press) return;
      event.preventDefault();
      const p = local(event);
      if (zone(role, p) === "move") {
        press = { kind: "move", role, id: event.pointerId };
        hideTip();
      } else {
        const centre = gizmoPoints(props.gradient.handles, box).start;
        press = { kind: "rotate", id: event.pointerId, from: Math.atan2(p.y - centre.y, p.x - centre.x), base: props.gradient.handles };
        showTip(angleText(), p.x, p.y, "right");
      }
      root.dataset.active = "true";
      try {
        el.setPointerCapture(event.pointerId);
      } catch {
        press = void 0;
      }
    });
    el.addEventListener("keydown", (event) => {
      const step = ARROW_STEPS[event.key];
      if (!step || press || event.altKey || event.metaKey || event.ctrlKey) return;
      event.preventDefault();
      event.stopPropagation();
      const share = event.shiftKey ? 0.1 : 0.01;
      const point = gizmoPoints(props.gradient.handles, box)[role];
      const p = { x: point.x + step[0] * share * box.width, y: point.y + step[1] * share * box.height };
      const h = props.gradient.handles;
      callbacks.onHandles(role === "end" ? dragGradientEnd(h, p, box) : role === "start" ? dragGradientCentre(h, p, box) : dragGradientWidth(h, p, box));
    });
    const end = (event) => {
      if (!press || press.id !== event.pointerId || press.kind === "stop") return;
      press = void 0;
      delete root.dataset.active;
      if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
      hideTip();
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("lostpointercapture", end);
  }
  const percentTip = (index) => {
    const stop2 = props.gradient.stops[index];
    if (!stop2) return;
    percentTipAt(formatGizmoPercent(stop2.at), stopPlacement(props.gradient.shape, props.gradient.handles, stop2.at, box));
  };
  const startStopDrag = (event, el, moved) => {
    const p = local(event);
    press = { kind: "stop", id: event.pointerId, x: p.x, y: p.y, moved };
    root.dataset.active = "true";
    try {
      el.setPointerCapture(event.pointerId);
    } catch {
      press = void 0;
    }
  };
  const stopMove = (event) => {
    if (!press || press.kind !== "stop" || press.id !== event.pointerId) return false;
    const p = local(event);
    if (!press.moved && Math.hypot(p.x - press.x, p.y - press.y) < DRAG_THRESHOLD) return true;
    press.moved = true;
    const at = Math.round(stopPositionAt(props.gradient.shape, props.gradient.handles, p, box));
    callbacks.onStopMove(props.selected, at);
    percentTip(props.selected);
    return true;
  };
  const stopEnd = (event, el) => {
    if (!press || press.kind !== "stop" || press.id !== event.pointerId) return;
    press = void 0;
    delete root.dataset.active;
    if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
    if (hoverStop < 0) hideTip();
  };
  const buildSwatches = () => {
    swatchLayer.replaceChildren();
    swatches = props.gradient.stops.map((_, i) => {
      const el = element8("div", "dialkit-background-gizmo-stop");
      el.addEventListener("pointerenter", () => {
        hoverStop = i;
        if (!press) percentTip(i);
      });
      el.addEventListener("pointerleave", () => {
        hoverStop = -1;
        if (!press) hideTip();
      });
      el.addEventListener("pointerdown", (event) => {
        if (event.button !== 0 || press) return;
        event.preventDefault();
        callbacks.onSelect(i);
        startStopDrag(event, el, false);
        percentTip(props.selected);
      });
      el.addEventListener("pointermove", (event) => {
        stopMove(event);
      });
      el.addEventListener("pointerup", (event) => stopEnd(event, el));
      el.addEventListener("pointercancel", (event) => stopEnd(event, el));
      el.addEventListener("lostpointercapture", (event) => stopEnd(event, el));
      swatchLayer.append(el);
      return el;
    });
  };
  const stopUnder = (at) => {
    const { shape, handles: h, stops } = props.gradient;
    const point = stopPlacement(shape, h, at, box);
    let found = -1;
    let best = STOP_STRIP;
    stops.forEach((stop2, i) => {
      const p = stopPlacement(shape, h, stop2.at, box);
      const d = Math.hypot(p.x - point.x, p.y - point.y);
      if (d <= best) {
        best = d;
        found = i;
      }
    });
    return found;
  };
  const hideGhost = () => {
    ghost.hidden = true;
    delete root.dataset.ghost;
  };
  band.addEventListener("pointermove", (event) => {
    if (stopMove(event)) {
      hideGhost();
      return;
    }
    if (press) return;
    const { shape, handles: h, stops } = props.gradient;
    const at = ghostPositionAt(shape, h, local(event), box);
    const under = stopUnder(at);
    if (under >= 0) {
      hideGhost();
      band.style.cursor = "move";
      percentTip(under);
      return;
    }
    band.style.cursor = "";
    const place3 = stopPlacement(shape, h, at, box);
    ghost.hidden = false;
    root.dataset.ghost = "true";
    ghost.style.setProperty("--dial-color", gradientColorAt(stops, at));
    placeSwatch(ghost, place3);
    percentTipAt(formatGizmoPercent(at), place3);
  });
  band.addEventListener("pointerleave", () => {
    if (!press) {
      hideGhost();
      hideTip();
    }
  });
  band.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || press) return;
    event.preventDefault();
    hideGhost();
    const { shape, handles: h } = props.gradient;
    const at = ghostPositionAt(shape, h, local(event), box);
    const under = stopUnder(at);
    if (under >= 0) callbacks.onSelect(under);
    else callbacks.onStopAdd(Math.round(at * 10) / 10);
    startStopDrag(event, band, false);
    percentTip(props.selected);
  });
  band.addEventListener("pointerup", (event) => stopEnd(event, band));
  band.addEventListener("pointercancel", (event) => stopEnd(event, band));
  band.addEventListener("lostpointercapture", (event) => stopEnd(event, band));
  let tokensFrom = "";
  function copyTokens() {
    const source = props.themeSource;
    const key = source ? `${source.dataset.theme ?? ""}` : "";
    if (!source || key === tokensFrom) return;
    tokensFrom = key;
    writeTokens(source);
  }
  function writeTokens(source) {
    const styles = getComputedStyle(source);
    for (const property of Array.from(styles)) {
      if (property.startsWith("--dial-")) root.style.setProperty(property, styles.getPropertyValue(property));
    }
  }
  let tokenFrame = 0;
  function refreshTokens() {
    if (tokenFrame || typeof requestAnimationFrame !== "function") return;
    tokenFrame = requestAnimationFrame(() => {
      tokenFrame = 0;
      if (!destroyed && props.themeSource) writeTokens(props.themeSource);
    });
  }
  function placeSwatch(el, place3) {
    const x = place3.x + place3.ox * SWATCH_OFFSET;
    const y = place3.y + place3.oy * SWATCH_OFFSET;
    el.style.transform = `translate(${x}px, ${y}px) rotate(${place3.rotation}rad)`;
  }
  const fit = () => {
    if (destroyed) return;
    const rect = target.getBoundingClientRect();
    Object.assign(root.style, { left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px` });
    const changed = rect.width !== box.width || rect.height !== box.height;
    box = { width: Math.max(rect.width, 1), height: Math.max(rect.height, 1) };
    if (changed) draw();
  };
  const resize = typeof ResizeObserver === "function" ? new ResizeObserver(fit) : void 0;
  resize?.observe(target);
  window.addEventListener("scroll", fit, true);
  window.addEventListener("resize", fit);
  function draw() {
    const { shape, handles: h, stops } = props.gradient;
    copyTokens();
    if (props.zIndex !== void 0) root.style.zIndex = String(props.zIndex);
    root.dataset.shape = shape;
    const p = gizmoPoints(h, box);
    const f = gradientFrame(h, box.width, box.height);
    for (const l of [shadowLine, line]) {
      l.setAttribute("x1", String(p.start.x));
      l.setAttribute("y1", String(p.start.y));
      l.setAttribute("x2", String(p.end.x));
      l.setAttribute("y2", String(p.end.y));
    }
    const turn = Math.atan2(f.ay, f.ax) * 180 / Math.PI;
    for (const e of [shadowRim, rim]) {
      e.setAttribute("cx", String(p.start.x));
      e.setAttribute("cy", String(p.start.y));
      e.setAttribute("rx", String(f.r1));
      e.setAttribute("ry", String(f.r2));
      e.setAttribute("transform", `rotate(${turn} ${p.start.x} ${p.start.y})`);
    }
    const angular = shape === "angular";
    shadowRim.style.display = rim.style.display = angular ? "" : "none";
    band.setAttribute("d", ghostBandPath(shape, h, box));
    for (const [key, el] of Object.entries(handles)) {
      const point = p[key];
      el.style.transform = `translate(${point.x}px, ${point.y}px)`;
      const name = key === "start" ? shape === "linear" ? "start" : "centre" : key;
      el.setAttribute("aria-label", `Gradient ${name}, ${Math.round(point.x / box.width * 100)}% across, ${Math.round(point.y / box.height * 100)}% down`);
    }
    handles.width.hidden = shape === "linear";
    if (swatches.length !== stops.length) buildSwatches();
    stops.forEach((stop2, i) => {
      const el = swatches[i];
      el.style.setProperty("--dial-color", stop2.color);
      el.toggleAttribute("data-selected", i === props.selected);
      el.style.zIndex = i === props.selected ? "3" : "2";
      placeSwatch(el, stopPlacement(shape, h, stop2.at, box));
    });
  }
  fit();
  draw();
  return {
    element: root,
    update(next) {
      props = next;
      fit();
      draw();
      refreshTokens();
      if (press?.kind === "stop" && press.moved) percentTip(props.selected);
      else if (press?.kind === "rotate") {
      } else if (hoverStop >= 0 && !press) percentTip(hoverStop);
    },
    destroy() {
      destroyed = true;
      if (tokenFrame) cancelAnimationFrame(tokenFrame);
      resize?.disconnect();
      window.removeEventListener("scroll", fit, true);
      window.removeEventListener("resize", fit);
      root.remove();
    }
  };
}

// src/store/BackgroundHost.ts
var STATE_KEY2 = /* @__PURE__ */ Symbol.for("dialkit.backgroundHost");
function state2() {
  const scope = globalThis;
  let current2 = scope[STATE_KEY2];
  if (!current2) {
    current2 = { host: {}, saved: [], listeners: /* @__PURE__ */ new Set() };
    scope[STATE_KEY2] = current2;
  }
  return current2;
}
function notify2() {
  state2().listeners.forEach((listener) => listener());
}
function setBackgroundHost(host) {
  state2().host = { ...host };
  notify2();
}
function getBackgroundHost() {
  return state2().host;
}
function hasBackgroundHost() {
  return Object.values(state2().host).some((hook) => hook !== void 0);
}
function setSavedGradients(list) {
  state2().saved = list.map((saved) => ({ id: saved.id, gradient: normalizeGradient(saved.gradient) }));
  notify2();
}
function getSavedGradients() {
  return state2().saved;
}
function backgroundUploader(own, fallback) {
  if (own) return async (file, kind) => ({ src: await own(file), kind });
  const hosted = getBackgroundHost().upload;
  if (hosted) {
    return async (file) => {
      const media = await hosted(file);
      if (!media || typeof media.src !== "string" || !media.src || media.kind !== "image" && media.kind !== "video") {
        throw new Error("The upload returned no file.");
      }
      return { src: media.src, kind: media.kind };
    };
  }
  if (hasBackgroundHost()) return void 0;
  return async (file, kind) => ({ src: await fallback(file), kind });
}
function subscribeBackgroundHost(listener) {
  const listeners = state2().listeners;
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// src/vanilla/dom.ts
function element9(tag, className = "", text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== void 0)
    node.textContent = text;
  if (tag === "button")
    node.type = "button";
  return node;
}
function setAttr(node, name, value) {
  if (node.getAttribute(name) !== value) node.setAttribute(name, value);
}
function setText(node, text) {
  if (node.textContent !== text) node.textContent = text;
}
function setFlag(node, name, on) {
  if (node.hasAttribute(name) !== on) node.toggleAttribute(name, on);
}
function svg(tag, attrs = {}) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attrs))
    node.setAttribute(key, String(value));
  return node;
}
function icon2(paths, className = "", viewBox = "0 0 24 24") {
  const node = svg("svg", { class: className, viewBox, fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" });
  for (const d of typeof paths === "string" ? [paths] : paths)
    node.append(svg("path", { d }));
  return node;
}

// src/vanilla/controls.ts
function appendShortcut(label, shortcut, active = false, toggle = false) {
  if (!shortcut)
    return;
  label.append(element9("span", `dialkit-shortcut-pill${active ? " dialkit-shortcut-pill-active" : ""}`, toggle ? formatToggleShortcut(shortcut) : formatSliderShortcut(shortcut)));
}
function mountSlider(host, initial) {
  let props = initial;
  const start = createSliderStart(initial.value);
  const wrapper = element9("div", "dialkit-slider-wrapper");
  const track = element9("div", "dialkit-slider");
  track.tabIndex = 0;
  track.setAttribute("role", "slider");
  const hashes = element9("div", "dialkit-slider-hashmarks");
  const fill = element9("div", "dialkit-slider-fill");
  const handle = element9("div", "dialkit-slider-handle");
  const label = element9("span", "dialkit-slider-label");
  const display = element9("span", "dialkit-slider-value");
  const unit = element9("span", "dialkit-slider-unit");
  const input = element9("input", "dialkit-slider-input");
  input.type = "text";
  input.inputMode = "decimal";
  input.style.display = "none";
  track.append(hashes, fill, handle, label, display, input);
  wrapper.append(track);
  host.append(wrapper);
  let drag;
  let editing = false, hovered = false, editable = false;
  let timer;
  let hashSignature = "";
  let clickAnimations = [];
  const cancelClick = () => {
    clickAnimations.forEach((animation) => animation?.cancel());
    clickAnimations = [];
  };
  const range = () => ({ min: props.min ?? 0, max: props.max ?? 1, step: props.step ?? 0.01 });
  const formatted = () => {
    const { min, max, step } = range();
    return props.value.toFixed(decimalsForStep(step, min, max));
  };
  function render() {
    const { min, max, step } = range();
    setHint(wrapper, props.hint);
    const pct = max > min ? Math.max(0, Math.min(100, (props.value - min) / (max - min) * 100)) : 0;
    fill.style.width = `${pct}%`;
    handle.style.left = `max(5px, calc(${pct}% - 9px))`;
    const active = hovered || !!drag;
    const width = wrapper.offsetWidth;
    const dodge = width > 0 && (pct < (18 + label.offsetWidth) / width * 100 || pct > (width - 20 - display.offsetWidth) / width * 100);
    handle.style.opacity = active ? String(dodge ? 0.1 : drag?.moved ? 0.9 : 0.5) : "0";
    handle.style.transform = `translateY(-50%) scale(${active ? 1 : 0.25}, ${active && dodge ? 0.75 : 1})`;
    handle.style.transition = "opacity 150ms, transform 200ms";
    track.classList.toggle("dialkit-slider-active", active);
    track.setAttribute("aria-label", props.label);
    track.setAttribute("aria-valuemin", String(min));
    track.setAttribute("aria-valuemax", String(max));
    track.setAttribute("aria-valuenow", String(props.value));
    track.setAttribute("aria-valuetext", `${formatted()}${props.unit ? ` ${props.unit}` : ""}`);
    label.textContent = props.label;
    appendShortcut(label, props.shortcut, props.shortcutActive);
    display.textContent = formatted();
    if (props.unit) {
      unit.textContent = props.unit;
      if (isWordUnit(props.unit)) unit.dataset.spaced = "true";
      else delete unit.dataset.spaced;
      display.append(unit);
    }
    input.setAttribute("aria-label", `${props.label} value`);
    const signature = `${min}:${max}:${step}`;
    if (signature !== hashSignature) {
      hashSignature = signature;
      hashes.replaceChildren();
      const count = (max - min) / step;
      for (let i = 1; i < (count <= 10 ? count : 10); i++) {
        const hash = element9("div", "dialkit-slider-hashmark");
        hash.style.left = `${count <= 10 ? i / count * 100 : i * 10}%`;
        hashes.append(hash);
      }
    }
  }
  const commit = (value) => {
    start.edit(value);
    start.show(value);
    props = { ...props, value };
    render();
    props.onChange(value);
  };
  const springFrom = (from) => {
    const { min, max } = range();
    if (max <= min)
      return;
    const startPct = (from - min) / (max - min) * 100;
    const endPct = (props.value - min) / (max - min) * 100;
    cancelClick();
    clickAnimations = [
      animateSpring(fill, (p) => ({ width: `${startPct + (endPct - startPct) * p}%` }), 0.25),
      animateSpring(handle, (p) => ({ left: `max(5px, calc(${startPct + (endPct - startPct) * p}% - 9px))` }), 0.25)
    ];
  };
  const position = (x) => {
    const { min, max } = range();
    const rect = drag?.rect ?? wrapper.getBoundingClientRect();
    return min + Math.max(0, Math.min(1, (x - rect.left) / (rect.width || 1))) * (max - min);
  };
  function endDrag() {
    const id = drag?.id;
    drag = void 0;
    track.style.width = "";
    track.style.transform = "";
    if (id !== void 0 && track.hasPointerCapture(id))
      track.releasePointerCapture(id);
    render();
  }
  function edit() {
    endDrag();
    editing = true;
    input.value = formatted();
    input.style.display = "";
    display.style.display = "none";
    track.tabIndex = -1;
    input.focus();
    input.select();
  }
  function finishEdit(cancel = false) {
    if (!editing)
      return;
    editing = false;
    const value = input.value.trim() ? Number(input.value) : NaN;
    if (!cancel && Number.isFinite(value)) {
      const { min, max, step } = range();
      commit(roundValue(Math.max(min, Math.min(max, value)), step, min, max));
    }
    input.style.display = "none";
    display.style.display = "";
    track.tabIndex = 0;
    editable = false;
    display.classList.remove("dialkit-slider-value-editable");
  }
  track.addEventListener("keydown", (event) => {
    const { min, max, step } = range();
    handleSliderKey(event, props.value, min, max, step, commit, edit);
  });
  track.addEventListener("pointerdown", (event) => {
    if (editing || event.button !== 0)
      return;
    event.preventDefault();
    cancelClick();
    track.focus({ preventScroll: true });
    track.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, rect: wrapper.getBoundingClientRect(), moved: false };
    if (props.seekOnPress) {
      const { min, max, step } = range();
      commit(roundValue(position(event.clientX), step, min, max));
    }
    render();
  });
  track.addEventListener("pointermove", (event) => {
    if (!drag || drag.id !== event.pointerId)
      return;
    drag.moved || (drag.moved = Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 3);
    if (!drag.moved)
      return;
    const { min, max, step } = range();
    const overflow = event.clientX < drag.rect.left ? event.clientX - drag.rect.left : event.clientX > drag.rect.right ? event.clientX - drag.rect.right : 0;
    const stretch = Math.sign(overflow) * 8 * Math.sqrt(Math.min(Math.max(0, Math.abs(overflow) - 32) / 200, 1));
    track.style.width = `calc(100% + ${Math.abs(stretch)}px)`;
    track.style.transform = `translateX(${Math.min(0, stretch)}px)`;
    commit(roundValue(position(event.clientX), step, min, max));
  });
  track.addEventListener("pointerup", (event) => {
    if (!drag || drag.id !== event.pointerId)
      return;
    if (!drag.moved && !props.seekOnPress) {
      const { min, max, step } = range();
      const raw = position(event.clientX);
      const next = (max - min) / step <= 10 ? min + Math.round((raw - min) / step) * step : snapToDecile(raw, min, max);
      const from = props.value;
      commit(roundValue(next, step, min, max));
      springFrom(from);
    }
    endDrag();
  });
  track.addEventListener("dblclick", () => {
    if (editing)
      return;
    const { min, max } = range();
    const from = props.value;
    commit(Math.max(min, Math.min(max, props.resetTo?.() ?? start.value())));
    springFrom(from);
  });
  track.addEventListener("pointercancel", endDrag);
  track.addEventListener("lostpointercapture", endDrag);
  track.addEventListener("mouseenter", () => {
    hovered = true;
    render();
  });
  track.addEventListener("mouseleave", () => {
    hovered = false;
    render();
  });
  display.addEventListener("mouseenter", () => {
    timer = setTimeout(() => {
      editable = true;
      display.classList.add("dialkit-slider-value-editable");
    }, 800);
  });
  display.addEventListener("mouseleave", () => {
    clearTimeout(timer);
    editable = false;
    display.classList.remove("dialkit-slider-value-editable");
  });
  display.addEventListener("pointerdown", (event) => {
    if (editable)
      event.stopPropagation();
  });
  display.addEventListener("click", (event) => {
    if (editable) {
      event.stopPropagation();
      edit();
    }
  });
  input.addEventListener("pointerdown", (event) => event.stopPropagation());
  input.addEventListener("keydown", (event) => {
    event.stopPropagation();
    if (event.key === "Enter" || event.key === "Escape") {
      event.preventDefault();
      finishEdit(event.key === "Escape");
      track.focus({ preventScroll: true });
    }
  });
  input.addEventListener("blur", () => finishEdit());
  render();
  return {
    update(next) {
      const from = props.value;
      const isReset = (next.resetCount ?? 0) !== (props.resetCount ?? 0);
      start.show(next.value);
      props = next;
      render();
      if (isReset && from !== props.value && !drag)
        springFrom(from);
    },
    destroy() {
      clearTimeout(timer);
      cancelClick();
      endDrag();
      setHint(wrapper, void 0);
      wrapper.remove();
    }
  };
}

// src/background-control.ts
var MODES2 = [{ value: "solid", label: "Solid" }, { value: "gradient", label: "Gradient" }, { value: "media", label: "Media" }];
var SHAPE_LABELS = { linear: "Linear", radial: "Radial", angular: "Angular", diamond: "Diamond" };
var FIT_LABELS = { fill: "Fill", fit: "Fit", stretch: "Stretch", tile: "Tile" };
var COLUMNS2 = ["left", "center", "right"];
var ROWS2 = ["top", "center", "bottom"];
var COLUMN_NAMES = ["Left", "Center", "Right"];
var ROW_NAMES = ["Top", "Middle", "Bottom"];
var ICON_FLIP = ["M7 7h13", "M16 3l4 4-4 4", "M17 17H4", "M8 13l-4 4 4 4"];
var ICON_ROTATE = ["M19.5 12a7.5 7.5 0 1 1-2.2-5.3", "M19.5 4.5v3.75h-3.75"];
var ICON_MINUS = "M5 12H19";
var ICON_GRIP = ["M12 5h.01", "M12 12h.01", "M12 19h.01"];
var ICON_UPLOAD = "M12 16V3m-4 4 4-4 4 4M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5";
var ICON_SOURCE = ["M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z", "M4 16l4.5-4.5 4 4 2.5-2.5L20 18", "M15 9.5h.01"];
var REMOVE_DISTANCE = 24;
var DRAG_THRESHOLD2 = 3;
var STRIP_HANDLES = { start: { x: 0.5, y: 0.5 }, end: { x: 1, y: 0.5 }, width: { x: 0.5, y: 0 } };
var MAX_FILE_SIZE2 = 10 * 1024 * 1024;
var BG_HINTS = {
  mode: {
    solid: "Fills the background with one color.",
    gradient: "Fills the background with a gradient.",
    media: "Fills the background with an image or a video."
  },
  shapeTrigger: "Changes how the colors spread.",
  shape: {
    linear: "The colors run along a straight line.",
    radial: "The colors grow out from a point, in circles.",
    angular: "The colors turn around a point.",
    diamond: "The colors grow out from a point, as a diamond."
  },
  flip: "Reverses the order of the stops.",
  rotate: "Turns the gradient a quarter turn clockwise.",
  bar: "Click to add a stop here.",
  handle: "Drag to move this stop. Drag it off the bar to remove it. Double-click to change its color.",
  add: "Adds a stop in the middle of the widest gap.",
  grip: "Drag to change the order of the stops.",
  position: "Where the stop sits along the gradient, from 0 to 100%.",
  save: "Keeps this gradient in your list.",
  saved: "Click to use this gradient.",
  savedDelete: "Deletes this saved gradient.",
  drop: "Drop an image or a video here, or click to pick one.",
  preview: "Opens the options for how the media fills the background.",
  sizing: "How the media fills the background.",
  fit: {
    fill: "Covers the whole background. The media's edges may be cut off.",
    fit: "Shows all of the media inside the background.",
    stretch: "Fills the background and does not keep the media's shape.",
    tile: "Repeats the media across the background."
  },
  ratioSection: "The shape the media is cropped to.",
  ratio: (ratio) => ratio === "source" ? "Keeps the media's own shape." : `Crops the media to ${ratio}.`,
  tileSize: "How large each repeated tile is.",
  zoom: "Scales the media inside the background.",
  pin: "Which part of the media stays in view when it is cut off."
};
var hint = (part, text) => {
  part.dataset.hint = text;
};
function element10(tag, className, text) {
  const el = document.createElement(tag);
  el.className = className;
  if (text) el.textContent = text;
  if (el instanceof HTMLButtonElement) el.type = "button";
  return el;
}
function icon3(paths) {
  const svg2 = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg2.setAttribute("viewBox", "0 0 24 24");
  svg2.setAttribute("fill", "none");
  svg2.setAttribute("stroke", "currentColor");
  svg2.setAttribute("stroke-width", "2");
  svg2.setAttribute("stroke-linecap", "round");
  svg2.setAttribute("stroke-linejoin", "round");
  svg2.setAttribute("aria-hidden", "true");
  for (const d of typeof paths === "string" ? [paths] : paths) {
    const path = document.createElementNS(svg2.namespaceURI, "path");
    path.setAttribute("d", d);
    svg2.append(path);
  }
  return svg2;
}
function iconButton(className, label, paths) {
  const button2 = element10("button", `dialkit-background-icon-button ${className}`);
  button2.setAttribute("aria-label", label);
  button2.append(icon3(paths));
  return button2;
}
function field(options) {
  return numberField({
    ...options,
    className: "dialkit-background-field",
    digits: decimalsForStep(options.step),
    limit: (n) => roundValue(n, options.step, options.min, options.max)
  });
}
var LAYOUT_SPRING = { visualDuration: 0.25, bounce: 0.1 };
var layoutSpring = (node, frame, bounce = LAYOUT_SPRING.bounce) => animateSpring(node, frame, LAYOUT_SPRING.visualDuration, bounce);
function revealRow(row) {
  let shown;
  let animation;
  row.style.overflow = "clip";
  const set = (show) => {
    if (show === shown) return;
    const first = shown === void 0;
    shown = show;
    if (first || !row.isConnected) {
      row.hidden = !show;
      return;
    }
    const from = row.hidden ? 0 : row.getBoundingClientRect().height;
    animation?.cancel();
    row.hidden = false;
    const full = row.offsetHeight;
    const to = show ? full : 0;
    const gap = Number.parseFloat(getComputedStyle(row.parentElement).rowGap) || 0;
    animation = layoutSpring(row, (p) => {
      const open = clamp((from + (to - from) * p) / full, 0, 1);
      return { height: `${Math.max(0, from + (to - from) * p)}px`, opacity: String(open), marginBottom: `${-gap * (1 - open)}px` };
    });
    if (show) return;
    if (animation) animation.onfinish = () => {
      if (!shown) row.hidden = true;
    };
    else row.hidden = true;
  };
  return { set, cancel: () => animation?.cancel() };
}
function mountBackgroundControl(host, initial) {
  let props = initial;
  let value = normalizeBackgroundValue(props.value);
  let destroyed = false;
  const emit = (next) => {
    if (sameBackgroundValue(next, value)) {
      render();
      return;
    }
    value = next;
    render();
    props.onChange(value);
  };
  const setGradient = (gradient) => emit({ ...value, gradient });
  const root = element10("div", "dialkit-background");
  const hints = mountHints();
  const modes = segmentedControl("dialkit-background-modes", "Background type", MODES2, (mode) => emit({ ...value, mode }));
  modes.buttons.forEach((button2, i) => hint(button2, BG_HINTS.mode[MODES2[i].value]));
  root.append(modes.root);
  const solidPane = element10("div", "dialkit-background-pane");
  const solidHost = element10("div", "dialkit-color-host");
  solidPane.append(solidHost);
  const solidProps = () => ({ label: "Color", value: value.color, onChange: (color) => emit({ ...value, color }) });
  const solid = mountColorControl(solidHost, solidProps());
  const gradientPane = element10("div", "dialkit-background-pane");
  const shapeRow = element10("div", "dialkit-background-shape-row");
  const shapeTrigger = element10("button", "dialkit-select-trigger dialkit-background-shape-trigger");
  shapeTrigger.setAttribute("aria-label", "Gradient type");
  shapeTrigger.setAttribute("aria-haspopup", "listbox");
  shapeTrigger.setAttribute("aria-expanded", "false");
  const shapeValue = element10("span", "dialkit-select-value");
  const chevron = icon3(ICON_CHEVRON);
  chevron.classList.add("dialkit-select-chevron");
  shapeTrigger.append(shapeValue, chevron);
  const flipButton = iconButton("dialkit-background-flip", "Flip stops", ICON_FLIP);
  const rotateButton = iconButton("dialkit-background-rotate", "Rotate 90\xB0 clockwise", ICON_ROTATE);
  shapeRow.append(shapeTrigger, flipButton, rotateButton);
  hint(shapeTrigger, BG_HINTS.shapeTrigger);
  hint(flipButton, BG_HINTS.flip);
  hint(rotateButton, BG_HINTS.rotate);
  flipButton.addEventListener("click", () => commitEntries(entries().map(({ id, stop: stop2 }) => ({ id, stop: { ...stop2, at: Number((100 - stop2.at).toFixed(2)) } }))));
  rotateButton.addEventListener("click", () => {
    const aspect = targetAspect();
    setGradient(aspect === void 0 ? rotateGradient(value.gradient) : { ...value.gradient, handles: rotateGradientQuarter(value.gradient.shape, value.gradient.handles, { width: aspect, height: 1 }) });
  });
  function targetAspect() {
    const rect = getBackgroundHost().gizmoTarget?.()?.getBoundingClientRect();
    return rect && rect.width > 0 && rect.height > 0 ? rect.width / rect.height : void 0;
  }
  const canvasAspect = () => targetAspect() ?? 1;
  let shapeMenu;
  let stopShapeMenu;
  const outsideShapeMenu = (event) => {
    if (!shapeMenu?.contains(event.target) && !shapeTrigger.contains(event.target)) closeShapeMenu();
  };
  function closeShapeMenu() {
    stopShapeMenu?.();
    stopShapeMenu = void 0;
    shapeMenu?.remove();
    shapeMenu = void 0;
    shapeTrigger.dataset.open = "false";
    shapeTrigger.setAttribute("aria-expanded", "false");
    document.removeEventListener("pointerdown", outsideShapeMenu);
  }
  const openShapeMenu = () => {
    if (shapeMenu) return;
    const portal = getDialKitPortalRoot(host) ?? document.body;
    const menu = shapeMenu = element10("div", "dialkit-select-dropdown dialkit-background-shape-menu");
    menu.style.position = "fixed";
    menu.addEventListener("pointerdown", (event) => {
      if (gizmoRowId !== void 0) event.stopPropagation();
    });
    menu.addEventListener("focusin", (event) => {
      if (gizmoRowId !== void 0) event.stopPropagation();
    });
    for (const shape of GRADIENT_SHAPES) {
      const option = element10("button", "dialkit-select-option", SHAPE_LABELS[shape]);
      option.dataset.selected = String(shape === value.gradient.shape);
      hint(option, BG_HINTS.shape[shape]);
      option.addEventListener("click", () => {
        closeShapeMenu();
        setGradient(switchGradientShape(value.gradient, shape, canvasAspect()));
      });
      menu.append(option);
    }
    portal.append(menu);
    shapeTrigger.dataset.open = "true";
    shapeTrigger.setAttribute("aria-expanded", "true");
    const stopPosition = observeDropdownPosition(shapeTrigger, () => {
      if (!shapeTrigger.isConnected || !shapeTrigger.getClientRects().length) {
        closeShapeMenu();
        return;
      }
      const p = getDropdownPosition(shapeTrigger, portal, { fixed: true, dropdownHeight: menu.scrollHeight + 2 });
      Object.assign(menu.style, { top: `${p.top}px`, left: `${p.left}px`, width: `${p.width}px`, maxHeight: `${p.maxHeight}px` });
    }, () => shapeMenu);
    const stopKeyboard = observeDropdownKeyboard(shapeTrigger, () => shapeMenu, closeShapeMenu);
    stopShapeMenu = () => {
      stopPosition();
      stopKeyboard();
    };
    document.addEventListener("pointerdown", outsideShapeMenu);
  };
  shapeTrigger.addEventListener("click", () => {
    if (shapeMenu) closeShapeMenu();
    else openShapeMenu();
  });
  shapeTrigger.addEventListener("keydown", (event) => openDropdownOnKey(event, openShapeMenu));
  const bar = element10("div", "dialkit-background-bar");
  const track = element10("div", "dialkit-background-track");
  const paint = element10("div", "dialkit-background-track-paint");
  paint.setAttribute("aria-hidden", "true");
  track.append(paint);
  const handleLayer = element10("div", "dialkit-background-handles");
  bar.append(track, handleLayer);
  let canvas;
  hint(bar, BG_HINTS.bar);
  let painted = "";
  const paintTrack = () => {
    const { shape, stops } = value.gradient;
    if (shape === "linear") {
      canvas?.remove();
      canvas = void 0;
      painted = "";
      paint.style.backgroundImage = backgroundGradientCss(gradientStrip(stops));
      return;
    }
    paint.style.backgroundImage = "";
    const scale = Math.min(globalThis.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(track.clientWidth * scale));
    const height2 = Math.max(1, Math.round(track.clientHeight * scale));
    const key = JSON.stringify([width, height2, shape, stops]);
    if (canvas && key === painted) return;
    painted = key;
    canvas ?? (canvas = paint.appendChild(element10("canvas", "dialkit-background-track-canvas")));
    canvas.width = width;
    canvas.height = height2;
    paintGradient(canvas, { shape, handles: STRIP_HANDLES, stops });
  };
  const resize = typeof ResizeObserver === "function" ? new ResizeObserver(paintTrack) : void 0;
  resize?.observe(track);
  const stopsHeader = element10("div", "dialkit-background-stops-header");
  const addButton = iconButton("dialkit-background-add", "Add stop", ICON_PLUS);
  stopsHeader.append(element10("span", "dialkit-background-stops-title", "Stops"), addButton);
  hint(addButton, BG_HINTS.add);
  const stopList = element10("div", "dialkit-background-stops");
  gradientPane.append(shapeRow, bar, stopsHeader, stopList);
  let nextId4 = 0;
  let ids = value.gradient.stops.map(() => ++nextId4);
  let selectedId = ids[0];
  const reconcileIds = () => {
    const count = value.gradient.stops.length;
    if (ids.length > count) ids = ids.slice(0, count);
    while (ids.length < count) ids = [...ids, ++nextId4];
    if (!ids.includes(selectedId)) selectedId = ids[0];
  };
  const entries = () => value.gradient.stops.map((stop2, i) => ({ id: ids[i], stop: stop2 }));
  const selectedIndex = () => Math.max(0, ids.indexOf(selectedId));
  const commitEntries = (list, select2 = selectedId) => {
    const sorted = list.map((entry, i) => ({ entry, i })).sort((a, b) => a.entry.stop.at - b.entry.stop.at || a.i - b.i).map(({ entry }) => entry);
    ids = sorted.map((entry) => entry.id);
    selectedId = ids.includes(select2) ? select2 : ids[0];
    setGradient({ ...value.gradient, stops: sorted.map((entry) => entry.stop) });
  };
  const updateStop = (id, patch) => {
    commitEntries(entries().map((entry) => entry.id === id ? { id, stop: { ...entry.stop, ...patch } } : entry));
  };
  const addStop = (at) => {
    if (value.gradient.stops.length >= MAX_GRADIENT_STOPS) return;
    const position = Number(clamp(at, 0, 100).toFixed(2));
    const entry = { id: ++nextId4, stop: { at: position, color: gradientColorAt(value.gradient.stops, position) } };
    commitEntries([...entries(), entry], entry.id);
  };
  const removeStop = (id) => {
    if (value.gradient.stops.length <= MIN_GRADIENT_STOPS) return;
    const list = entries();
    const index = list.findIndex((entry) => entry.id === id);
    const select2 = id === selectedId ? (list[index - 1] ?? list[index + 1]).id : selectedId;
    commitEntries(list.filter((entry) => entry.id !== id), select2);
  };
  const select = (id) => {
    if (id === selectedId) return;
    selectedId = id;
    renderSelection();
  };
  addButton.addEventListener("click", () => addStop(widestGapMiddle(value.gradient.stops)));
  let handles = [];
  let stems = [];
  let drag;
  const fractionAt = (clientX) => {
    const rect = handleLayer.getBoundingClientRect();
    return rect.width ? clamp((clientX - rect.left) / rect.width, 0, 1) : 0;
  };
  const startDrag = (event, moved) => {
    try {
      bar.setPointerCapture(event.pointerId);
    } catch {
      return;
    }
    drag = { pointer: event.pointerId, id: selectedId, x: event.clientX, y: event.clientY, moved, off: false };
    bar.dataset.dragging = "true";
  };
  const endDrag = (event, release = false) => {
    if (!drag || event && event.pointerId !== drag.pointer) return;
    const { pointer, id, off } = drag;
    drag = void 0;
    delete bar.dataset.dragging;
    if (bar.hasPointerCapture(pointer)) bar.releasePointerCapture(pointer);
    if (release && off) removeStop(id);
    else render();
  };
  bar.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || drag) return;
    event.preventDefault();
    const handle = event.target.closest(".dialkit-background-handle");
    if (handle) {
      select(ids[handles.indexOf(handle)]);
      handle.focus({ preventScroll: true });
      startDrag(event, false);
      return;
    }
    if (value.gradient.stops.length >= MAX_GRADIENT_STOPS) return;
    addStop(Math.round(fractionAt(event.clientX) * 100));
    handles[selectedIndex()]?.focus({ preventScroll: true });
    startDrag(event, true);
  });
  bar.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.pointer) return;
    if (!drag.moved && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < DRAG_THRESHOLD2) return;
    drag.moved = true;
    const rect = bar.getBoundingClientRect();
    drag.off = Math.max(rect.top - event.clientY, event.clientY - rect.bottom) > REMOVE_DISTANCE && value.gradient.stops.length > MIN_GRADIENT_STOPS;
    updateStop(drag.id, { at: Math.round(fractionAt(event.clientX) * 100) });
    handles[selectedIndex()]?.focus({ preventScroll: true });
  });
  bar.addEventListener("pointerup", (event) => endDrag(event, true));
  bar.addEventListener("pointercancel", (event) => endDrag(event));
  bar.addEventListener("lostpointercapture", (event) => endDrag(event));
  bar.addEventListener("dblclick", (event) => {
    const handle = document.elementsFromPoint(event.clientX, event.clientY).find((el) => el.classList.contains("dialkit-background-handle"));
    const row = handle ? rows2.get(ids[handles.indexOf(handle)]) : void 0;
    row?.root.querySelector(".dialkit-color-control:not([data-open]) .dialkit-color-swatch")?.click();
  });
  const buildHandles = () => {
    stems = value.gradient.stops.map(() => {
      const stem = element10("span", "dialkit-background-stem");
      stem.setAttribute("aria-hidden", "true");
      return stem;
    });
    handles = value.gradient.stops.map(() => {
      const handle = element10("button", "dialkit-background-handle");
      handle.setAttribute("role", "slider");
      handle.setAttribute("aria-valuemin", "0");
      handle.setAttribute("aria-valuemax", "100");
      handle.append(element10("span", "dialkit-background-handle-chip"));
      hint(handle, BG_HINTS.handle);
      handle.addEventListener("focus", () => select(ids[handles.indexOf(handle)]));
      handle.addEventListener("keydown", (event) => {
        if (event.altKey || event.metaKey || event.ctrlKey) return;
        const id = ids[handles.indexOf(handle)];
        const at = value.gradient.stops[handles.indexOf(handle)]?.at ?? 0;
        const step = event.shiftKey ? 10 : 1;
        const next = event.key === "ArrowLeft" || event.key === "ArrowDown" ? at - step : event.key === "ArrowRight" || event.key === "ArrowUp" ? at + step : event.key === "Home" ? 0 : event.key === "End" ? 100 : void 0;
        const remove = (event.key === "Delete" || event.key === "Backspace") && value.gradient.stops.length > MIN_GRADIENT_STOPS;
        if (next === void 0 && !remove) return;
        event.preventDefault();
        event.stopPropagation();
        if (remove) removeStop(id);
        else updateStop(id, { at: clamp(Math.round(next), 0, 100) });
        handles[selectedIndex()]?.focus({ preventScroll: true });
      });
      return handle;
    });
    handleLayer.replaceChildren(...stems, ...handles);
  };
  const rows2 = /* @__PURE__ */ new Map();
  const leaving = /* @__PURE__ */ new Map();
  const slides = /* @__PURE__ */ new Map();
  let scrubbing;
  let rowDrag;
  const buildRow = (id) => {
    const index = () => ids.indexOf(id);
    const stop2 = () => value.gradient.stops[index()];
    const rowRoot = element10("div", "dialkit-background-stop");
    rowRoot.addEventListener("pointerdown", () => select(id));
    rowRoot.addEventListener("focusin", () => select(id));
    const grip = iconButton("dialkit-background-stop-grip", `Reorder stop ${index() + 1}`, ICON_GRIP);
    grip.setAttribute("aria-keyshortcuts", "Alt+ArrowUp Alt+ArrowDown");
    grip.firstElementChild.setAttribute("viewBox", "9 0 6 24");
    grip.firstElementChild.setAttribute("stroke-width", "3");
    hint(grip, BG_HINTS.grip);
    const position = field({
      unit: "%",
      label: `Stop ${index() + 1} position`,
      min: 0,
      max: 100,
      step: 1,
      read: () => stop2()?.at ?? 0,
      write: (at) => updateStop(id, { at }),
      onScrub: (active) => {
        scrubbing = active ? id : void 0;
      }
    });
    position.root.classList.add("dialkit-background-stop-position");
    hint(position.root, BG_HINTS.position);
    const colorHost = element10("div", "dialkit-color-host dialkit-background-stop-color");
    const color = mountColorControl(colorHost, { label: `Stop ${index() + 1}`, value: stop2().color, onChange: (next) => updateStop(id, { color: next }) });
    const picker = colorHost.querySelector(".dialkit-color-control");
    if (picker) pickerWatch.observe(picker, { attributes: true, attributeFilter: ["data-open"] });
    const opacity = field({
      unit: "%",
      label: `Stop ${index() + 1} opacity`,
      min: 0,
      max: 100,
      step: 1,
      read: () => stop2() ? colorOpacity(stop2().color) : 100,
      write: (n) => updateStop(id, { color: withOpacity(stop2().color, n) })
    });
    opacity.root.classList.add("dialkit-background-stop-opacity");
    const remove = iconButton("dialkit-background-stop-remove", "Remove stop", ICON_MINUS);
    remove.addEventListener("click", () => {
      removeStop(id);
      const next = rows2.get(selectedId);
      (next?.remove.disabled ? next.grip : next?.remove)?.focus({ preventScroll: true });
    });
    rowRoot.append(grip, position.root, colorHost, opacity.root, remove);
    const row = { id, root: rowRoot, grip, position, color, opacity, remove };
    bindRowDrag(row);
    return row;
  };
  const reorder = (base, from, to) => {
    const moved = base.map((entry) => entry.id);
    moved.splice(to, 0, ...moved.splice(from, 1));
    ids = moved;
    setGradient({ ...value.gradient, stops: moveStopColor(base.map((entry) => entry.stop), from, to) });
  };
  const paintRowDrag = () => {
    if (!rowDrag) return;
    const { id, from, to, offset, step, base } = rowDrag;
    base.forEach((entry, k) => {
      const shift = entry.id === id ? offset : from < to && k > from && k <= to ? -step : to < from && k >= to && k < from ? step : 0;
      const row = rows2.get(entry.id);
      if (row) row.root.style.transform = shift ? `translateY(${shift}px)` : "";
    });
  };
  const finishRowDrag = () => {
    if (!rowDrag) return;
    rowDrag = void 0;
    delete stopList.dataset.dragging;
    render();
    rows2.forEach((row) => {
      row.root.style.transform = "";
      delete row.root.dataset.dragging;
    });
  };
  function bindRowDrag(row) {
    row.grip.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || rowDrag) return;
      event.preventDefault();
      rowDrag = { id: row.id, pointer: event.pointerId, y: event.clientY, lifted: false, from: ids.indexOf(row.id), to: ids.indexOf(row.id), offset: 0, step: 0, base: entries() };
      row.grip.setPointerCapture(event.pointerId);
    });
    row.grip.addEventListener("pointermove", (event) => {
      if (!rowDrag || rowDrag.id !== row.id || rowDrag.pointer !== event.pointerId) return;
      const dy = event.clientY - rowDrag.y;
      if (!rowDrag.lifted) {
        if (Math.abs(dy) <= DRAG_THRESHOLD2) return;
        rowDrag.lifted = true;
        rowDrag.base.forEach((entry) => stopSlide(rows2.get(entry.id).root));
        const [first, second] = rowDrag.base.map((entry) => rows2.get(entry.id).root.getBoundingClientRect());
        rowDrag.step = second ? second.top - first.top : first.height;
        stopList.dataset.dragging = "true";
        row.root.dataset.dragging = "true";
      }
      const count = rowDrag.base.length;
      rowDrag.offset = clamp(dy, -rowDrag.from * rowDrag.step, (count - 1 - rowDrag.from) * rowDrag.step);
      const to = clamp(Math.round(rowDrag.from + rowDrag.offset / rowDrag.step), 0, count - 1);
      if (to !== rowDrag.to) {
        rowDrag.to = to;
        reorder(rowDrag.base, rowDrag.from, to);
      }
      paintRowDrag();
    });
    const release = (event) => {
      if (rowDrag?.id === row.id && rowDrag.pointer === event.pointerId) finishRowDrag();
    };
    row.grip.addEventListener("pointerup", release);
    row.grip.addEventListener("pointercancel", release);
    row.grip.addEventListener("lostpointercapture", release);
    row.grip.addEventListener("keydown", (event) => {
      if (!event.altKey || event.metaKey || event.ctrlKey || !["ArrowUp", "ArrowDown"].includes(event.key)) return;
      event.preventDefault();
      event.stopPropagation();
      const from = ids.indexOf(row.id);
      const to = from + (event.key === "ArrowUp" ? -1 : 1);
      if (to < 0 || to >= ids.length) return;
      reorder(entries(), from, to);
      row.grip.focus({ preventScroll: true });
    });
  }
  const placeRows = () => {
    const list = ids.map((id) => rows2.get(id));
    const active = document.activeElement;
    const held = list.find((row) => row.id === scrubbing) ?? list.find((row) => row.root.contains(active)) ?? list[0];
    if (!held.root.parentNode) stopList.append(held.root);
    const at = list.indexOf(held);
    for (let i = at - 1, next = held.root; i >= 0; next = list[i--].root) {
      if (list[i].root.nextElementSibling !== next) stopList.insertBefore(list[i].root, next);
    }
    for (let i = at + 1, previous = held.root; i < list.length; previous = list[i++].root) {
      if (previous.nextElementSibling !== list[i].root) previous.after(list[i].root);
    }
  };
  const dropRow = (row) => {
    leaving.delete(row);
    slides.delete(row.root);
    row.color.destroy();
    row.root.remove();
  };
  const syncRows = (before) => {
    for (const [id, row] of rows2) {
      if (ids.includes(id)) continue;
      rows2.delete(id);
      const top = before?.tops.get(row.root);
      stopSlide(row.root);
      if (top === void 0) {
        dropRow(row);
        continue;
      }
      row.color.close();
      row.root.inert = true;
      row.root.setAttribute("aria-hidden", "true");
      row.root.dataset.leaving = "true";
      row.root.style.top = `${top}px`;
      stopList.append(row.root);
      const fade = layoutSpring(row.root, (p) => ({ opacity: String(clamp(1 - p, 0, 1)), transform: `scale(${1 - 0.04 * clamp(p, 0, 1)})` }));
      if (!fade) {
        dropRow(row);
        continue;
      }
      leaving.set(row, fade);
      fade.onfinish = () => dropRow(row);
    }
    const entering = [];
    for (const id of ids) {
      if (rows2.has(id)) continue;
      const row = buildRow(id);
      rows2.set(id, row);
      entering.push(row);
    }
    if (!rowDrag) placeRows();
    return entering;
  };
  const renderSelection = () => {
    const index = selectedIndex();
    handles.forEach((handle, i) => {
      handle.toggleAttribute("data-selected", i === index);
      handle.style.zIndex = i === index ? "2" : "1";
    });
    stems.forEach((stem, i) => stem.toggleAttribute("data-selected", i === index));
    rows2.forEach((row) => row.root.toggleAttribute("data-selected", row.id === selectedId));
  };
  let gizmoRowId;
  let gizmo;
  let pressedSwatchRowId;
  const pickerOpen = (row) => row.root.querySelector(".dialkit-color-control")?.hasAttribute("data-open") ?? false;
  const openRowPicker = (row) => row.root.querySelector(".dialkit-color-swatch")?.click();
  const gizmoZIndex = () => {
    let highest = Number.NaN;
    for (let el = host; el; el = el.parentElement) {
      const z = Number.parseInt(getComputedStyle(el).zIndex, 10);
      if (Number.isFinite(z)) highest = Number.isFinite(highest) ? Math.max(highest, z) : z;
    }
    return Number.isFinite(highest) ? highest - 1 : 9998;
  };
  let gizmoZ;
  const gizmoProps = () => ({ gradient: value.gradient, selected: selectedIndex(), themeSource: getDialKitPortalRoot(host), zIndex: gizmoZ ?? (gizmoZ = gizmoZIndex()) });
  const ensureGizmo = () => {
    if (gizmo || gizmoRowId === void 0 || value.mode !== "gradient") return;
    const target = getBackgroundHost().gizmoTarget?.();
    if (!target) return;
    gizmo = mountGradientGizmo(target, gizmoProps(), {
      onHandles: (handles2) => setGradient({ ...value.gradient, handles: handles2 }),
      onSelect: (index) => {
        select(ids[index]);
        render();
        followSelection();
      },
      onStopMove: (index, at) => updateStop(ids[index], { at }),
      onStopAdd: (at) => {
        addStop(at);
        followSelection();
      }
    });
  };
  const enterGizmo = (rowId) => {
    if (gizmoRowId === void 0) gizmoZ = gizmoZIndex();
    gizmoRowId = rowId;
    select(rowId);
    root.dataset.gizmo = "true";
    document.addEventListener("keydown", gizmoEscape);
    document.addEventListener("pointerdown", gizmoPressElsewhere, true);
    ensureGizmo();
    gizmo?.update(gizmoProps());
  };
  const exitGizmo = () => {
    gizmoRowId = void 0;
    gizmoZ = void 0;
    delete root.dataset.gizmo;
    document.removeEventListener("keydown", gizmoEscape);
    document.removeEventListener("pointerdown", gizmoPressElsewhere, true);
    gizmo?.destroy();
    gizmo = void 0;
  };
  const closeGizmo = () => {
    const row = gizmoRowId === void 0 ? void 0 : rows2.get(gizmoRowId);
    if (row && pickerOpen(row)) row.color.close();
    else exitGizmo();
  };
  function gizmoEscape(event) {
    if (event.key !== "Escape" || event.defaultPrevented || gizmoRowId === void 0 || shapeMenu) return;
    closeGizmo();
  }
  function gizmoPressElsewhere(event) {
    if (gizmoRowId === void 0) return;
    const target = event.target;
    const inside = gradientPane.contains(target) || !!gizmo?.element.contains(target) || !!shapeMenu?.contains(target) || [...document.querySelectorAll(".dialkit-color-popover")].some((popover) => popover.contains(target));
    if (!inside) closeGizmo();
  }
  function followSelection() {
    if (gizmoRowId === void 0 || selectedId === gizmoRowId) return;
    const next = rows2.get(selectedId);
    if (!next) return;
    const previous = rows2.get(gizmoRowId);
    gizmoRowId = next.id;
    if (previous && pickerOpen(previous)) previous.color.close();
    if (pressedSwatchRowId !== next.id && !pickerOpen(next)) openRowPicker(next);
  }
  const pickerWatch = new MutationObserver((records) => {
    for (const record of records) {
      const picker = record.target;
      const row = [...rows2.values()].find((r) => r.root.contains(picker));
      if (!row) continue;
      if (picker.hasAttribute("data-open")) enterGizmo(row.id);
      else if (row.id === gizmoRowId) exitGizmo();
    }
  });
  gradientPane.addEventListener("pointerdown", (event) => {
    const target = event.target;
    const swatchRow = target.closest(".dialkit-color-swatch") ? target.closest(".dialkit-background-stop") : null;
    pressedSwatchRowId = swatchRow ? [...rows2.values()].find((row) => row.root === swatchRow)?.id : void 0;
    if (pressedSwatchRowId !== void 0) setTimeout(() => {
      pressedSwatchRowId = void 0;
    }, 0);
    if (gizmoRowId !== void 0) {
      event.stopPropagation();
      followSelection();
    }
  });
  gradientPane.addEventListener("focusin", (event) => {
    if (gizmoRowId !== void 0) event.stopPropagation();
  });
  const saved = savedSwatches({
    noun: "gradient",
    label: "Saved gradients",
    hints: { save: BG_HINTS.save, use: BG_HINTS.saved, remove: BG_HINTS.savedDelete },
    hint: (part, text) => {
      if (text) hint(part, text);
    },
    list: () => (hasBackgroundHost() ? getSavedGradients() : DialStore.getSavedGradients(props.panelId)).map(({ id, gradient }) => ({ id, value: gradient })),
    fill: backgroundGradientCss,
    isCurrent: (gradient) => sameGradient(gradient, value.gradient),
    use: (gradient) => emit({ ...value, mode: "gradient", gradient: cloneGradient(gradient) }),
    save: () => {
      if (!hasBackgroundHost()) return () => {
        DialStore.saveGradient(props.panelId, value.gradient);
      };
      const save = getBackgroundHost().saveGradient;
      return save && (async () => {
        const entry = await save(cloneGradient(value.gradient));
        if (entry && typeof entry.id === "string" && !getSavedGradients().some(({ id }) => id === entry.id)) {
          setSavedGradients([...getSavedGradients(), entry]);
        }
      });
    },
    remove: () => {
      if (!hasBackgroundHost()) return (id) => DialStore.deleteGradient(props.panelId, id);
      const remove = getBackgroundHost().deleteGradient;
      return remove && (async (id) => {
        await remove(id);
        if (getSavedGradients().some((entry) => entry.id === id)) setSavedGradients(getSavedGradients().filter((entry) => entry.id !== id));
      });
    },
    render: () => render()
  });
  gradientPane.append(...saved.parts);
  const onStore = () => {
    if (saved.isStale()) render();
  };
  let unsubscribe = DialStore.subscribe(props.panelId, onStore);
  const unsubscribeHost = subscribeBackgroundHost(() => render());
  const mediaPane = element10("div", "dialkit-background-pane dialkit-background-media");
  const fileInput = element10("input", "dialkit-background-file");
  fileInput.type = "file";
  fileInput.accept = "image/*,video/*";
  fileInput.hidden = true;
  const drop = element10("button", "dialkit-background-drop");
  const dropText = element10("span", "");
  drop.append(icon3(ICON_UPLOAD), dropText);
  hint(drop, BG_HINTS.drop);
  const preview2 = element10("button", "dialkit-background-media-preview");
  preview2.setAttribute("aria-label", "Media options");
  preview2.setAttribute("aria-haspopup", "dialog");
  preview2.setAttribute("aria-expanded", "false");
  const frame = element10("span", "dialkit-background-media-frame");
  hint(preview2, BG_HINTS.preview);
  const badge = element10("span", "dialkit-background-media-badge");
  badge.setAttribute("aria-hidden", "true");
  preview2.append(frame, badge);
  const actions = element10("div", "dialkit-background-media-actions");
  const replaceButton = element10("button", "dialkit-button", "Replace");
  const removeButton = element10("button", "dialkit-button", "Remove");
  actions.append(replaceButton, removeButton);
  const status = element10("div", "dialkit-background-status");
  status.setAttribute("role", "status");
  mediaPane.append(drop, preview2, actions, status, fileInput);
  let loading = false;
  let request = 0;
  let shownMedia = "";
  const setStatus = (text) => {
    status.textContent = text;
    status.hidden = !text;
  };
  const readFile = (file) => new Promise((resolve, reject) => {
    if (file.size > MAX_FILE_SIZE2) {
      reject(new Error("Choose a file smaller than 10 MB."));
      return;
    }
    const reader = new FileReader();
    reader.addEventListener("load", () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error()));
    reader.addEventListener("error", () => reject(new Error()));
    reader.readAsDataURL(file);
  });
  const uploader = () => backgroundUploader(props.upload, readFile);
  const acceptFile = async (file) => {
    const upload = uploader();
    if (!file || loading || !upload) return;
    const kind = file.type.startsWith("video/") ? "video" : file.type.startsWith("image/") ? "image" : void 0;
    if (!kind) {
      setStatus("Choose an image or a video file.");
      return;
    }
    const current2 = ++request;
    loading = true;
    setStatus("");
    render();
    try {
      const media = await upload(file, kind);
      if (current2 !== request) return;
      loading = false;
      emit({ ...value, media });
    } catch (error) {
      if (current2 !== request) return;
      setStatus(error instanceof Error && error.message ? error.message : "This file could not be opened. Try another one.");
    } finally {
      if (current2 === request && !destroyed) {
        loading = false;
        render();
      }
    }
  };
  const chooseFile = () => {
    if (!loading && uploader()) fileInput.click();
  };
  drop.addEventListener("click", chooseFile);
  replaceButton.addEventListener("click", chooseFile);
  removeButton.addEventListener("click", () => {
    closeOptions();
    emit({ ...value, media: null });
    drop.focus({ preventScroll: true });
  });
  fileInput.addEventListener("change", () => {
    const file = fileInput.files?.[0];
    fileInput.value = "";
    void acceptFile(file);
  });
  mediaPane.addEventListener("dragover", (event) => {
    if (!event.dataTransfer?.types.includes("Files") || !uploader()) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
    mediaPane.dataset.dragging = "true";
  });
  mediaPane.addEventListener("dragleave", (event) => {
    if (!mediaPane.contains(event.relatedTarget)) delete mediaPane.dataset.dragging;
  });
  mediaPane.addEventListener("drop", (event) => {
    event.preventDefault();
    delete mediaPane.dataset.dragging;
    void acceptFile(event.dataTransfer?.files[0]);
  });
  let mediaElement;
  let sourceRatio;
  const renderMedia = () => {
    const media = value.media;
    const url = media ? getBackgroundHost().mediaUrl?.(media) ?? media.src : "";
    const key = media ? `${media.kind}:${media.src}:${url}` : "";
    if (key !== shownMedia) {
      shownMedia = key;
      sourceRatio = void 0;
      mediaElement?.remove();
      mediaElement = void 0;
      const measured = (width2, height3) => {
        if (shownMedia !== key || !width2 || !height3) return;
        sourceRatio = width2 / height3;
        renderMedia();
      };
      if (media && !url) {
        mediaElement = element10("span", "dialkit-background-media-key", media.src);
      } else if (media?.kind === "video") {
        const video = mediaElement = element10("video", "dialkit-background-media-element");
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.autoplay = true;
        video.addEventListener("loadedmetadata", () => measured(video.videoWidth, video.videoHeight));
        video.src = url;
      } else if (media) {
        mediaElement = element10("span", "dialkit-background-media-element");
        const image = new Image();
        image.addEventListener("load", () => measured(image.naturalWidth, image.naturalHeight));
        image.src = url;
      }
      if (mediaElement) frame.append(mediaElement);
    }
    if (!media || !mediaElement) return;
    const { ratio } = value.mediaDisplay;
    const [w, h] = ratio === "source" ? [sourceRatio ?? 16 / 9, 1] : ratio.split(":").map(Number);
    const box = preview2.clientWidth / preview2.clientHeight || 16 / 9;
    const width = Math.min(1, w / h / box) * 100;
    const height2 = Math.min(1, box / (w / h)) * 100;
    Object.assign(frame.style, { width: `${width}%`, height: `${height2}%`, left: `${(100 - width) / 2}%`, top: `${(100 - height2) / 2}%` });
    mediaElement.removeAttribute("style");
    if (!url) return;
    for (const [property, css] of Object.entries(backgroundMediaCss({ ...media, src: url }, value.mediaDisplay))) mediaElement.style.setProperty(property, css);
  };
  const setDisplay = (patch) => emit({ ...value, mediaDisplay: { ...value.mediaDisplay, ...patch } });
  let popup;
  let stopOptions;
  let syncOptions = () => {
  };
  const outside = (event) => {
    if (!popup?.contains(event.target) && !preview2.contains(event.target)) closeOptions();
  };
  function closeOptions(restoreFocus = false) {
    stopOptions?.();
    stopOptions = void 0;
    popup?.remove();
    popup = void 0;
    syncOptions = () => {
    };
    delete preview2.dataset.open;
    preview2.setAttribute("aria-expanded", "false");
    document.removeEventListener("pointerdown", outside);
    document.removeEventListener("focusin", outside);
    if (restoreFocus) preview2.focus({ preventScroll: true });
  }
  const openOptions = (event) => {
    if (popup) {
      closeOptions();
      return;
    }
    const portal = getDialKitPortalRoot(host) ?? host;
    const shell = popup = element10("div", "dialkit-background-popover");
    shell.style.position = "fixed";
    shell.tabIndex = -1;
    shell.setAttribute("role", "dialog");
    shell.setAttribute("aria-label", `${props.label} media options`);
    const section = (title, control) => {
      const wrap = element10("div", "dialkit-background-popover-section");
      wrap.append(element10("div", "dialkit-background-popover-label", title), control);
      shell.append(wrap);
      return wrap;
    };
    const fits = segmentedControl("dialkit-background-fits", "Sizing", MEDIA_FITS.map((fit) => ({ value: fit, label: FIT_LABELS[fit] })), (fit) => setDisplay({ fit }));
    fits.buttons.forEach((button2, i) => hint(button2, BG_HINTS.fit[MEDIA_FITS[i]]));
    hint(section("Sizing", fits.root), BG_HINTS.sizing);
    const tileSizeWrap = element10("div", "dialkit-background-tile-size");
    const tileSizeProps = () => ({
      label: "Tile Size",
      unit: "%",
      min: Math.round(MEDIA_TILE_SIZE.min * 100),
      max: Math.round(MEDIA_TILE_SIZE.max * 100),
      step: Math.round(MEDIA_TILE_SIZE.step * 100),
      value: Math.round(value.mediaDisplay.tileSize * 100),
      seekOnPress: true,
      hint: BG_HINTS.tileSize,
      onChange: (size) => setDisplay({ tileSize: size / 100 })
    });
    const tileSize = mountSlider(tileSizeWrap, tileSizeProps());
    shell.append(tileSizeWrap);
    const tileSizeRow = revealRow(tileSizeWrap);
    const ratios = segmentedControl("dialkit-background-ratios", "Ratio", MEDIA_RATIOS.map((ratio) => ratio === "source" ? { value: ratio, label: "Source", icon: icon3(ICON_SOURCE) } : { value: ratio, label: ratio }), (ratio) => setDisplay({ ratio }));
    ratios.buttons.forEach((button2, i) => hint(button2, BG_HINTS.ratio(MEDIA_RATIOS[i])));
    hint(section("Ratio", ratios.root), BG_HINTS.ratioSection);
    const zoomProps = () => ({ label: "Zoom", unit: "\xD7", ...MEDIA_ZOOM, value: value.mediaDisplay.zoom, seekOnPress: true, hint: BG_HINTS.zoom, onChange: (zoom2) => setDisplay({ zoom: zoom2 }) });
    const zoom = mountSlider(shell, zoomProps());
    const grid = element10("div", "dialkit-background-position");
    grid.setAttribute("role", "radiogroup");
    grid.setAttribute("aria-label", "Pin");
    const pill = element10("span", "dialkit-background-position-pill");
    pill.setAttribute("aria-hidden", "true");
    grid.append(pill);
    const cells = ROWS2.flatMap((y, row) => COLUMNS2.map((x, column) => {
      const cell = element10("button", "dialkit-background-position-cell");
      cell.setAttribute("role", "radio");
      cell.setAttribute("aria-label", `${ROW_NAMES[row]}, ${COLUMN_NAMES[column]}`);
      cell.append(element10("span", "dialkit-background-position-dot"));
      cell.addEventListener("click", () => setDisplay({ position: { x, y } }));
      grid.append(cell);
      return cell;
    }));
    grid.addEventListener("keydown", (event2) => {
      const move = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event2.key];
      if (!move || event2.altKey || event2.metaKey || event2.ctrlKey) return;
      event2.preventDefault();
      event2.stopPropagation();
      const { x, y } = value.mediaDisplay.position;
      const column = clamp(COLUMNS2.indexOf(x) + move[0], 0, 2);
      const row = clamp(ROWS2.indexOf(y) + move[1], 0, 2);
      setDisplay({ position: { x: COLUMNS2[column], y: ROWS2[row] } });
      cells[row * 3 + column].focus({ preventScroll: true });
    });
    hint(section("Pin", grid), BG_HINTS.pin);
    syncOptions = () => {
      const display = value.mediaDisplay;
      fits.set(display.fit);
      tileSizeRow.set(display.fit === "tile");
      tileSize.update(tileSizeProps());
      ratios.set(display.ratio);
      zoom.update(zoomProps());
      const picked = ROWS2.indexOf(display.position.y) * 3 + COLUMNS2.indexOf(display.position.x);
      pill.style.transform = `translate(${picked % 3 * 100}%, ${Math.floor(picked / 3) * 100}%)`;
      cells.forEach((cell, i) => {
        cell.setAttribute("aria-checked", String(i === picked));
        cell.tabIndex = i === picked ? 0 : -1;
      });
    };
    shell.addEventListener("keydown", (event2) => {
      if (event2.key === "Escape") {
        event2.preventDefault();
        event2.stopPropagation();
        closeOptions(true);
        return;
      }
      if (event2.key === "Tab") {
        const stops = Array.from(shell.querySelectorAll('button, input, [tabindex="0"]')).filter((el) => el.tabIndex >= 0 && el.getClientRects().length > 0);
        if (event2.shiftKey && document.activeElement === stops[0] || !event2.shiftKey && document.activeElement === stops[stops.length - 1]) {
          event2.preventDefault();
          closeOptions(true);
          return;
        }
      }
      if (!isHintKey(event2)) event2.stopPropagation();
    });
    portal.append(shell);
    syncOptions();
    const stopPosition = observeDropdownPosition(preview2, () => {
      if (!popup) return;
      if (!host.isConnected || !preview2.getClientRects().length) {
        closeOptions();
        return;
      }
      const scale = preview2.getBoundingClientRect().width / preview2.offsetWidth || 1;
      const p = getDropdownPosition(preview2, portal, { dropdownHeight: popup.scrollHeight + 2, width: 280, maxHeight: 480, preferSide: true, fixed: true, gap: 8, scale });
      Object.assign(popup.style, { width: `${p.width / scale}px`, maxHeight: `${p.maxHeight / scale}px`, scale: scale === 1 ? "" : String(scale), transformOrigin: p.above ? "bottom" : "top" });
      const width = popup.offsetWidth;
      const height2 = popup.offsetHeight;
      Object.assign(popup.style, { left: `${p.left - width * (1 - scale) / 2}px`, top: `${p.top - (p.above ? height2 * (1 - scale) : 0)}px` });
    }, () => popup);
    stopOptions = () => {
      stopPosition();
      tileSizeRow.cancel();
      tileSize.destroy();
      zoom.destroy();
      fits.disconnect();
      ratios.disconnect();
    };
    preview2.dataset.open = "true";
    preview2.setAttribute("aria-expanded", "true");
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    if (event.detail > 0) shell.focus({ preventScroll: true });
    else shell.querySelector('.dialkit-background-fits [data-active="true"]')?.focus({ preventScroll: true });
  };
  preview2.addEventListener("click", openOptions);
  root.append(solidPane, gradientPane, mediaPane);
  host.append(root);
  const panes = { solid: solidPane, gradient: gradientPane, media: mediaPane };
  let shownMode;
  let height;
  let paneFade;
  const blocks = () => [...Object.values(panes).flatMap((pane) => [...pane.children]).filter((el) => el !== stopList), ...[...rows2.values()].map((row) => row.root)];
  const topIn = (el) => {
    let top = 0;
    let node = el;
    while (node instanceof HTMLElement && node !== root) {
      top += node.offsetTop;
      node = node.offsetParent;
    }
    return top;
  };
  const measure = () => {
    if (!shownMode || !root.getClientRects().length) return;
    const tops = /* @__PURE__ */ new Map();
    for (const el of blocks()) if (el.getClientRects().length) tops.set(el, topIn(el));
    return { height: root.offsetHeight, mode: shownMode, tops };
  };
  function stopSlide(el) {
    slides.get(el)?.animation.cancel();
    slides.delete(el);
  }
  const slide = (el, from) => {
    const to = topIn(el);
    const running = slides.get(el);
    if (running?.to === to && running.animation.playState === "running") return;
    stopSlide(el);
    const offset = from - to;
    if (Math.abs(offset) < 0.5) return;
    const animation = layoutSpring(el, (p) => ({ transform: `translateY(${offset * (1 - p)}px)` }));
    if (!animation) return;
    slides.set(el, { animation, to });
    if (!el.classList.contains("dialkit-background-stop")) return;
    el.dataset.moving = "true";
    const settle = () => {
      const now2 = slides.get(el)?.animation;
      if (!now2 || now2 === animation || now2.playState !== "running") delete el.dataset.moving;
    };
    animation.addEventListener("finish", settle);
    animation.addEventListener("cancel", settle);
  };
  const springHeight = (from) => {
    const pane = panes[value.mode];
    const to = pane.offsetTop + pane.offsetHeight;
    if (height?.to === to && height.animation.playState === "running") return;
    height?.animation.cancel();
    height = void 0;
    delete root.dataset.resizing;
    if (Math.abs(from - to) < 0.5) return;
    const animation = layoutSpring(root, (p) => ({ height: `${from + (to - from) * p}px` }));
    if (!animation) return;
    root.dataset.resizing = "true";
    height = { animation, to };
    animation.onfinish = () => {
      if (height?.animation !== animation) return;
      height = void 0;
      delete root.dataset.resizing;
    };
  };
  const animateLayout = (before, entering) => {
    if (value.mode !== before.mode) {
      paneFade?.cancel();
      paneFade = layoutSpring(panes[value.mode], (p) => ({ opacity: String(clamp(p, 0, 1)) }), 0);
    } else {
      if (!rowDrag) for (const el of blocks()) {
        const from = before.tops.get(el);
        if (from !== void 0 && el.getClientRects().length) slide(el, from);
      }
      for (const row of entering) {
        const animation = layoutSpring(row.root, (p) => ({ opacity: String(clamp(p, 0, 1)), transform: `scale(${0.96 + 0.04 * clamp(p, 0, 1)})` }));
        if (animation) slides.set(row.root, { animation, to: topIn(row.root) });
      }
    }
    springHeight(before.height);
  };
  function render() {
    if (destroyed) return;
    const before = measure();
    modes.root.setAttribute("aria-label", `${props.label} type`);
    modes.set(value.mode);
    solidPane.hidden = value.mode !== "solid";
    gradientPane.hidden = value.mode !== "gradient";
    mediaPane.hidden = value.mode !== "media";
    if (value.mode !== "gradient") closeShapeMenu();
    if (value.mode !== "media" || !value.media) closeOptions();
    solid.update(solidProps());
    const stops = value.gradient.stops;
    reconcileIds();
    shapeValue.textContent = SHAPE_LABELS[value.gradient.shape];
    shapeMenu?.querySelectorAll(".dialkit-select-option").forEach((option, i) => {
      option.dataset.selected = String(GRADIENT_SHAPES[i] === value.gradient.shape);
    });
    if (!gradientPane.hidden) paintTrack();
    if (handles.length !== stops.length) buildHandles();
    handles.forEach((handle, i) => {
      const stop2 = stops[i];
      handle.style.setProperty("--dial-stop-at", `${stop2.at}%`);
      handle.style.setProperty("--dial-color", stop2.color);
      stems[i].style.setProperty("--dial-stop-at", `${stop2.at}%`);
      handle.setAttribute("aria-label", `Stop ${i + 1}`);
      handle.setAttribute("aria-valuenow", String(stop2.at));
      handle.setAttribute("aria-valuetext", `${stop2.at}%, ${stop2.color}`);
      handle.toggleAttribute("data-off", drag?.off === true && ids[i] === drag.id);
    });
    bar.toggleAttribute("data-full", stops.length >= MAX_GRADIENT_STOPS);
    const entering = syncRows(before);
    ids.forEach((id, i) => {
      const row = rows2.get(id);
      row.position.input.setAttribute("aria-label", `Stop ${i + 1} position`);
      row.position.sync();
      row.grip.setAttribute("aria-label", `Reorder stop ${i + 1}`);
      row.color.update({ label: `Stop ${i + 1}`, value: stops[i].color, onChange: (next) => updateStop(id, { color: next }) });
      row.opacity.input.setAttribute("aria-label", `Stop ${i + 1} opacity`);
      row.opacity.sync();
      row.remove.disabled = stops.length <= MIN_GRADIENT_STOPS;
      row.remove.setAttribute("aria-label", `Remove stop ${i + 1}`);
    });
    renderSelection();
    if (gizmoRowId !== void 0 && !rows2.has(gizmoRowId)) exitGizmo();
    if (gizmoRowId !== void 0 && value.mode !== "gradient") closeGizmo();
    if (gizmoRowId !== void 0) {
      ensureGizmo();
      gizmo?.update(gizmoProps());
    }
    addButton.disabled = stops.length >= MAX_GRADIENT_STOPS;
    saved.sync();
    const media = value.media;
    const canUpload = !!uploader();
    drop.hidden = !!media;
    drop.disabled = loading || !canUpload;
    drop.toggleAttribute("data-unavailable", !canUpload);
    dropText.textContent = !canUpload ? "Uploads are not available here." : loading ? "Loading\u2026" : "Upload or drop an image or a video";
    preview2.hidden = actions.hidden = !media;
    replaceButton.disabled = loading || !canUpload;
    removeButton.disabled = loading;
    renderMedia();
    const display = value.mediaDisplay;
    const fit = display.fit === "tile" ? `Tile ${Math.round(display.tileSize * 100)}%` : FIT_LABELS[display.fit];
    badge.textContent = `${fit} \xB7 ${display.ratio === "source" ? "Source" : display.ratio} \xB7 ${display.zoom}\xD7`;
    if (!status.textContent) status.hidden = true;
    syncOptions();
    if (before) animateLayout(before, entering);
    shownMode = value.mode;
  }
  render();
  return {
    update(next) {
      if (next.panelId !== props.panelId) {
        unsubscribe();
        unsubscribe = DialStore.subscribe(next.panelId, onStore);
      }
      props = next;
      const incoming = normalizeBackgroundValue(next.value);
      if (!sameBackgroundValue(incoming, value)) {
        endDrag();
        finishRowDrag();
        value = incoming;
      }
      render();
    },
    destroy() {
      destroyed = true;
      request++;
      unsubscribe();
      unsubscribeHost();
      pickerWatch.disconnect();
      exitGizmo();
      resize?.disconnect();
      endDrag();
      closeShapeMenu();
      closeOptions();
      modes.disconnect();
      slides.forEach(({ animation }) => animation.cancel());
      height?.animation.cancel();
      paneFade?.cancel();
      solid.destroy();
      rows2.forEach((row) => row.color.destroy());
      leaving.forEach((fade, row) => {
        fade.cancel();
        dropRow(row);
      });
      hints.destroy();
      root.remove();
    }
  };
}

// src/components/BackgroundControl.tsx
var import_jsx_runtime22 = require("react/jsx-runtime");
function BackgroundControl(props) {
  const host = (0, import_react27.useRef)(null);
  const control = (0, import_react27.useRef)();
  const latest = (0, import_react27.useRef)(props);
  latest.current = props;
  (0, import_react27.useEffect)(() => {
    control.current = mountBackgroundControl(host.current, latest.current);
    return () => control.current?.destroy();
  }, []);
  (0, import_react27.useEffect)(() => {
    control.current?.update(props);
  });
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { ref: host, className: "dialkit-background-host" });
}

// src/components/LayerListControl.tsx
var import_react28 = require("react");

// src/layer-list-control.ts
var LAYER_HINTS = {
  add: "Adds a new layer.",
  row: "Click to select this layer. Drag to change which layer draws on top.",
  hidden: "Hidden with its eye.",
  show: "Shows this layer again.",
  hide: "Hides this layer everywhere.",
  duplicate: "Makes a copy of this layer.",
  delete: "Deletes this layer."
};
var DRAG_LIFT_PX = 4;
var ROW_DRAG_EXCLUDE = "button";
var clamp3 = (n, min, max) => Math.min(max, Math.max(min, n));
var reducedMotion = () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
function mountLayerListControl(host, initial) {
  let props = initial;
  let value = normalizeLayersValue(props.value);
  const root = element9("div", "dialkit-layers");
  const add = element9("button", "dialkit-layers-add");
  const list = element9("div", "dialkit-layers-list");
  list.setAttribute("role", "listbox");
  const empty = element9("div", "dialkit-layers-empty");
  root.append(add, list, empty);
  host.append(root);
  const unhint = (part) => setHint(part, void 0);
  add.addEventListener("click", () => {
    if (!props.addDisabled) props.onAction("add");
  });
  setHint(add, LAYER_HINTS.add);
  const emit = (next) => {
    if (sameLayersValue(next, value)) return;
    value = next;
    render();
    props.onChange(next);
  };
  const select = (id) => emit({ items: value.items, selected: id });
  const indexOf = (id) => value.items.findIndex((item) => item.id === id);
  const rowById = /* @__PURE__ */ new Map();
  let rowDrag;
  let suppressClick = false;
  const paintRowDrag = () => {
    if (!rowDrag) return;
    const { id, from, to, offset, step, settling } = rowDrag;
    value.items.forEach((item, k) => {
      const row = rowById.get(item.id);
      if (!row) return;
      const shift = item.id === id ? settling ? (to - from) * step : offset : from < to && k > from && k <= to ? -step : to < from && k >= to && k < from ? step : 0;
      row.root.style.transform = shift ? `translateY(${shift}px)` : "";
    });
  };
  const clearRowDrag = () => {
    delete list.dataset.dragging;
    delete list.dataset.settling;
    rowById.forEach((row) => {
      row.root.style.transform = "";
      delete row.root.dataset.dragging;
    });
  };
  const finishRowDrag = () => {
    const drag = rowDrag;
    if (!drag) return;
    rowDrag = void 0;
    clearRowDrag();
    if (drag.to !== drag.from) emit(moveLayer(value, drag.from, drag.to));
    else render();
  };
  const cancelRowDrag = () => {
    const drag = rowDrag;
    if (!drag) return;
    rowDrag = void 0;
    clearRowDrag();
    const held = rowById.get(drag.id)?.root;
    if (held?.hasPointerCapture(drag.pointerId)) held.releasePointerCapture(drag.pointerId);
  };
  const buildRow = (id) => {
    const rowRoot = element9("div", "dialkit-layer");
    rowRoot.setAttribute("role", "option");
    const name = element9("span", "dialkit-layer-name");
    const actions = element9("div", "dialkit-layer-actions");
    const iconButton2 = (className) => {
      const b = element9("button", `dialkit-layer-button ${className}`);
      b.tabIndex = -1;
      return b;
    };
    const eye = iconButton2("dialkit-layer-eye");
    const duplicate = iconButton2("dialkit-layer-duplicate");
    duplicate.append(icon2(ICON_COPY));
    duplicate.setAttribute("aria-label", "Duplicate");
    const remove = iconButton2("dialkit-layer-delete");
    remove.append(icon2(ICON_CLOSE));
    remove.setAttribute("aria-label", "Delete");
    actions.append(eye, duplicate, remove);
    rowRoot.append(name, actions);
    const row = { id, root: rowRoot, name, eye, duplicate, remove };
    setHint(duplicate, LAYER_HINTS.duplicate);
    setHint(remove, LAYER_HINTS.delete);
    eye.addEventListener("click", (event) => {
      event.stopPropagation();
      const at = indexOf(id);
      if (at === -1) return;
      const items = value.items.slice();
      const it = items[at];
      items[at] = it.hidden ? { id: it.id, label: it.label, ...it.offCanvas ? { offCanvas: it.offCanvas } : {} } : { ...it, hidden: true };
      emit({ items, selected: value.selected });
    });
    duplicate.addEventListener("click", (event) => {
      event.stopPropagation();
      props.onAction("duplicate", id);
    });
    remove.addEventListener("click", (event) => {
      event.stopPropagation();
      props.onAction("delete", id);
    });
    rowRoot.addEventListener("click", (event) => {
      if (suppressClick) {
        suppressClick = false;
        return;
      }
      if (event.target.closest(ROW_DRAG_EXCLUDE)) return;
      select(id);
    });
    rowRoot.addEventListener("keydown", (event) => {
      const at = indexOf(id);
      if (at === -1) return;
      if (event.key === "ArrowUp" || event.key === "ArrowDown") {
        event.preventDefault();
        const to = at + (event.key === "ArrowUp" ? -1 : 1);
        if (to < 0 || to >= value.items.length) return;
        if (event.altKey) {
          if (rowDrag) return;
          emit(moveLayer(value, at, to));
          rowRoot.focus({ preventScroll: true });
        } else {
          const next = value.items[to];
          select(next.id);
          rowById.get(next.id)?.root.focus({ preventScroll: true });
        }
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        select(id);
      } else if (event.key === "Delete" || event.key === "Backspace") {
        event.preventDefault();
        props.onAction("delete", id);
      }
    });
    rowRoot.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || rowDrag) return;
      if (event.target.closest(ROW_DRAG_EXCLUDE)) return;
      const from = indexOf(id);
      if (from === -1) return;
      rowDrag = { id, pointerId: event.pointerId, startY: event.clientY, lifted: false, from, to: from, offset: 0, step: 0, settling: false };
      try {
        rowRoot.setPointerCapture(event.pointerId);
      } catch {
        rowDrag = void 0;
      }
    });
    rowRoot.addEventListener("pointermove", (event) => {
      const drag = rowDrag;
      if (!drag || drag.id !== id || drag.pointerId !== event.pointerId || drag.settling) return;
      const dy = event.clientY - drag.startY;
      if (!drag.lifted) {
        if (Math.abs(dy) <= DRAG_LIFT_PX) return;
        drag.lifted = true;
        const first = rowById.get(value.items[0]?.id ?? "")?.root.getBoundingClientRect();
        const second = rowById.get(value.items[1]?.id ?? "")?.root.getBoundingClientRect();
        drag.step = first && second ? second.top - first.top : first?.height ?? 36;
        list.dataset.dragging = "true";
        rowRoot.dataset.dragging = "true";
      }
      const n = value.items.length;
      drag.offset = clamp3(dy, -drag.from * drag.step, (n - 1 - drag.from) * drag.step);
      drag.to = clamp3(Math.round(drag.from + drag.offset / drag.step), 0, n - 1);
      paintRowDrag();
    });
    const release = (event) => {
      const drag = rowDrag;
      if (!drag || drag.id !== id || drag.pointerId !== event.pointerId || drag.settling) return;
      if (rowRoot.hasPointerCapture(event.pointerId)) rowRoot.releasePointerCapture(event.pointerId);
      if (!drag.lifted) {
        rowDrag = void 0;
        return;
      }
      suppressClick = event.type === "pointerup";
      drag.settling = true;
      list.dataset.settling = "true";
      paintRowDrag();
      if (reducedMotion() || drag.offset === (drag.to - drag.from) * drag.step) {
        finishRowDrag();
        return;
      }
      let timer = 0;
      const done = (e) => {
        if (e && (e.target !== rowRoot || e.propertyName !== "transform")) return;
        rowRoot.removeEventListener("transitionend", done);
        clearTimeout(timer);
        if (rowDrag === drag) finishRowDrag();
      };
      rowRoot.addEventListener("transitionend", done);
      timer = window.setTimeout(done, 400);
    };
    rowRoot.addEventListener("pointerup", release);
    rowRoot.addEventListener("pointercancel", release);
    rowRoot.addEventListener("lostpointercapture", release);
    return row;
  };
  const paintRow = (row) => {
    const it = value.items.find((item) => item.id === row.id);
    if (!it) return;
    const selected = value.selected === it.id;
    row.name.textContent = it.label;
    row.root.setAttribute("aria-selected", String(selected));
    row.root.toggleAttribute("data-selected", selected);
    row.root.toggleAttribute("data-hidden", !!it.hidden);
    row.root.toggleAttribute("data-on-canvas", !it.hidden && !it.offCanvas);
    row.eye.replaceChildren(icon2(it.hidden ? ICON_EYE_OFF : ICON_EYE));
    row.eye.setAttribute("aria-label", it.hidden ? "Show" : "Hide");
    row.eye.setAttribute("aria-pressed", String(!!it.hidden));
    setHint(row.root, it.hidden ? LAYER_HINTS.hidden : it.offCanvas ?? LAYER_HINTS.row);
    setHint(row.eye, it.hidden ? LAYER_HINTS.show : LAYER_HINTS.hide);
  };
  function render() {
    add.textContent = props.addLabel ?? "+ Add";
    add.disabled = !!props.addDisabled;
    list.setAttribute("aria-label", props.label);
    setHint(root, props.hint);
    empty.textContent = props.empty ?? "";
    empty.hidden = value.items.length > 0 || !props.empty;
    list.hidden = value.items.length === 0;
    const live = new Set(value.items.map((item) => item.id));
    for (const [id, row] of rowById) {
      if (live.has(id)) continue;
      [row.root, row.eye, row.duplicate, row.remove].forEach(unhint);
      row.root.remove();
      rowById.delete(id);
    }
    const active = document.activeElement;
    let previous = null;
    for (const item of value.items) {
      let row = rowById.get(item.id);
      if (!row) {
        row = buildRow(item.id);
        rowById.set(item.id, row);
      }
      paintRow(row);
      const next = previous ? previous.nextElementSibling : list.firstElementChild;
      if (next !== row.root) {
        if (previous) previous.after(row.root);
        else list.prepend(row.root);
      }
      previous = row.root;
    }
    if (active instanceof HTMLElement && active !== document.activeElement && active.isConnected && list.contains(active)) {
      active.focus({ preventScroll: true });
    }
    const focusId = value.selected ?? value.items[0]?.id;
    rowById.forEach((row, id) => {
      row.root.tabIndex = id === focusId ? 0 : -1;
    });
  }
  render();
  return {
    update(next) {
      props = next;
      const incoming = normalizeLayersValue(next.value);
      if (!sameLayersValue(incoming, value)) {
        const sameRows = incoming.items.length === value.items.length && incoming.items.every((item, i) => item.id === value.items[i]?.id);
        if (rowDrag && !sameRows) cancelRowDrag();
        value = incoming;
      }
      if (!rowDrag) render();
      else rowById.forEach(paintRow);
    },
    destroy() {
      cancelRowDrag();
      [root, add].forEach(unhint);
      rowById.forEach((row) => [row.root, row.eye, row.duplicate, row.remove].forEach(unhint));
      root.remove();
    }
  };
}

// src/components/LayerListControl.tsx
var import_jsx_runtime23 = require("react/jsx-runtime");
function LayerListControl(props) {
  const host = (0, import_react28.useRef)(null);
  const control = (0, import_react28.useRef)();
  const latest = (0, import_react28.useRef)(props);
  latest.current = props;
  (0, import_react28.useLayoutEffect)(() => {
    control.current = mountLayerListControl(host.current, latest.current);
    return () => control.current?.destroy();
  }, []);
  (0, import_react28.useEffect)(() => {
    control.current?.update(props);
  });
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { ref: host, className: "dialkit-layers-host" });
}

// src/components/PictureListControl.tsx
var import_react29 = require("react");

// src/store/PictureHost.ts
var STATE_KEY3 = /* @__PURE__ */ Symbol.for("dialkit.pictureHost");
function state3() {
  const scope = globalThis;
  let current2 = scope[STATE_KEY3];
  if (!current2) {
    current2 = { host: {}, listeners: /* @__PURE__ */ new Set(), family: void 0, familyListeners: /* @__PURE__ */ new Set(), activeFamily: null, activeFamilyListeners: /* @__PURE__ */ new Set() };
    scope[STATE_KEY3] = current2;
  }
  return current2;
}
function setPictureHost(host) {
  const current2 = state3();
  current2.host = { ...host };
  current2.listeners.forEach((listener) => listener());
}
function getPictureHost() {
  return state3().host;
}
function subscribePictureHost(listener) {
  const listeners = state3().listeners;
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
function showPictureFamily(id) {
  const current2 = state3();
  current2.family = id;
  current2.familyListeners.forEach((listener) => listener());
}
function getShownPictureFamily() {
  return state3().family;
}
function rememberPictureFamily(id) {
  state3().family = id;
}
function forgetPictureFamily() {
  state3().family = void 0;
}
function subscribePictureFamily(listener) {
  const listeners = state3().familyListeners;
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
function setActivePictureFamily(id) {
  const current2 = state3();
  if (current2.activeFamily === id) return;
  current2.activeFamily = id;
  current2.activeFamilyListeners.forEach((listener) => listener());
}
function getActivePictureFamily() {
  return state3().activeFamily;
}
function subscribeActivePictureFamily(listener) {
  const listeners = state3().activeFamilyListeners;
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// src/picture-list-control.ts
var instances = 0;
var chevronAngle = (open) => open ? 180 : 0;
function place2(parent, node, previous) {
  const next = previous ? previous.nextElementSibling : parent.firstElementChild;
  if (next === node) return;
  if (previous) previous.after(node);
  else parent.prepend(node);
}
function mountPictureListControl(host, initial) {
  let props = initial;
  let families = normalizePictureFamilies(props.families);
  let value = normalizePicturesValue(props.value);
  const knownFamily = (id) => families.some((family) => family.id === id) ? id : null;
  const left = getShownPictureFamily();
  let chosen = left === null || knownFamily(left ?? null) !== null;
  let open = chosen ? left ?? null : findPictureFamily(families, value) ?? knownFamily(getActivePictureFamily());
  const openFirst = () => {
    if (open === null && !chosen) open = findPictureFamily(families, value) ?? knownFamily(getActivePictureFamily());
  };
  let destroyed = false;
  const uid = `dialkit-pictures-${++instances}`;
  let bodies = 0;
  const root = element9("div", "dialkit-pictures");
  root.setAttribute("role", "group");
  host.append(root);
  const familyById = /* @__PURE__ */ new Map();
  const eachTile = (fn) => familyById.forEach((entry) => entry.tiles.forEach(fn));
  const attach = (tile) => {
    if (tile.attached) return;
    tile.attached = true;
    const hostAttach = getPictureHost().attach;
    if (!hostAttach) return;
    try {
      const cleanup = hostAttach(tile.id, { picture: tile.picture, tile: tile.root });
      if (typeof cleanup === "function") tile.cleanup = cleanup;
    } catch (error) {
      console.error(error);
    }
  };
  const detach = (tile) => {
    const cleanup = tile.cleanup;
    tile.cleanup = void 0;
    tile.attached = false;
    if (!cleanup) return;
    try {
      cleanup();
    } catch (error) {
      console.error(error);
    }
  };
  let attachQueued = false;
  const queueAttach = () => {
    if (attachQueued) return;
    attachQueued = true;
    queueMicrotask(() => {
      attachQueued = false;
      if (!destroyed) eachTile(attach);
    });
  };
  const unsubscribeHost = subscribePictureHost(() => {
    eachTile(detach);
    eachTile(attach);
  });
  const removeTile = (entry, tile) => {
    detach(tile);
    setHint(tile.root, void 0);
    tile.root.remove();
    entry.tiles.delete(tile.id);
  };
  const buildTile = (id) => {
    const tileRoot = element9("button", "dialkit-pictures-tile");
    const picture = element9("div", "dialkit-pictures-picture");
    const label = element9("span", "dialkit-pictures-label");
    tileRoot.append(picture, label);
    tileRoot.addEventListener("click", () => props.onPick(id));
    return { id, root: tileRoot, picture, label, attached: false };
  };
  const paintTile = (tile, item) => {
    const selected = value === item.id;
    setText(tile.label, item.label);
    setAttr(tile.root, "aria-label", item.label);
    setAttr(tile.root, "aria-pressed", String(selected));
    setFlag(tile.root, "data-active", selected);
    setHint(tile.root, item.hint);
  };
  const buildFamily = (id) => {
    const familyRoot = element9("div", "dialkit-pictures-family");
    const row = element9("button", "dialkit-pictures-row");
    const name = element9("span", "dialkit-pictures-name");
    const count = element9("span", "dialkit-pictures-count");
    count.setAttribute("aria-hidden", "true");
    const chevron = icon2(ICON_CHEVRON, "dialkit-pictures-chevron");
    row.append(name, count, chevron);
    const body = element9("div", "dialkit-pictures-body");
    const inner = element9("div", "dialkit-pictures-inner");
    const grid = element9("div", "dialkit-pictures-grid");
    const empty = element9("p", "dialkit-pictures-empty");
    const button2 = element9("button", "dialkit-pictures-button");
    button2.addEventListener("click", () => {
      const buttonId = families.find((family) => family.id === id)?.button?.id;
      if (buttonId !== void 0) props.onPick(buttonId);
    });
    inner.append(grid, empty, button2);
    body.append(inner);
    body.id = `${uid}-${++bodies}`;
    body.hidden = true;
    row.setAttribute("aria-controls", body.id);
    familyRoot.append(row, body);
    row.addEventListener("click", () => {
      chosen = true;
      open = open === id ? null : id;
      render();
    });
    return { root: familyRoot, row, name, count, chevron, body, inner, grid, empty, button: button2, tiles: /* @__PURE__ */ new Map() };
  };
  const renderBody = (entry, family) => {
    const items = family.items;
    const shown = new Set(items.map((item) => item.id));
    for (const tile of [...entry.tiles.values()]) if (!shown.has(tile.id)) removeTile(entry, tile);
    let newTiles = false;
    let previousTile = null;
    for (const item of items) {
      let tile = entry.tiles.get(item.id);
      if (!tile) {
        tile = buildTile(item.id);
        entry.tiles.set(item.id, tile);
        newTiles = true;
      }
      paintTile(tile, item);
      place2(entry.grid, tile.root, previousTile);
      previousTile = tile.root;
    }
    if (newTiles) queueAttach();
    entry.grid.hidden = items.length === 0;
    entry.empty.hidden = items.length > 0 || family.empty === void 0;
    setText(entry.empty, family.empty ?? "");
    entry.button.hidden = family.button === void 0;
    setText(entry.button, family.button?.label ?? "");
    setHint(entry.button, family.button?.hint);
  };
  const clearBody = (entry) => {
    for (const tile of [...entry.tiles.values()]) removeTile(entry, tile);
  };
  const setBodyOpen = (entry, spring) => {
    const isOpen = entry.shown === true;
    const animate2 = spring && root.getBoundingClientRect().width > 0;
    const from = entry.body.hidden ? 0 : entry.body.getBoundingClientRect().height;
    entry.animation?.cancel();
    entry.animation = void 0;
    entry.body.hidden = false;
    entry.body.inert = !isOpen;
    const to = isOpen ? entry.body.scrollHeight : 0;
    const finish = () => {
      if (isOpen || entry.shown) return;
      entry.body.hidden = true;
      entry.body.inert = false;
      clearBody(entry);
    };
    entry.animation = animate2 ? animateSpring(entry.body, (p) => ({ height: `${from + (to - from) * p}px`, overflow: "hidden" })) : void 0;
    if (entry.animation) entry.animation.onfinish = finish;
    else finish();
    entry.chevronAnimation?.cancel();
    entry.chevron.style.transform = `rotate(${chevronAngle(isOpen)}deg)`;
    if (animate2) {
      const start = chevronAngle(!isOpen);
      const end = chevronAngle(isOpen);
      entry.chevronAnimation = animateSpring(entry.chevron, (p) => ({ transform: `rotate(${start + (end - start) * p}deg)` }), 0.35, 0.15);
    }
  };
  function render() {
    setAttr(root, "aria-label", props.label);
    setHint(root, props.hint);
    if (open !== null && !families.some((family) => family.id === open)) open = null;
    if (open !== null || chosen) rememberPictureFamily(open);
    const live = new Set(families.map((family) => family.id));
    for (const [id, entry] of familyById) {
      if (live.has(id)) continue;
      entry.animation?.cancel();
      clearBody(entry);
      setHint(entry.row, void 0);
      setHint(entry.button, void 0);
      entry.root.remove();
      familyById.delete(id);
    }
    let previous = null;
    for (const family of families) {
      let entry = familyById.get(family.id);
      if (!entry) {
        entry = buildFamily(family.id);
        familyById.set(family.id, entry);
      }
      const isOpen = open === family.id;
      const count = family.items.length;
      setText(entry.name, family.label);
      setText(entry.count, String(count));
      setAttr(entry.row, "aria-label", `${family.label}, ${count} ${count === 1 ? "preset" : "presets"}`);
      setAttr(entry.row, "aria-expanded", String(isOpen));
      setFlag(entry.root, "data-open", isOpen);
      setFlag(entry.row, "data-active", getActivePictureFamily() === family.id);
      setHint(entry.row, family.hint);
      place2(root, entry.root, previous);
      previous = entry.root;
      if (isOpen || entry.tiles.size > 0) renderBody(entry, family);
      if (entry.shown !== isOpen) {
        const first = entry.shown === void 0;
        entry.shown = isOpen;
        setBodyOpen(entry, !first);
      }
    }
  }
  render();
  const unsubscribeFamily = subscribePictureFamily(() => {
    open = knownFamily(getShownPictureFamily() ?? null) ?? open;
    render();
  });
  const unsubscribeActiveFamily = subscribeActivePictureFamily(() => {
    openFirst();
    render();
  });
  return {
    update(next) {
      props = next;
      families = normalizePictureFamilies(next.families);
      value = normalizePicturesValue(next.value);
      openFirst();
      render();
    },
    destroy() {
      destroyed = true;
      unsubscribeHost();
      unsubscribeFamily();
      unsubscribeActiveFamily();
      familyById.forEach((entry) => {
        entry.animation?.cancel();
        entry.chevronAnimation?.cancel();
        clearBody(entry);
        setHint(entry.row, void 0);
        setHint(entry.button, void 0);
      });
      setHint(root, void 0);
      root.remove();
    }
  };
}

// src/components/PictureListControl.tsx
var import_jsx_runtime24 = require("react/jsx-runtime");
function PictureListControl(props) {
  const host = (0, import_react29.useRef)(null);
  const control = (0, import_react29.useRef)();
  const latest = (0, import_react29.useRef)(props);
  latest.current = props;
  (0, import_react29.useLayoutEffect)(() => {
    control.current = mountPictureListControl(host.current, latest.current);
    return () => control.current?.destroy();
  }, []);
  (0, import_react29.useEffect)(() => {
    control.current?.update(props);
  });
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { ref: host, className: "dialkit-pictures-host" });
}

// src/components/ControlRenderer.tsx
var import_jsx_runtime25 = require("react/jsx-runtime");
var lockTarget = (panelId, control) => ({ panelId, paths: [control.path], label: control.label });
var groupLock = (panelId, control) => ({
  panelId,
  paths: (control.children ?? []).map((child) => child.path),
  label: control.label
});
var LOCK_IN_HEADER = ["spring", "transition", "background"];
var NO_LOCK = ["action", "layers", "pictures"];
var hiddenControl = { opacity: 0, height: 0, marginBottom: "calc(var(--dial-row-gap) * -1)", overflowY: "clip" };
var shownControl = { opacity: 1, height: "auto", marginBottom: "calc(var(--dial-row-gap) * 0)", overflowY: "clip", transitionEnd: { overflowY: "visible" } };
function AnimatedControls({ controls, children }) {
  const [rows2, setRows] = (0, import_react30.useState)({ controls, rendered: controls });
  const mounted = (0, import_react30.useRef)(false);
  (0, import_react30.useEffect)(() => {
    mounted.current = true;
  }, []);
  if (rows2.controls !== controls) setRows({ controls, rendered: mergeControls(rows2.rendered, controls) });
  const present = new Set(controls.map((control) => control.path));
  const remove = (path) => setRows((current2) => ({
    ...current2,
    rendered: current2.rendered.filter((control) => control.path !== path || current2.controls.some((shown) => shown.path === path))
  }));
  return rows2.rendered.map((control) => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_react31.AnimatePresence, { initial: mounted.current, onExitComplete: () => remove(control.path), children: present.has(control.path) && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
    import_react31.motion.div,
    {
      className: "dialkit-control-wrapper",
      "data-holds": control.padGroup || control.trackball || control.row ? void 0 : heldBy(control),
      initial: hiddenControl,
      animate: shownControl,
      exit: hiddenControl,
      transition: { type: "spring", visualDuration: 0.25, bounce: 0.1 },
      children: children(control)
    },
    control.path
  ) }, control.path));
}
function loneTransition(rows2) {
  return rows2.length === 1 && rows2[0].type === "transition" ? rows2[0] : void 0;
}
function ControlRow({ panelId, control, values, transitionDuration, physicsSettleCap, bare, lock }) {
  const shortcutCtx = (0, import_react30.useContext)(ShortcutContext);
  const stored = useControlValue(values ? void 0 : panelId, control.path);
  const value = values ? values[control.path] : stored;
  const changed = useFolderChanged(panelId, control.reset ? control.path : void 0);
  const reset = control.reset ? { changed, onReset: () => DialStore.resetFolder(panelId, control.path, { source: "user" }) } : {};
  switch (control.type) {
    case "slider":
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        Slider,
        {
          label: control.label,
          hint: control.hint,
          value,
          onChange: (v) => DialStore.updateValue(panelId, control.path, v, { source: "user" }),
          min: control.min,
          max: control.max,
          step: control.step,
          resetTo: () => startNumber(panelId, control.path),
          unit: control.unit,
          shortcut: control.shortcut,
          shortcutActive: shortcutCtx.activePanelId === panelId && shortcutCtx.activePath === control.path
        },
        control.path
      );
    case "toggle":
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        Toggle,
        {
          label: control.label,
          hint: control.hint,
          checked: value,
          onChange: (v) => DialStore.updateValue(panelId, control.path, v, { source: "user" }),
          shortcut: control.shortcut,
          shortcutActive: shortcutCtx.activePanelId === panelId && shortcutCtx.activePath === control.path
        },
        control.path
      );
    case "spring":
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        SpringControl,
        {
          panelId,
          path: control.path,
          label: control.label,
          hint: control.hint,
          spring: value,
          onChange: (v) => DialStore.updateValue(panelId, control.path, v, { source: "user" }),
          lock,
          ...reset
        },
        control.path
      );
    case "transition":
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        TransitionControl,
        {
          panelId,
          path: control.path,
          label: control.label,
          hint: control.hint,
          value,
          onChange: (v) => DialStore.updateValue(panelId, control.path, v, { source: "user" }),
          durationControl: transitionDuration,
          physicsSettleCap,
          bare,
          lock,
          ...reset
        },
        control.path
      );
    case "text":
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        TextControl,
        {
          label: control.label,
          hint: control.hint,
          value,
          onChange: (v) => DialStore.updateValue(panelId, control.path, v, { source: "user" }),
          placeholder: control.placeholder
        },
        control.path
      );
    case "select":
      if (control.multiple) {
        return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
          SelectControl,
          {
            label: control.label,
            hint: control.hint,
            multiple: true,
            value: Array.isArray(value) ? value : [],
            options: control.options ?? [],
            onChange: (v) => DialStore.updateValue(panelId, control.path, v, { source: "user" }),
            display: control.display === "rows" ? "rows" : void 0
          },
          control.path
        );
      }
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        SelectControl,
        {
          label: control.label,
          hint: control.hint,
          value,
          options: control.options ?? [],
          onChange: (v) => DialStore.updateValue(panelId, control.path, v, { source: "user" }),
          display: control.display === "rows" ? void 0 : control.display,
          hideLabel: control.hideLabel,
          add: control.add ? { ...control.add, onClick: () => DialStore.triggerAction(panelId, `${control.path}.add`) } : void 0
        },
        control.path
      );
    case "color":
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        ColorControl,
        {
          label: control.label,
          hint: control.hint,
          value,
          onChange: (v) => DialStore.updateValue(panelId, control.path, v, { source: "user" })
        },
        control.path
      );
    case "image":
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        ImageControl,
        {
          options: control.options,
          label: control.label,
          hint: control.hint,
          value,
          onChange: (v) => DialStore.updateValue(panelId, control.path, v, { source: "user" })
        },
        control.path
      );
    case "pad":
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        DialPad,
        {
          label: control.label,
          hint: control.hint,
          value,
          x: control.pad?.x,
          y: control.pad?.y,
          labels: control.pad?.labels,
          mapping: control.pad?.mapping,
          hideLabel: control.pad?.hideLabel,
          dragLabels: control.pad?.dragLabels,
          onChange: (v) => DialStore.updateValue(panelId, control.path, v, { source: "user" })
        },
        control.path
      );
    case "anchor":
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        AnchorControl,
        {
          label: control.label,
          hint: control.hint,
          value,
          onChange: (v) => DialStore.updateValue(panelId, control.path, v, { source: "user" })
        },
        control.path
      );
    case "layers":
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        LayerListControl,
        {
          label: control.label,
          hint: control.hint,
          value,
          addLabel: control.layers?.addLabel,
          addDisabled: control.layers?.addDisabled,
          empty: control.layers?.empty,
          onChange: (v) => DialStore.updateValue(panelId, control.path, v, { source: "user" }),
          onAction: (kind, id) => DialStore.triggerAction(panelId, layerAction(control.path, kind, id))
        },
        control.path
      );
    case "pictures":
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        PictureListControl,
        {
          label: control.label,
          hint: control.hint,
          families: control.pictures?.families ?? [],
          value,
          onPick: (id) => DialStore.triggerAction(panelId, pictureAction(control.path, id))
        },
        control.path
      );
    case "background":
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Folder, { title: control.label, defaultOpen: DialStore.isFolderOpen(panelId, control.path, true), onOpenChange: (open) => DialStore.rememberFolder(panelId, control.path, open), hint: control.hint, lock, ...reset, children: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        BackgroundControl,
        {
          panelId,
          label: control.label,
          value,
          upload: control.background?.upload,
          onChange: (v) => DialStore.updateValue(panelId, control.path, v, { source: "user" })
        }
      ) }, control.path);
    case "action":
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        "button",
        {
          className: "dialkit-button",
          "data-hint": control.hint,
          onClick: () => DialStore.triggerAction(panelId, control.path),
          children: control.label
        },
        control.path
      );
    default:
      return null;
  }
}
function FieldsRow({ panelId, control, values, view: View = Fields, locks = false }) {
  const stored = usePanelValues(values ? void 0 : panelId);
  const locked = useLockedPaths(panelId, locks ? (control.children ?? []).map((child) => child.path) : []);
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
    View,
    {
      label: control.label,
      controls: control.children ?? [],
      values: values ?? stored,
      defaults: DialStore.getResetValues(panelId),
      hint: control.hint,
      decimals: control.decimals,
      trim: control.trim,
      turns: control.turns,
      locks: locks ? { paths: locked, onToggle: (path, on) => DialStore.setLocked(panelId, [path], on) } : void 0,
      onChange: (v) => DialStore.updateValues(panelId, v, { source: "user" })
    }
  );
}
function ControlFolder({ panelId, control, values, only, dice, locks, open, onOpenChange, children }) {
  const owner = control.reset || !only ? control : only;
  const changed = useFolderChanged(panelId, owner.reset ? owner.path : void 0);
  const stored = useControlValue(values ? void 0 : panelId, only?.path);
  const onlyValue = only && values ? values[only.path] : stored;
  const rows2 = [{ panelId, control }];
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
    Folder,
    {
      title: control.label,
      defaultOpen: DialStore.isFolderOpen(panelId, control.path, control.defaultOpen ?? true),
      hint: control.hint ?? only?.hint,
      ...owner.reset ? { changed, onReset: () => DialStore.resetFolder(panelId, owner.path, { source: "user" }) } : {},
      onRandomize: rollOf(dice, control.label, rows2),
      lock: locks && only ? { ...lockTarget(panelId, only), label: control.label } : void 0,
      actions: only ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(TransitionCopyMenu, { panelId, path: only.path, value: onlyValue }) : void 0,
      open,
      onOpenChange,
      children
    }
  );
}
function ControlRenderer({ panelId, controls, values, transitionDuration, physicsSettleCap, openFolder, onOpenFolderChange, animateControls = false, dice = false, locks = false }) {
  useHints(hasActionHints(controls));
  const renderControls = (controls2, topLevel = false, bare) => animateControls ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(AnimatedControls, { controls: controls2, children: (control) => renderControl(control, topLevel, control === bare) }) : controls2.map((control) => renderControl(control, topLevel, control === bare));
  const renderControl = (control, topLevel = false, bare = false) => {
    if (control.type !== "folder") {
      const target = locks && !NO_LOCK.includes(control.type) ? lockTarget(panelId, control) : void 0;
      const inHeader = LOCK_IN_HEADER.includes(control.type);
      const row = /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        ControlRow,
        {
          panelId,
          control,
          values,
          transitionDuration,
          physicsSettleCap,
          bare,
          lock: inHeader ? target : void 0
        },
        control.path
      );
      return target && !inHeader ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(LockRow, { target, children: row }, control.path) : row;
    }
    if (control.fields) {
      const row = /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(FieldsRow, { panelId, control, values }, control.path);
      return locks ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(LockRow, { target: groupLock(panelId, control), className: "dialkit-fields-host", children: row }, control.path) : row;
    }
    if (control.padGroup) {
      const row = /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(PadGroup, { panelId, control, values }, control.path);
      return locks ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(LockRow, { target: groupLock(panelId, control), children: row }, control.path) : row;
    }
    if (control.trackball) {
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(FieldsRow, { panelId, control, values, view: Trackball, locks }, control.path);
    }
    if (control.row) {
      return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "dialkit-row-group", children: (control.children ?? []).slice(0, 2).map((child) => {
        const inline = control.inlineLabels?.[child.path.slice(control.path.length + 1)];
        const shown = child.type === "select" && child.display === "segmented" ? { ...child, hideLabel: true } : child;
        return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "dialkit-row-cell", "data-inline-label": inline === "" ? "none" : void 0, children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { className: "dialkit-row-label", children: child.label }),
          renderControl(inline ? { ...shown, label: inline } : shown)
        ] }, child.path);
      }) }, control.path);
    }
    const accordion = topLevel && openFolder !== void 0;
    const rows2 = control.children ?? [];
    const only = loneTransition(rows2);
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
      ControlFolder,
      {
        panelId,
        control,
        values,
        only,
        dice,
        locks,
        open: accordion ? openFolder === control.path : void 0,
        onOpenChange: accordion ? (open) => onOpenFolderChange?.(open ? control.path : null) : (open) => DialStore.rememberFolder(panelId, control.path, open),
        children: renderControls(rows2, false, only)
      },
      control.path
    );
  };
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_jsx_runtime25.Fragment, { children: renderControls(controls, true) });
}

// src/components/Hint.tsx
var import_react32 = require("react");
var import_jsx_runtime26 = require("react/jsx-runtime");
var subscribe = (listener) => HintStore.subscribe(listener);
var getTipSeen = () => HintStore.isTipSeen();
var getServerTipSeen = () => true;
var getKey = () => HintStore.getKey();
function HintTip({ always = false }) {
  const seen = (0, import_react32.useSyncExternalStore)(subscribe, getTipSeen, getServerTipSeen);
  const key = (0, import_react32.useSyncExternalStore)(subscribe, getKey, getKey);
  if (seen && !always) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("p", { className: "dialkit-hint-tip", children: [
    "Hold ",
    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("kbd", { className: "dialkit-hint-tip-key", children: key.toUpperCase() }),
    " over a control to see what it does."
  ] });
}
function HintTooltip() {
  useHints(true);
  return null;
}

// src/preset-menu.ts
var ROW = ".dialkit-preset-item[data-preset-id]";
var DRAG_THRESHOLD_PX = 3;
var GLIDE_MS = 200;
var LONG_PRESS_MS = 400;
function versionNamePrefix(noun = "version") {
  return noun === "sequence" ? "Sequence" : void 0;
}
function observePresetMenu(getPopup, reorder) {
  let frame = 0;
  let dispose;
  let stopped = false;
  const connect = () => {
    if (stopped) return;
    const popup = getPopup();
    if (!popup?.isConnected) {
      frame = requestAnimationFrame(connect);
      return;
    }
    const rows2 = () => Array.from(popup.querySelectorAll(ROW));
    const move = (id, to) => {
      const ids = rows2().map((row) => row.dataset.presetId).filter((other) => other !== id);
      ids.splice(to, 0, id);
      reorder(ids);
    };
    const reset = () => {
      delete popup.dataset.dragging;
      for (const row of rows2()) {
        row.style.transform = "";
        delete row.dataset.dragging;
      }
    };
    const layout = ({ from, to, offset, step }) => rows2().forEach((row, index) => {
      const shift = index === from ? offset : from < to && index > from && index <= to ? -step : to < from && index >= to && index < from ? step : 0;
      row.style.transform = shift ? `translateY(${shift}px)` : "";
    });
    let drag;
    const stopDrag = () => {
      if (drag) clearTimeout(drag.hold);
      drag = void 0;
      document.removeEventListener("pointermove", pointermove);
      document.removeEventListener("pointerup", pointerup);
      document.removeEventListener("pointercancel", pointercancel);
    };
    const swallow = (event) => {
      event.preventDefault();
      event.stopPropagation();
    };
    const lift = (current2) => {
      const [first, second] = rows2().map((row) => row.getBoundingClientRect().top);
      if (second === void 0) {
        stopDrag();
        return;
      }
      current2.lifted = true;
      current2.scale = popup.offsetHeight ? popup.getBoundingClientRect().height / popup.offsetHeight || 1 : 1;
      current2.step = (second - first) / current2.scale;
      popup.dataset.dragging = "true";
      current2.row.dataset.dragging = "true";
    };
    const pointermove = (event) => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      const dy = event.clientY - drag.startY;
      if (!drag.lifted) {
        if (event.pointerType === "touch") {
          if (Math.hypot(event.clientX - drag.startX, dy) > DRAG_THRESHOLD_PX) stopDrag();
          return;
        }
        if (Math.abs(dy) <= DRAG_THRESHOLD_PX) return;
        lift(drag);
        if (!drag?.lifted) return;
      }
      const last = rows2().length - 1;
      drag.offset = Math.min(Math.max(dy / drag.scale, -drag.from * drag.step), (last - drag.from) * drag.step);
      drag.to = Math.min(Math.max(Math.round(drag.from + drag.offset / drag.step), 0), last);
      layout(drag);
    };
    const pointerup = (event) => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      const done = drag;
      stopDrag();
      if (!done.lifted) return;
      window.addEventListener("click", swallow, { capture: true, once: true });
      setTimeout(() => window.removeEventListener("click", swallow, true));
      const end = (done.to - done.from) * done.step;
      const glide = done.row.animate(
        [{ transform: `translateY(${done.offset}px)` }, { transform: `translateY(${end}px)` }],
        { duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : GLIDE_MS, easing: "cubic-bezier(0.25, 1, 0.5, 1)", fill: "forwards" }
      );
      glide.onfinish = () => {
        glide.cancel();
        reset();
        if (done.to !== done.from) move(done.id, done.to);
      };
    };
    const pointercancel = (event) => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      const done = drag;
      stopDrag();
      if (done.lifted) reset();
    };
    const touchmove = (event) => {
      if (drag?.lifted) event.preventDefault();
    };
    const contextmenu = (event) => {
      if (drag) event.preventDefault();
    };
    const pointerdown = (event) => {
      const target = event.target;
      const row = target.closest(ROW);
      if (drag || popup.dataset.dragging || event.button !== 0 || !row || target.closest("input, .dialkit-preset-actions")) return;
      const current2 = { row, id: row.dataset.presetId, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, from: rows2().indexOf(row), to: 0, offset: 0, step: 0, scale: 1, lifted: false, hold: 0 };
      if (event.pointerType === "touch") current2.hold = window.setTimeout(() => {
        if (drag === current2) lift(current2);
      }, LONG_PRESS_MS);
      drag = current2;
      document.addEventListener("pointermove", pointermove);
      document.addEventListener("pointerup", pointerup);
      document.addEventListener("pointercancel", pointercancel);
    };
    const keydown = (event) => {
      const target = event.target;
      const row = target.closest(ROW);
      if (!event.altKey || event.metaKey || event.ctrlKey || !["ArrowUp", "ArrowDown"].includes(event.key) || !row || target instanceof HTMLInputElement) return;
      event.preventDefault();
      event.stopPropagation();
      const id = row.dataset.presetId;
      const list = rows2();
      const to = Math.min(Math.max(list.indexOf(row) + (event.key === "ArrowUp" ? -1 : 1), 0), list.length - 1);
      if (list[to] === row) return;
      move(id, to);
      queueMicrotask(() => popup.querySelector(`${ROW}[data-preset-id="${CSS.escape(id)}"] .dialkit-preset-name`)?.focus({ preventScroll: true }));
    };
    const click = (event) => {
      event.target.closest(".dialkit-preset-more")?.focus({ preventScroll: true });
    };
    popup.addEventListener("pointerdown", pointerdown);
    popup.addEventListener("touchmove", touchmove, { passive: false });
    popup.addEventListener("contextmenu", contextmenu);
    popup.addEventListener("keydown", keydown);
    popup.addEventListener("click", click);
    dispose = () => {
      if (drag?.lifted) reset();
      stopDrag();
      popup.removeEventListener("pointerdown", pointerdown);
      popup.removeEventListener("touchmove", touchmove);
      popup.removeEventListener("contextmenu", contextmenu);
      popup.removeEventListener("keydown", keydown);
      popup.removeEventListener("click", click);
    };
  };
  frame = requestAnimationFrame(connect);
  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
    dispose?.();
  };
}

// src/components/PresetManager.tsx
var import_react33 = require("react");
var import_react_dom2 = require("react-dom");
var import_react34 = require("motion/react");
var import_jsx_runtime27 = require("react/jsx-runtime");
var SEQUENCE_WORD = { singular: "Sequence", plural: "Sequences" };
function PresetManager({ panelId, presets, activePresetId, onAdd, noun = "version" }) {
  const [isOpen, setIsOpen] = (0, import_react33.useState)(false);
  const editable = DialStore.isPresetsEditable(panelId);
  const lockable = DialStore.isPresetsLockable(panelId);
  const word = DialStore.getPresetWord(panelId, noun === "sequence" ? SEQUENCE_WORD : DEFAULT_PRESET_WORD);
  const hints = versionHints(word.singular.toLowerCase(), { editable, lockable });
  const showBase = DialStore.showsBasePreset(panelId);
  const labelOf = (preset) => DialStore.getPresetLabel(panelId, preset, presets.indexOf(preset));
  useHints(true);
  const triggerRef = (0, import_react33.useRef)(null);
  const dropdownRef = (0, import_react33.useRef)(null);
  const [pos, setPos] = (0, import_react33.useState)({ top: 0, left: 0, width: 0, above: false });
  const [editingId, setEditingId] = (0, import_react33.useState)(null);
  const resyncPresence = usePresenceResync();
  const activePreset = presets.find((p) => p.id === activePresetId);
  const open = (0, import_react33.useCallback)(() => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) {
      const above = opensAbove(rect, 8 + (presets.length + (showBase ? 1 : 0)) * 36, window.innerHeight);
      setPos({ top: above ? rect.top - 4 : rect.bottom + 4, left: rect.left, width: rect.width, above });
    }
    setEditingId(null);
    setIsOpen(true);
  }, [presets.length, showBase]);
  const close2 = (0, import_react33.useCallback)(() => setIsOpen(false), []);
  const toggle = (0, import_react33.useCallback)(() => {
    if (isOpen) close2();
    else open();
  }, [isOpen, open, close2]);
  (0, import_react33.useEffect)(() => {
    if (!isOpen) return;
    const handler = (e) => {
      const target = e.target;
      if (triggerRef.current?.contains(target) || dropdownRef.current?.contains(target)) return;
      close2();
    };
    const stopKeyboard = observeDropdownKeyboard(triggerRef.current, () => dropdownRef.current, close2, "presets");
    const stopMenu = editable ? observePresetMenu(() => dropdownRef.current, (ids) => DialStore.reorderPresets(panelId, ids)) : () => {
    };
    document.addEventListener("mousedown", handler);
    return () => {
      stopKeyboard();
      stopMenu();
      document.removeEventListener("mousedown", handler);
    };
  }, [isOpen, close2, panelId, editable]);
  const handleSelect = (presetId) => {
    void DialStore.switchPresetFromClick(panelId, presetId);
    close2();
  };
  const handleRename = (input, presetId) => {
    DialStore.renamePresetFromLabel(panelId, presetId, input.value);
    setEditingId(null);
  };
  const lockButton = (preset) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "dialkit-preset-lock", "aria-label": `${preset.locked ? "Unlock" : "Lock"} ${labelOf(preset)}`, onClick: () => DialStore.setPresetLocked(panelId, preset.id, !preset.locked), children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Icon, { paths: preset.locked ? ICON_LOCK : ICON_LOCK_OPEN }) });
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dialkit-preset-manager", children: [
    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(
      "button",
      {
        ref: triggerRef,
        className: "dialkit-preset-trigger",
        onClick: toggle,
        "data-open": String(isOpen),
        "data-has-preset": String(!!activePreset),
        type: "button",
        "aria-haspopup": "menu",
        "aria-expanded": isOpen,
        "aria-label": word.plural,
        "data-hint": hints.versions,
        onKeyDown: (e) => openDropdownOnKey(e, open),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "dialkit-preset-label", children: activePreset ? labelOf(activePreset) : DialStore.getBaseName(panelId) }),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
            import_react34.motion.svg,
            {
              className: "dialkit-select-chevron",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2.5",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              animate: { rotate: isOpen ? 180 : 0, opacity: 0.6 },
              transition: { type: "spring", visualDuration: 0.2, bounce: 0.15 },
              children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("path", { d: ICON_CHEVRON })
            }
          )
        ]
      }
    ),
    (0, import_react_dom2.createPortal)(
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_react34.AnimatePresence, { onExitComplete: resyncPresence, children: isOpen && /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(
        import_react34.motion.div,
        {
          ref: dropdownRef,
          className: "dialkit-root dialkit-preset-dropdown",
          style: {
            position: "fixed",
            left: pos.left,
            minWidth: pos.width,
            // Above, the menu hangs from its bottom edge, so a list of any height ends at the trigger.
            ...pos.above ? { bottom: window.innerHeight - pos.top, transformOrigin: "bottom" } : { top: pos.top, transformOrigin: "top" }
          },
          initial: { opacity: 0, y: pos.above ? -4 : 4, scale: 0.97 },
          animate: { opacity: 1, y: 0, scale: 1 },
          exit: { opacity: 0, y: pos.above ? -4 : 4, scale: 0.97, pointerEvents: "none" },
          transition: { type: "spring", visualDuration: 0.15, bounce: 0 },
          children: [
            showBase && /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(
              "div",
              {
                className: "dialkit-preset-item",
                "data-active": String(!activePresetId),
                onClick: () => handleSelect(null),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("svg", { className: "dialkit-preset-check", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: !activePresetId && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("path", { d: ICON_CHECK }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "dialkit-preset-name", children: DialStore.getBaseName(panelId) })
                ]
              }
            ),
            presets.map((preset) => /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(
              "div",
              {
                className: "dialkit-preset-item",
                "data-active": String(preset.id === activePresetId),
                "data-preset-id": preset.id,
                "data-locked": String(!!preset.locked),
                onClick: (e) => {
                  if (!e.target.closest("input, .dialkit-preset-actions")) handleSelect(preset.id);
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("svg", { className: "dialkit-preset-check", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: preset.id === activePresetId && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("path", { d: ICON_CHECK }) }),
                  editingId === preset.id ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
                    "input",
                    {
                      className: "dialkit-preset-input",
                      defaultValue: labelOf(preset),
                      "aria-label": `${word.singular} name`,
                      autoFocus: true,
                      onFocus: (e) => e.currentTarget.select(),
                      onKeyDown: (e) => {
                        if (e.key === "Enter") handleRename(e.currentTarget, preset.id);
                        else if (e.key === "Escape") {
                          e.currentTarget.value = labelOf(preset);
                          setEditingId(null);
                        } else return;
                        e.preventDefault();
                      },
                      onBlur: (e) => handleRename(e.currentTarget, preset.id)
                    }
                  ) : /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "dialkit-preset-name", children: labelOf(preset) }),
                    editable && /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "dialkit-preset-actions", children: [
                      preset.locked && lockable ? lockButton(preset) : /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "dialkit-preset-more", "aria-label": `More actions for ${labelOf(preset)}`, "data-hint": hints.versionActions, children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Icon, { paths: ICON_MORE }) }),
                      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "dialkit-preset-rename", "aria-label": `Rename ${labelOf(preset)}`, onClick: () => setEditingId(preset.id), children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Icon, { paths: ICON_PENCIL }) }),
                      !preset.locked && /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
                        lockable && lockButton(preset),
                        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("button", { type: "button", className: "dialkit-preset-delete", "aria-label": `Delete ${labelOf(preset)}`, onClick: () => DialStore.deletePreset(panelId, preset.id), children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Icon, { paths: ICON_TRASH }) })
                      ] })
                    ] })
                  ] })
                ]
              },
              preset.id
            )),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "dialkit-preset-divider", role: "separator" }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("button", { type: "button", className: "dialkit-preset-create", onClick: () => {
              if (onAdd) onAdd();
              else DialStore.saveNewPreset(panelId, versionNamePrefix(noun));
              close2();
              triggerRef.current?.focus();
            }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("svg", { className: "dialkit-preset-check", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("path", { d: ICON_PLUS[0] }) }),
              DialStore.getSaveLabel(panelId) ?? `New ${word.singular.toLowerCase()}`
            ] })
          ]
        }
      ) }),
      document.body
    )
  ] });
}
function Icon({ paths }) {
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: paths.map((d) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("path", { d }, d)) });
}

// src/components/VersionGallery.tsx
var import_react35 = require("react");

// src/versions/spring.ts
function bakedSpring(easing, duration) {
  const stops = easing.replace(/^linear\(|\)$/g, "").split(",").map((part) => {
    const [value, position] = part.trim().split(/\s+/);
    return { value: parseFloat(value), at: position ? parseFloat(position) / 100 : NaN };
  });
  if (isNaN(stops[0].at)) stops[0].at = 0;
  if (isNaN(stops[stops.length - 1].at)) stops[stops.length - 1].at = 1;
  for (let i = 1; i < stops.length; i++) {
    if (!isNaN(stops[i].at)) continue;
    let j = i;
    while (isNaN(stops[j].at)) j++;
    const step = (stops[j].at - stops[i - 1].at) / (j - i + 1);
    for (let n = i; n < j; n++) stops[n].at = stops[i - 1].at + step * (n - i + 1);
  }
  return {
    easing,
    duration,
    timeAt: (p) => {
      for (let i = 1; i < stops.length; i++) {
        const a = stops[i - 1];
        const b = stops[i];
        if (b.value < p) continue;
        const t = b.value === a.value ? b.at : a.at + (p - a.value) / (b.value - a.value) * (b.at - a.at);
        return Math.max(0, t) * duration;
      }
      return duration;
    }
  };
}
var GALLERY_SPRING = bakedSpring(
  "linear(0, 0.0043, 0.0162 1.83%, 0.0853 4.56%, 0.5106 15.52%, 0.6846 20.99%, 0.7529 23.73%, 0.8258 27.38%, 0.8684 30.12%, 0.9118, 0.9428 37.42%, 0.9686, 0.9842 46.55%, 0.9944, 0.9992 57.5%, 1.0013 64.8%, 1.0002 99.48%)",
  0.4681
);

// src/versions/capture.ts
var SKIP_TAGS = /* @__PURE__ */ new Set(["SCRIPT", "NOSCRIPT", "TEMPLATE", "IFRAME", "LINK", "META"]);
var FROZEN = "animation: none !important; transition: none !important; caret-color: transparent !important;";
async function rasterizeViewport({ ignore, scale }) {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const canvasFrames = await snapshotCanvases(ignore);
  const root = document.documentElement;
  const clone = root.cloneNode(true);
  const pairs = [];
  collectPairs(root, clone, pairs);
  const pseudoRules = [];
  const resources = [];
  let pseudoId = 0;
  for (const [source, copy] of pairs) {
    if (SKIP_TAGS.has(source.tagName) || source !== root && source.matches(ignore)) {
      copy.remove();
      continue;
    }
    const style = getComputedStyle(source);
    if (style.display === "none") {
      copy.remove();
      continue;
    }
    let css = inlineStyle(style) + FROZEN;
    copy.removeAttribute("class");
    for (const pseudo of ["::before", "::after"]) {
      const ps = getComputedStyle(source, pseudo);
      if (ps.content && ps.content !== "none" && ps.content !== "normal") {
        const cls = `dk-capture-${pseudoId++}`;
        copy.classList.add(cls);
        pseudoRules.push(`.${cls}${pseudo}{${inlineStyle(ps)}${FROZEN}}`);
      }
    }
    if (source instanceof HTMLCanvasElement) {
      const img = document.createElement("img");
      img.src = canvasFrames.get(source) ?? "";
      img.setAttribute("style", css);
      copy.replaceWith(img);
      continue;
    }
    if (source instanceof HTMLVideoElement) {
      const img = document.createElement("img");
      img.src = videoFrame(source);
      img.setAttribute("style", css);
      copy.replaceWith(img);
      continue;
    }
    if (source instanceof HTMLImageElement && copy instanceof HTMLImageElement) {
      const src = source.currentSrc || source.src;
      copy.removeAttribute("srcset");
      copy.removeAttribute("loading");
      if (src && !src.startsWith("data:")) {
        resources.push(toDataUrl(src).then((data) => {
          copy.src = data;
        }));
      }
    }
    if (source instanceof HTMLInputElement || source instanceof HTMLTextAreaElement) {
      copy.setAttribute("value", source.value);
      if (copy instanceof HTMLTextAreaElement) copy.textContent = source.value;
    }
    const urls = [...css.matchAll(/url\("?([^")]+)"?\)/g)].map((m) => m[1]).filter((u) => !u.startsWith("data:"));
    if (urls.length) {
      resources.push(Promise.all(urls.map(async (u) => [u, await toDataUrl(u)])).then((pairs2) => {
        for (const [u, data] of pairs2) css = css.split(u).join(data);
        copy.setAttribute("style", css);
      }));
    }
    copy.setAttribute("style", css);
  }
  await Promise.all(resources);
  const body = clone.querySelector("body");
  body?.setAttribute("style", `${body.getAttribute("style") ?? ""}; margin-top: ${-window.scrollY}px; margin-left: ${-window.scrollX}px;`);
  clone.querySelectorAll("style").forEach((node) => node.remove());
  const styleEl = document.createElement("style");
  styleEl.textContent = pseudoRules.join("\n");
  clone.querySelector("head")?.append(styleEl);
  clone.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
  const markup = new XMLSerializer().serializeToString(clone);
  const svg2 = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><foreignObject x="0" y="0" width="100%" height="100%">${markup}</foreignObject></svg>`;
  const image = new Image();
  image.decoding = "async";
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg2)}`;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = pageBackground();
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas;
}
function collectPairs(source, copy, out) {
  out.push([source, copy]);
  const a = source.children;
  const b = copy.children;
  for (let i = 0; i < a.length; i++) collectPairs(a[i], b[i], out);
}
function inlineStyle(style) {
  let css = "";
  for (let i = 0; i < style.length; i++) {
    const name = style[i];
    css += `${name}:${style.getPropertyValue(name)};`;
  }
  return css;
}
function snapshotCanvases(ignore) {
  return new Promise((resolve) => {
    requestAnimationFrame(() => {
      const frames = /* @__PURE__ */ new Map();
      for (const canvas of Array.from(document.querySelectorAll("canvas"))) {
        if (canvas.width === 0 || canvas.height === 0 || canvas.closest(ignore)) continue;
        try {
          const copy = document.createElement("canvas");
          copy.width = canvas.width;
          copy.height = canvas.height;
          copy.getContext("2d").drawImage(canvas, 0, 0);
          frames.set(canvas, copy.toDataURL("image/webp", 0.92));
        } catch {
        }
      }
      resolve(frames);
    });
  });
}
function videoFrame(video) {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d").drawImage(video, 0, 0);
    return canvas.toDataURL("image/webp", 0.9);
  } catch {
    return video.poster || "";
  }
}
var dataUrlCache = /* @__PURE__ */ new Map();
function toDataUrl(url) {
  let cached = dataUrlCache.get(url);
  if (!cached) {
    cached = fetch(url).then((res) => res.blob()).then((blob) => new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => resolve("");
      reader.readAsDataURL(blob);
    })).catch(() => "");
    dataUrlCache.set(url, cached);
  }
  return cached;
}
function pageBackground() {
  for (const el of [document.body, document.documentElement]) {
    const color = getComputedStyle(el).backgroundColor;
    if (color && color !== "transparent" && !/rgba\(.*,\s*0\)$/.test(color)) return color;
  }
  return "#ffffff";
}

// src/versions/thumbnails.ts
var BASE_VERSION = "base";
var THUMBNAIL_WIDTH = 720;
var THUMBNAIL_QUALITY = 0.8;
var IGNORE_SELECTOR = ".dialkit-root, .dialkit-version-overlay, [data-dialkit-ignore]";
function versionKey(presetId) {
  return presetId ?? BASE_VERSION;
}
var ThumbnailStoreImpl = class {
  constructor() {
    this.cache = /* @__PURE__ */ new Map();
    this.stale = /* @__PURE__ */ new Map();
    this.listeners = /* @__PURE__ */ new Set();
  }
  get(panelId, key) {
    return this.read(panelId)[key];
  }
  getAll(panelId) {
    return this.read(panelId);
  }
  set(panelId, key, thumbnail2) {
    this.stale.get(panelId)?.delete(key);
    const next = { ...this.read(panelId), [key]: thumbnail2 };
    this.write(panelId, next);
  }
  /** The version's values changed since its thumbnail was captured. */
  markStale(panelId, key) {
    let keys = this.stale.get(panelId);
    if (!keys) this.stale.set(panelId, keys = /* @__PURE__ */ new Set());
    keys.add(key);
  }
  isStale(panelId, key) {
    return this.stale.get(panelId)?.has(key) ?? false;
  }
  delete(panelId, key) {
    this.stale.get(panelId)?.delete(key);
    const current2 = this.read(panelId);
    if (!(key in current2)) return;
    const next = { ...current2 };
    delete next[key];
    this.write(panelId, next);
  }
  /** Drop thumbnails whose versions no longer exist. */
  prune(panelId, keys) {
    const current2 = this.read(panelId);
    const keep = new Set(keys);
    if (Object.keys(current2).every((key) => keep.has(key))) return;
    const next = {};
    for (const key of keys) if (current2[key]) next[key] = current2[key];
    this.write(panelId, next);
  }
  subscribe(listener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
  read(panelId) {
    const cached = this.cache.get(panelId);
    if (cached) return cached;
    let parsed = {};
    try {
      const raw = storageFor(panelId)?.getItem(storageKey(panelId));
      if (raw) parsed = JSON.parse(raw);
    } catch {
    }
    this.cache.set(panelId, parsed);
    return parsed;
  }
  write(panelId, value) {
    this.cache.set(panelId, value);
    this.persist(panelId, value);
    this.listeners.forEach((fn) => fn());
  }
  persist(panelId, value) {
    const storage = storageFor(panelId);
    if (!storage) return;
    const entries = Object.entries(value).sort((a, b) => b[1].capturedAt - a[1].capturedAt);
    for (let keep = entries.length; keep >= 0; keep--) {
      try {
        storage.setItem(storageKey(panelId), JSON.stringify(Object.fromEntries(entries.slice(0, keep))));
        return;
      } catch {
      }
    }
  }
};
function storageFor(panelId) {
  const config = DialStore.getPresetStorage(panelId);
  if (!config || typeof window === "undefined") return null;
  try {
    return config.storage === "sessionStorage" ? window.sessionStorage : window.localStorage;
  } catch {
    return null;
  }
}
function storageKey(panelId) {
  return `${DialStore.getPresetStorage(panelId).key}:thumbnails`;
}
var ThumbnailStore = new ThumbnailStoreImpl();
async function captureViewport() {
  if (typeof window === "undefined") return null;
  try {
    const canvas = await rasterizeViewport({
      ignore: IGNORE_SELECTOR,
      scale: Math.min(window.devicePixelRatio || 1, 2)
    });
    return { canvas, thumbnail: toThumbnail(canvas, window.innerWidth, window.innerHeight) };
  } catch {
    return null;
  }
}
function toThumbnail(canvas, width, height) {
  const scale = Math.min(1, THUMBNAIL_WIDTH / width);
  const out = document.createElement("canvas");
  out.width = Math.round(width * scale);
  out.height = Math.round(height * scale);
  const ctx = out.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(canvas, 0, 0, out.width, out.height);
  return {
    src: out.toDataURL("image/webp", THUMBNAIL_QUALITY),
    width,
    height,
    capturedAt: Date.now()
  };
}

// src/versions/appshot.ts
var APPSHOT = {
  shutterFadeIn: 150,
  // ms, ease-in-out
  moveFallbackDelay: 200,
  // ms; the flight starts when the shutter is in, or after this
  imageFadeIn: 180,
  // ms, ease-in, over the opaque shutter
  arcOvershoot: 50,
  // px the path swings past the target, vertically
  sizeBump: 0.06,
  // peak extra size mid-flight
  paddingX: 20,
  // px of shadow room around the flying frame
  paddingTop: 10,
  minCornerRadius: 2,
  landingAt: 0.75,
  // progress at which the real thumbnail shows underneath
  labelAt: 0.95
  // progress at which the thumbnail's label fades in
};
var EASE_IN = "cubic-bezier(0.42, 0, 1, 1)";
var EASE_IN_OUT = "cubic-bezier(0.42, 0, 0.58, 1)";
var lerp = (a, b, t) => a + (b - a) * t;
var clamp01 = (v) => Math.min(1, Math.max(0, v));
function frameAt(source, target, p) {
  const sx = source.x + source.width / 2;
  const sy = source.y + source.height / 2;
  const tx = target.x + target.width / 2;
  const ty = target.y + target.height / 2;
  const my = ty + (ty < sy ? -1 : 1) * APPSHOT.arcOvershoot;
  const cx = 2 * ((sx + tx) / 2 - 0.25 * sx - 0.25 * tx);
  const cy = 2 * (my - 0.25 * sy - 0.25 * ty);
  const q = 1 - p;
  const x = q * q * sx + 2 * p * q * cx + p * p * tx;
  const y = q * q * sy + 2 * p * q * cy + p * p * ty;
  const swell = 1 + q * Math.sin(Math.PI * p) * APPSHOT.sizeBump;
  const width = lerp(source.width, target.width, p) * swell;
  const height = lerp(source.height, target.height, p) * swell;
  return { x: x - width / 2, y: y - height / 2, width, height };
}
function startAppshot() {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const source = { x: 0, y: 0, width: W, height: H };
  const container = layer("dialkit-appshot");
  const shadow = layer("dialkit-appshot-shadow");
  const card = layer("dialkit-appshot-card");
  const shutter = layer("dialkit-appshot-shutter");
  const image = layer("dialkit-appshot-image");
  card.append(shutter, image);
  container.append(shadow, card);
  for (const node of [card, shutter, image]) {
    node.style.width = `${W}px`;
    node.style.height = `${H}px`;
  }
  document.body.append(container);
  const shutterIn = shutter.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: APPSHOT.shutterFadeIn,
    easing: EASE_IN_OUT,
    fill: "forwards"
  });
  const ready = Promise.race([
    shutterIn.finished.catch(() => {
    }),
    new Promise((resolve) => setTimeout(resolve, APPSHOT.moveFallbackDelay))
  ]);
  const cancel = () => container.remove();
  const fly = async (frame, slot, { onLanding, onLabel }) => {
    await ready;
    const rect = slot?.getBoundingClientRect();
    if (!slot || !rect || rect.width === 0) {
      const out = shutter.animate([{ opacity: 1 }, { opacity: 0 }], { duration: APPSHOT.imageFadeIn, easing: EASE_IN, fill: "forwards" });
      await out.finished.catch(() => {
      });
      cancel();
      return;
    }
    const target = {
      x: rect.x - APPSHOT.paddingX,
      y: rect.y - APPSHOT.paddingTop,
      width: rect.width + APPSHOT.paddingX * 2,
      height: rect.height + APPSHOT.paddingTop
    };
    const slotRadius = Math.min(parseFloat(getComputedStyle(slot).borderRadius) || 0, rect.width / 2, rect.height / 2);
    const steps = 48;
    const samples = Array.from({ length: steps + 1 }, (_, i) => {
      const p = i / steps;
      const f = frameAt(source, target, p);
      const padX = Math.min(Math.floor((f.width - 1) / 2), APPSHOT.paddingX * p);
      const padTop = APPSHOT.paddingTop * p;
      const boxW = f.width - padX * 2;
      const boxH = f.height - padTop;
      const k = Math.min(boxW / W, boxH / H);
      const frameRadius = lerp(0, slotRadius, p);
      return {
        p,
        k,
        x: f.x + padX + (boxW - W * k) / 2,
        y: f.y + padTop,
        radius: lerp(frameRadius, Math.max(APPSHOT.minCornerRadius, slotRadius), p),
        fade: clamp01((p - APPSHOT.landingAt) * 4)
      };
    });
    const end = samples[steps];
    shadow.style.width = `${W * end.k}px`;
    shadow.style.height = `${H * end.k}px`;
    shadow.style.borderRadius = `${slotRadius}px`;
    frame.className = "dialkit-appshot-frame";
    image.append(frame);
    container.dataset.flying = "true";
    shutterIn.finish();
    image.animate([{ opacity: 0 }, { opacity: 1 }], { duration: APPSHOT.imageFadeIn, easing: EASE_IN, fill: "forwards" });
    const timing = { duration: GALLERY_SPRING.duration * 1e3, easing: GALLERY_SPRING.easing, fill: "forwards" };
    const flight = card.animate(samples.map((s) => ({
      offset: s.p,
      transform: `translate3d(${s.x}px, ${s.y}px, 0) scale(${s.k})`
    })), timing);
    card.animate(samples.map((s) => ({ offset: s.p, borderRadius: `${s.radius / s.k}px` })), timing);
    shadow.animate(samples.map((s) => ({
      offset: s.p,
      transform: `translate3d(${s.x}px, ${s.y}px, 0) scale(${s.k / end.k})`,
      opacity: s.p * (1 - 0.8 * s.fade)
    })), timing);
    let landed = false;
    let labeled = false;
    const land = () => {
      if (!landed) {
        landed = true;
        onLanding();
      }
    };
    const label = () => {
      land();
      if (!labeled) {
        labeled = true;
        onLabel();
      }
    };
    const landTimer = setTimeout(land, GALLERY_SPRING.timeAt(APPSHOT.landingAt) * 1e3);
    const labelTimer = setTimeout(label, GALLERY_SPRING.timeAt(APPSHOT.labelAt) * 1e3);
    await flight.finished.catch(() => {
    });
    clearTimeout(landTimer);
    clearTimeout(labelTimer);
    label();
    container.remove();
  };
  return { fly, cancel };
}
var ArrivalStoreImpl = class {
  constructor() {
    this.arrivals = /* @__PURE__ */ new Map();
    this.listeners = /* @__PURE__ */ new Set();
  }
  get(panelId) {
    return this.arrivals.get(panelId) ?? null;
  }
  set(panelId, arrival) {
    if (arrival) this.arrivals.set(panelId, arrival);
    else this.arrivals.delete(panelId);
    this.listeners.forEach((fn) => fn());
  }
  subscribe(fn) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }
};
var ArrivalStore = new ArrivalStoreImpl();
async function saveVersionWithAppshot(panelId, resolveSlot) {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const previousKey = versionKey(DialStore.getActivePresetId(panelId));
  const appshot = reduceMotion ? null : startAppshot();
  const capture = await captureViewport();
  const id = DialStore.saveNewPreset(panelId);
  if (appshot && capture) ArrivalStore.set(panelId, { key: id, stage: "pending" });
  if (capture) {
    ThumbnailStore.set(panelId, id, capture.thumbnail);
    if (!ThumbnailStore.get(panelId, previousKey) || ThumbnailStore.isStale(panelId, previousKey)) {
      ThumbnailStore.set(panelId, previousKey, capture.thumbnail);
    }
  }
  if (!appshot || !capture) {
    appshot?.cancel();
    return id;
  }
  try {
    await appshot.fly(capture.canvas, await resolveSlot(id), {
      onLanding: () => ArrivalStore.set(panelId, { key: id, stage: "landing" }),
      onLabel: () => ArrivalStore.set(panelId, null)
    });
  } finally {
    ArrivalStore.set(panelId, null);
  }
  return id;
}
function layer(className) {
  const node = document.createElement("div");
  node.className = className;
  node.dataset.dialkitIgnore = "";
  return node;
}

// src/scroll-edges.ts
function observeScrollEdges(scroller, paused = () => false) {
  let frame = 0;
  let measured = null;
  const measure = () => {
    const { scrollTop, clientHeight, scrollHeight } = scroller;
    measured = {
      above: `${Math.max(0, scrollTop)}px`,
      below: `${Math.max(0, scrollHeight - clientHeight - scrollTop)}px`
    };
  };
  const write = () => {
    if (!measured) return;
    for (const [name, value] of [
      ["--dial-edge-above", measured.above],
      ["--dial-edge-below", measured.below]
    ]) {
      if (scroller.style.getPropertyValue(name) !== value) scroller.style.setProperty(name, value);
    }
    measured = null;
  };
  const update = () => {
    frame = 0;
    if (paused()) {
      measured = null;
      return;
    }
    if (!measured) measure();
    write();
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  const changed = () => {
    measured = null;
    schedule();
  };
  const resize = new ResizeObserver(() => {
    if (paused()) return;
    measure();
    schedule();
  });
  const watchChildren = () => {
    for (const child of scroller.children) resize.observe(child);
  };
  const children = new MutationObserver(() => {
    watchChildren();
    changed();
  });
  resize.observe(scroller);
  children.observe(scroller, { childList: true });
  scroller.addEventListener("scroll", changed, { passive: true });
  watchChildren();
  update();
  return () => {
    resize.disconnect();
    children.disconnect();
    scroller.removeEventListener("scroll", changed);
    cancelAnimationFrame(frame);
    scroller.style.removeProperty("--dial-edge-above");
    scroller.style.removeProperty("--dial-edge-below");
  };
}

// src/versions/grid.ts
function syncVersionBadge(frame, name, badge) {
  const label = badge ? `${name} (${badge})` : name;
  if (frame.getAttribute("aria-label") !== label) frame.setAttribute("aria-label", label);
  let mark = frame.querySelector(":scope > .dialkit-version-badge");
  if (!badge) {
    mark?.remove();
    return;
  }
  if (!mark) {
    mark = element9("span", "dialkit-version-badge");
    mark.setAttribute("aria-hidden", "true");
    frame.append(mark);
  }
  if (mark.textContent !== badge) mark.textContent = badge;
}
var CARD_RADIUS = 14;
var SETTLE_FADE_MS = 140;
var current = null;
function openVersionGrid(options) {
  current?.close();
  registerSceneProperties();
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let versions = options.versions;
  let activeKey = options.activeKey;
  let focusKey = activeKey;
  let closing = false;
  let animations = [];
  let releases = [];
  let releaseScroll;
  const { host } = options;
  const overlay = element9("div", "dialkit-version-overlay");
  overlay.dataset.theme = options.theme ?? "system";
  overlay.setAttribute("role", "dialog");
  const word = options.word ?? DEFAULT_PRESET_WORD;
  overlay.setAttribute("aria-label", word.plural);
  if (host) overlay.dataset.hosted = "true";
  const scroller = element9("div", "dialkit-version-overlay-scroll dialkit-edge-fade");
  const grid = element9("div", "dialkit-version-overlay-grid");
  const close2 = element9("button", "dialkit-version-overlay-close");
  close2.setAttribute("aria-label", `Close ${word.plural.toLowerCase()}`);
  close2.append(icon2(ICON_CLOSE));
  scroller.append(grid);
  overlay.append(scroller, close2);
  const cards = /* @__PURE__ */ new Map();
  const focusCard = (key, opts) => cards.get(key)?.querySelector(".dialkit-version-card-frame")?.focus(opts);
  const releasePictures = () => {
    releases.forEach((release) => release());
    releases = [];
  };
  const render = () => {
    releasePictures();
    grid.textContent = "";
    cards.clear();
    const area = overlay.getBoundingClientRect();
    grid.style.setProperty("--dialkit-version-aspect", String(area.width / area.height));
    grid.style.setProperty("--dialkit-version-columns", String(columnsFor(versions.length, area.width)));
    for (const version of versions) {
      const card = element9("div", "dialkit-version-card");
      card.dataset.key = version.key;
      const frame = element9("button", "dialkit-version-card-frame");
      if (options.picture) {
        const picture = element9("div", "dialkit-version-card-picture");
        frame.append(picture);
        releases.push(options.picture(version.key, picture, frame));
      } else if (version.thumbnail) {
        const img = element9("img");
        img.src = version.thumbnail.src;
        img.alt = "";
        img.draggable = false;
        img.decoding = "sync";
        frame.append(img);
      }
      const label = element9("span", "dialkit-version-card-label");
      label.textContent = version.name;
      if (options.canRename?.(version.key) !== false) {
        label.title = "Double-click to rename";
        label.addEventListener("dblclick", () => editLabel(version.key, label, frame));
      }
      syncVersionBadge(frame, version.name, version.badge);
      card.append(frame, label);
      frame.addEventListener("click", () => pick2(version.key));
      frame.addEventListener("focus", () => {
        focusKey = version.key;
      });
      cards.set(version.key, card);
      grid.append(card);
    }
    reserveDialKitSpace();
  };
  const editLabel = (key, label, frame) => {
    if (closing || !options.onRename) return;
    const previous = versions.find((v) => v.key === key)?.name ?? label.textContent ?? "";
    const input = element9("input", "dialkit-version-card-input");
    input.value = previous;
    input.setAttribute("aria-label", `${word.singular} name`);
    let done = false;
    const end = (save) => {
      if (done) return;
      done = true;
      const name = input.value.trim();
      if (save && name && name !== previous) {
        versions = versions.map((v) => v.key === key ? { ...v, name } : v);
        options.onRename(key, name);
        label.textContent = name;
        frame.setAttribute("aria-label", name);
      }
      input.replaceWith(label);
      frame.focus({ preventScroll: true });
    };
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        end(true);
      } else if (e.key === "Escape") {
        e.preventDefault();
        end(false);
      }
    });
    input.addEventListener("blur", () => end(true));
    label.replaceWith(input);
    input.focus();
    input.select();
  };
  const reserveDialKitSpace = () => {
    if (host) return;
    const panel = document.querySelector('.dialkit-panel:not([data-mode="inline"])');
    const rect = panel?.getBoundingClientRect();
    const gutter = 32;
    scroller.style.paddingRight = "";
    scroller.style.paddingLeft = "";
    if (!rect || rect.width === 0) return;
    if (rect.left > window.innerWidth / 2) scroller.style.paddingRight = `${window.innerWidth - rect.left + gutter}px`;
    else scroller.style.paddingLeft = `${rect.right + gutter}px`;
  };
  const zoomedInto = (key) => {
    const card = cards.get(key);
    if (!card) return null;
    const prev = grid.style.transform;
    grid.style.transform = "none";
    const home = card.getBoundingClientRect();
    const origin = grid.getBoundingClientRect();
    grid.style.transform = prev;
    const area = overlay.getBoundingClientRect();
    const s = area.width / home.width;
    const tx = area.x - origin.x - s * (home.x - origin.x);
    const ty = area.y - origin.y - s * (home.y - origin.y);
    return `translate3d(${tx}px, ${ty}px, 0) scale(${s})`;
  };
  const animateTo = (transform, scene) => {
    const style = getComputedStyle(grid);
    const from = {
      transform: style.transform === "none" ? "translate3d(0px, 0px, 0) scale(1)" : style.transform,
      scene: parseFloat(getComputedStyle(overlay).getPropertyValue("--dialkit-scene")) || 0,
      radius: style.getPropertyValue("--dialkit-card-radius").trim() || "0px"
    };
    animations.forEach((a) => a.cancel());
    const scale = scaleOf2(transform);
    const timing = {
      duration: reduceMotion ? 0 : GALLERY_SPRING.duration * 1e3,
      easing: GALLERY_SPRING.easing,
      fill: "forwards"
    };
    overlay.dataset.animating = "true";
    animations = [
      grid.animate([
        { transform: from.transform, "--dialkit-card-radius": from.radius },
        { transform, "--dialkit-card-radius": `${cardRadius * scene / scale}px` }
      ], timing),
      overlay.animate([{ "--dialkit-scene": from.scene }, { "--dialkit-scene": scene }], timing)
    ];
    return Promise.all(animations.map((a) => a.finished)).then(
      () => {
        delete overlay.dataset.animating;
      },
      () => {
      }
      // superseded by a newer transition
    );
  };
  const stopScroll = () => {
    releaseScroll?.();
    releaseScroll = void 0;
  };
  const finish = () => {
    stopScroll();
    window.removeEventListener("keydown", onKey, true);
    window.removeEventListener("resize", onResize);
    if (current === handle) current = null;
    const fade = overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: reduceMotion ? 0 : SETTLE_FADE_MS,
      easing: "linear",
      fill: "forwards"
    });
    fade.onfinish = () => {
      stopEdges();
      releasePictures();
      overlay.remove();
    };
    options.onClose?.();
  };
  const choose = (key, clicked = false) => {
    if (closing) return;
    closing = true;
    stopScroll();
    overlay.dataset.closing = "true";
    if (clicked || key !== activeKey) {
      options.onSelect(key);
      activeKey = key;
    }
    const target = zoomedInto(key);
    if (!target) {
      finish();
      return;
    }
    let done = false;
    const settle = () => {
      if (!done) {
        done = true;
        finish();
      }
    };
    animateTo(target, 0).then(settle);
    setTimeout(settle, GALLERY_SPRING.duration * 750);
  };
  let asking = false;
  const pick2 = (key) => {
    if (closing || asking) return;
    const allowed = options.beforeSelect?.(key) ?? true;
    if (allowed === true) {
      choose(key, true);
      return;
    }
    if (allowed === false) return;
    asking = true;
    allowed.then((ok) => {
      asking = false;
      if (ok) choose(key, true);
    }, () => {
      asking = false;
    });
  };
  const onKey = (e) => {
    if (e.target instanceof HTMLInputElement && overlay.contains(e.target)) return;
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      choose(activeKey);
      return;
    }
    const columns = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    const arrows = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -columns, ArrowDown: columns };
    if (e.key in arrows) {
      e.preventDefault();
      const index = versions.findIndex((v) => v.key === focusKey);
      const next = versions[Math.max(0, Math.min(versions.length - 1, (index < 0 ? 0 : index) + arrows[e.key]))];
      focusCard(next.key);
    }
  };
  const onResize = () => {
    if (closing) return;
    animations.forEach((a) => a.cancel());
    render();
  };
  close2.addEventListener("click", () => choose(activeKey));
  window.addEventListener("keydown", onKey, true);
  window.addEventListener("resize", onResize);
  overlay.style.setProperty("--dialkit-scene", "0");
  overlay.style.visibility = "hidden";
  (host ?? document.body).append(overlay);
  const cardRadius = host && parseFloat(getComputedStyle(overlay).getPropertyValue("--dial-pictures-radius")) || CARD_RADIUS;
  if (host) overlay.style.setProperty("--dialkit-card-radius", `${cardRadius}px`);
  render();
  const anchor = cards.get(activeKey);
  if (anchor) scroller.scrollTop = Math.max(0, anchor.offsetTop - (scroller.clientHeight - anchor.offsetHeight) / 2);
  const stopEdges = observeScrollEdges(scroller, () => overlay.dataset.animating === "true");
  const start = zoomedInto(activeKey);
  if (start) {
    grid.style.transform = start;
    grid.style.setProperty("--dialkit-card-radius", "0px");
  }
  overlay.style.visibility = "";
  animateTo("translate3d(0px, 0px, 0) scale(1)", 1).then(() => {
    if (closing) return;
    overlay.style.setProperty("--dialkit-scene", "1");
    grid.style.transform = "";
    grid.style.removeProperty("--dialkit-card-radius");
    animations.forEach((a) => a.cancel());
    animations = [];
    scroller.dispatchEvent(new Event("scroll"));
    releaseScroll = options.scroll?.(scroller, grid);
  });
  focusCard(activeKey, { preventScroll: true });
  const handle = {
    select: (key) => choose(key),
    dismiss: () => choose(activeKey),
    close: () => {
      if (closing) return;
      closing = true;
      animations.forEach((a) => a.cancel());
      finish();
    },
    update: (next, nextActive) => {
      const changed = next.length !== versions.length || next.some((version, index) => version.key !== versions[index]?.key || version.name !== versions[index]?.name);
      versions = next;
      activeKey = nextActive;
      for (const version of versions) {
        const frame = cards.get(version.key)?.querySelector(".dialkit-version-card-frame");
        if (frame) syncVersionBadge(frame, version.name, version.badge);
      }
      if (options.picture) {
        if (changed && !closing) render();
        return;
      }
      for (const version of versions) {
        const img = cards.get(version.key)?.querySelector("img");
        if (img && version.thumbnail && img.src !== version.thumbnail.src) img.src = version.thumbnail.src;
      }
    }
  };
  current = handle;
  return handle;
}
function scaleOf2(transform) {
  const match = /scale\(([^)]+)\)/.exec(transform);
  return match ? parseFloat(match[1]) : 1;
}
var registered = false;
function registerSceneProperties() {
  if (registered || typeof CSS === "undefined" || !("registerProperty" in CSS)) return;
  registered = true;
  for (const [name, syntax, initialValue] of [
    ["--dialkit-scene", "<number>", "1"],
    ["--dialkit-card-radius", "<length>", `${CARD_RADIUS}px`]
  ]) {
    try {
      CSS.registerProperty({ name, syntax, inherits: true, initialValue });
    } catch {
    }
  }
}
function columnsFor(count, width) {
  const max = width >= 1100 ? 3 : width >= 680 ? 2 : 1;
  return Math.max(1, Math.min(max, Math.max(count, 2)));
}

// src/versions/controller.ts
var SETTLE_DELAY_MS = 900;
function listVersions(panelId) {
  const thumbnails = ThumbnailStore.getAll(panelId);
  const presets = DialStore.getPresets(panelId);
  const base = DialStore.showsBasePreset(panelId) ? [{ key: BASE_VERSION, presetId: null, name: DialStore.getBaseName(panelId), thumbnail: thumbnails[BASE_VERSION] }] : [];
  return [
    ...base,
    ...presets.map((preset, index) => {
      const badge = DialStore.getPresetBadge(panelId, preset.id);
      return {
        key: preset.id,
        presetId: preset.id,
        name: DialStore.getPresetLabel(panelId, preset, index),
        locked: preset.locked,
        thumbnail: thumbnails[preset.id],
        ...badge ? { badge } : {}
      };
    })
  ];
}
function selectVersion(panelId, key) {
  if (key === BASE_VERSION) DialStore.clearActivePreset(panelId);
  else DialStore.loadPreset(panelId, key);
}
function showsVersionStrip(panelId, count) {
  return count >= (DialStore.showsBasePreset(panelId) ? 2 : 1);
}
function confirmVersion(panelId, key) {
  return DialStore.confirmPresetSwitch(panelId, key === BASE_VERSION ? null : key);
}
function pickVersion(panelId, key) {
  return DialStore.switchPresetFromClick(panelId, key === BASE_VERSION ? null : key, () => selectVersion(panelId, key));
}
function renameVersion(panelId, key, name) {
  if (key === BASE_VERSION) DialStore.renamePreset(panelId, null, name);
  else DialStore.renamePresetFromLabel(panelId, key, name);
}
function deleteVersion(panelId, key) {
  if (key === BASE_VERSION || DialStore.getPresets(panelId).find((p) => p.id === key)?.locked) return;
  DialStore.deletePreset(panelId, key);
  ThumbnailStore.delete(panelId, key);
}
function watchVersionThumbnails(panelId) {
  const activeKey = () => versionKey(DialStore.getActivePresetId(panelId));
  const valuesOf = () => JSON.stringify(DialStore.getValues(panelId));
  const comparing = () => DialStore.getPresets(panelId).length > 0;
  let timer;
  let lastValues = valuesOf();
  let lastKey = activeKey();
  let capturing = null;
  let stopped = false;
  const capture = () => {
    capturing ?? (capturing = (async () => {
      const key = activeKey();
      const values = valuesOf();
      const result = await captureViewport();
      if (!result || stopped || key !== activeKey()) return;
      ThumbnailStore.set(panelId, key, result.thumbnail);
      if (valuesOf() !== values) ThumbnailStore.markStale(panelId, key);
    })().finally(() => {
      capturing = null;
    }));
    return capturing;
  };
  const flush = async () => {
    await capturing;
    const key = activeKey();
    if (!ThumbnailStore.get(panelId, key) || ThumbnailStore.isStale(panelId, key)) await capture();
  };
  const captureMissingSoon = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (stopped || !comparing() || ThumbnailStore.get(panelId, activeKey())) return;
      if (document.querySelector(".dialkit-version-overlay, .dialkit-appshot")) {
        captureMissingSoon();
        return;
      }
      void capture();
    }, SETTLE_DELAY_MS);
  };
  const unsubscribe = DialStore.subscribe(panelId, () => {
    const values = valuesOf();
    const key = activeKey();
    if (key !== lastKey) captureMissingSoon();
    else if (values !== lastValues) ThumbnailStore.markStale(panelId, key);
    lastValues = values;
    lastKey = key;
  });
  ThumbnailStore.prune(panelId, [BASE_VERSION, ...DialStore.getPresets(panelId).map((p) => p.id)]);
  ThumbnailStore.markStale(panelId, lastKey);
  captureMissingSoon();
  return {
    flush,
    stop: () => {
      stopped = true;
      clearTimeout(timer);
      unsubscribe();
    }
  };
}
function openVersionsOverview(panelId, theme, onClose) {
  const key = versionKey(DialStore.getActivePresetId(panelId));
  const handle = openVersionGrid({
    versions: listVersions(panelId),
    activeKey: key,
    theme,
    word: DialStore.getPresetWord(panelId),
    beforeSelect: (next) => confirmVersion(panelId, next),
    onSelect: (next) => selectVersion(panelId, next),
    onRename: (next, name) => renameVersion(panelId, next, name),
    onClose: () => {
      stop2();
      onClose?.();
    }
  });
  const stop2 = ThumbnailStore.subscribe(() => {
    handle.update(listVersions(panelId), versionKey(DialStore.getActivePresetId(panelId)));
  });
  return handle;
}

// src/versions/gallery.ts
function mountVersionGallery(host, initial) {
  let props = initial;
  let overview = null;
  let opening = false;
  let saving = false;
  let editing = null;
  let switchingTo = null;
  let destroyed = false;
  const root = element9("div", "dialkit-versions");
  const actions = element9("div", "dialkit-versions-actions");
  const save = element9("button", "dialkit-versions-button");
  save.dataset.primary = "true";
  const saveText = document.createTextNode("Save version");
  save.append(icon2(ICON_PLUS, "", "0 0 24 24"), saveText);
  const toggle = element9("button", "dialkit-versions-button");
  toggle.dataset.icon = "true";
  const grid = svg("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true" });
  for (const d of ICON_GRID) grid.append(svg("path", { d }));
  toggle.append(grid);
  actions.append(save, toggle);
  const strip = element9("div", "dialkit-versions-strip");
  strip.setAttribute("role", "listbox");
  strip.setAttribute("aria-label", "Versions");
  root.append(actions, strip);
  host.prepend(root);
  const thumbs = /* @__PURE__ */ new Map();
  const syncCopy = (disabled) => {
    const panel = root.closest(".dialkit-folder");
    panel?.toggleAttribute("data-version-overview", disabled);
    const copy = panel?.querySelector(".dialkit-toolbar-primary[data-wide]");
    if (copy) copy.disabled = disabled;
  };
  const render = () => {
    const { panelId } = props;
    const versions = listVersions(panelId);
    const activeKey = versionKey(DialStore.getActivePresetId(panelId));
    const arrival = ArrivalStore.get(panelId);
    const many = versions.length > 1;
    const word = DialStore.getPresetWord(panelId);
    const hints = presetHints(word);
    const text = DialStore.getSaveLabel(panelId) ?? `Save ${word.singular.toLowerCase()}`;
    if (saveText.data !== text) saveText.data = text;
    setHint(save, hints.saveVersion);
    setHint(toggle, hints.allVersions);
    strip.setAttribute("aria-label", word.plural);
    root.dataset.panel = panelId;
    toggle.hidden = !many;
    toggle.setAttribute("aria-pressed", String(!!overview || opening));
    root.toggleAttribute("data-overview", !!overview);
    syncCopy(!!overview);
    save.disabled = !!overview || opening;
    toggle.setAttribute("aria-label", `All ${word.plural.toLowerCase()} (${versions.length})`);
    strip.hidden = !showsVersionStrip(panelId, versions.length);
    const keys = new Set(versions.map((v) => v.key));
    for (const [key, node] of thumbs) {
      if (!keys.has(key)) {
        removeThumb(node);
        thumbs.delete(key);
      }
    }
    versions.forEach((version, index) => {
      const node = thumbs.get(version.key) ?? createThumb(version.key);
      const frame = node.firstElementChild;
      node.dataset.active = String(version.key === activeKey);
      node.dataset.locked = String(!!version.locked);
      frame.setAttribute("aria-selected", String(version.key === activeKey));
      syncVersionBadge(frame, version.name, version.badge);
      setHint(node, hints.version);
      if (arrival?.key === version.key) node.dataset.arrival = arrival.stage;
      else delete node.dataset.arrival;
      const img = frame.querySelector("img");
      if (version.thumbnail && img?.getAttribute("src") !== version.thumbnail.src) {
        const next = img ?? element9("img");
        next.alt = "";
        next.draggable = false;
        next.src = version.thumbnail.src;
        if (!img) frame.append(next);
      }
      const label = node.querySelector(".dialkit-version-thumb-label");
      if (label && editing !== version.key) label.textContent = version.name;
      const remove = node.querySelector(".dialkit-version-thumb-delete");
      if (remove) {
        remove.setAttribute("aria-label", `Delete ${version.name}`);
        setHint(remove, hints.deleteVersion);
      }
      if (strip.children[index] !== node) strip.insertBefore(node, strip.children[index] ?? null);
    });
  };
  const createThumb = (key) => {
    const node = element9("div", "dialkit-version-thumb");
    node.dataset.version = key;
    const frame = element9("button", "dialkit-version-thumb-frame");
    frame.setAttribute("role", "option");
    const pick2 = () => {
      if (overview) overview.select(key);
      else void switchTo(key);
    };
    frame.addEventListener("click", () => {
      const allowed = confirmVersion(props.panelId, key);
      if (allowed === true) pick2();
      else if (allowed !== false) void allowed.then((ok) => {
        if (ok && !destroyed) pick2();
      }, () => {
      });
    });
    const label = element9("span", "dialkit-version-thumb-label");
    label.addEventListener("dblclick", () => rename(key, label));
    node.append(frame, label);
    if (key !== versionKey(null)) {
      const remove = element9("button", "dialkit-version-thumb-delete");
      remove.append(icon2(ICON_CLOSE));
      remove.addEventListener("click", () => deleteVersion(props.panelId, key));
      node.append(remove);
    }
    thumbs.set(key, node);
    return node;
  };
  const removeThumb = (node) => {
    setHint(node, void 0);
    const remove = node.querySelector(".dialkit-version-thumb-delete");
    if (remove) setHint(remove, void 0);
    node.remove();
  };
  const rename = (key, label) => {
    const current2 = listVersions(props.panelId).find((v) => v.key === key)?.name ?? "";
    const input = element9("input", "dialkit-version-thumb-label dialkit-version-thumb-input");
    input.value = current2;
    input.setAttribute("aria-label", `${DialStore.getPresetWord(props.panelId).singular} name`);
    editing = key;
    let done = false;
    const end = (commit) => {
      if (done) return;
      done = true;
      editing = null;
      input.replaceWith(label);
      if (commit) renameVersion(props.panelId, key, input.value);
      render();
    };
    input.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.key === "Enter") end(true);
      else if (e.key === "Escape") end(false);
    });
    input.addEventListener("blur", () => end(true));
    label.replaceWith(input);
    input.focus();
    input.select();
  };
  const switchTo = async (key) => {
    if (switchingTo !== null) {
      switchingTo = key;
      return;
    }
    if (key === versionKey(DialStore.getActivePresetId(props.panelId))) return;
    switchingTo = key;
    await watcher.flush();
    const next = switchingTo;
    switchingTo = null;
    if (!destroyed) selectVersion(props.panelId, next);
  };
  save.addEventListener("click", async () => {
    if (saving || overview || opening) return;
    saving = true;
    try {
      await saveVersionWithAppshot(props.panelId, async (key) => {
        await new Promise(requestAnimationFrame);
        const slot = thumbs.get(key)?.querySelector(".dialkit-version-thumb-frame") ?? null;
        slot?.scrollIntoView({ block: "nearest", inline: "nearest" });
        return slot;
      });
    } finally {
      saving = false;
    }
  });
  toggle.addEventListener("click", async () => {
    if (overview) {
      overview.dismiss();
      return;
    }
    if (opening) return;
    opening = true;
    render();
    await watcher.flush();
    opening = false;
    if (destroyed) return;
    overview = openVersionsOverview(props.panelId, props.theme, () => {
      overview = null;
      render();
    });
    render();
  });
  const syncAspect = () => root.style.setProperty("--dialkit-version-aspect", String(window.innerWidth / window.innerHeight));
  syncAspect();
  window.addEventListener("resize", syncAspect);
  let watcher = watchVersionThumbnails(props.panelId);
  let stopStore = DialStore.subscribe(props.panelId, render);
  const stopThumbnails = ThumbnailStore.subscribe(render);
  const stopArrivals = ArrivalStore.subscribe(render);
  render();
  return {
    update(next) {
      if (next.panelId !== props.panelId) {
        watcher.stop();
        stopStore();
        thumbs.forEach(removeThumb);
        thumbs.clear();
        watcher = watchVersionThumbnails(next.panelId);
        stopStore = DialStore.subscribe(next.panelId, render);
      }
      props = next;
      render();
    },
    destroy() {
      destroyed = true;
      overview?.close();
      syncCopy(false);
      watcher.stop();
      stopStore();
      stopThumbnails();
      stopArrivals();
      window.removeEventListener("resize", syncAspect);
      thumbs.forEach(removeThumb);
      setHint(save, void 0);
      setHint(toggle, void 0);
      root.remove();
    }
  };
}

// src/components/VersionGallery.tsx
var import_jsx_runtime28 = require("react/jsx-runtime");
function VersionGallery(props) {
  const hostRef = (0, import_react35.useRef)(null);
  const galleryRef = (0, import_react35.useRef)(null);
  (0, import_react35.useLayoutEffect)(() => {
    const gallery = mountVersionGallery(hostRef.current, props);
    galleryRef.current = gallery;
    return () => {
      gallery.destroy();
      galleryRef.current = null;
    };
  }, []);
  (0, import_react35.useLayoutEffect)(() => {
    galleryRef.current?.update(props);
  }, [props.panelId, props.theme]);
  return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { ref: hostRef, className: "dialkit-versions-host" });
}

// src/components/Panel.tsx
var import_jsx_runtime29 = require("react/jsx-runtime");
var NO_PRESETS = [];
function Panel({ panel, defaultOpen = true, inline = false, accordion = false, openFolder, onOpenFolderChange, onOpenChange, variant = "root", toolbarExtra, versions = "thumbnails", theme, beside }) {
  const [copied, setCopied] = (0, import_react36.useState)(false);
  useHints(true);
  const copyTimeout = (0, import_react36.useRef)();
  (0, import_react36.useEffect)(() => () => clearTimeout(copyTimeout.current), []);
  const subscribe2 = (0, import_react36.useCallback)(
    (callback) => DialStore.subscribe(panel.id, callback),
    [panel.id]
  );
  const getOpenSnapshot = (0, import_react36.useCallback)(
    () => DialStore.getPanelOpen(panel.id),
    [panel.id]
  );
  const getPresetsSnapshot = (0, import_react36.useCallback)(() => {
    const list = DialStore.getPresets(panel.id);
    return list.length === 0 ? NO_PRESETS : list;
  }, [panel.id]);
  const getActivePresetSnapshot = (0, import_react36.useCallback)(
    () => DialStore.getActivePresetId(panel.id),
    [panel.id]
  );
  const storeOpen = (0, import_react36.useSyncExternalStore)(subscribe2, getOpenSnapshot, getOpenSnapshot);
  const isOpen = storeOpen ?? defaultOpen;
  (0, import_react36.useEffect)(() => {
    DialStore.initPanelOpen(panel.id, defaultOpen);
  }, [panel.id, defaultOpen]);
  const presets = (0, import_react36.useSyncExternalStore)(subscribe2, getPresetsSnapshot, getPresetsSnapshot);
  const activePresetId = (0, import_react36.useSyncExternalStore)(subscribe2, getActivePresetSnapshot, getActivePresetSnapshot);
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildCopyInstruction("useDialKit", panel.name, DialStore.getValues(panel.id)));
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(copyTimeout.current);
    copyTimeout.current = setTimeout(() => setCopied(false), 1500);
  };
  const handleOpenChange = (0, import_react36.useCallback)((open) => {
    DialStore.setPanelOpen(panel.id, open);
    onOpenChange?.(open);
  }, [onOpenChange, panel.id]);
  const renderControls = () => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
    versions !== "menu" && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(VersionGallery, { panelId: panel.id, theme }),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
      ControlRenderer,
      {
        panelId: panel.id,
        controls: panel.controls,
        openFolder: accordion ? resolveOpenFolder(panel.controls, openFolder) : void 0,
        onOpenFolderChange,
        animateControls: true
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(HintTip, {})
  ] });
  const iconTransition = { type: "spring", visualDuration: 0.4, bounce: 0.1 };
  const toolbar = /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
    versions === "menu" && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
      PresetManager,
      {
        panelId: panel.id,
        presets,
        activePresetId
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
      import_react37.motion.button,
      {
        className: "dialkit-toolbar-add dialkit-toolbar-primary",
        "data-wide": versions !== "menu" ? "true" : void 0,
        onClick: handleCopy,
        "aria-label": "Copy parameters",
        "data-hint": HINTS.copy,
        whileTap: { scale: versions !== "menu" ? 0.98 : 0.9 },
        transition: { type: "spring", visualDuration: 0.15, bounce: 0.3 },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { style: { position: "relative", width: 16, height: 16 }, children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_react37.AnimatePresence, { initial: false, mode: "wait", children: copied ? /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
            import_react37.motion.svg,
            {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              style: { position: "absolute", inset: 0, width: 16, height: 16, color: "inherit" },
              initial: { scale: 0.8, opacity: 0 },
              animate: { scale: 1, opacity: 1 },
              exit: { scale: 0.8, opacity: 0 },
              transition: { duration: 0.08 },
              children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("path", { d: ICON_CHECK })
            },
            "check"
          ) : /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
            import_react37.motion.svg,
            {
              viewBox: "0 0 24 24",
              fill: "none",
              style: { position: "absolute", inset: 0, width: 16, height: 16, color: "inherit" },
              initial: { scale: 0.8, opacity: 0 },
              animate: { scale: 1, opacity: 1 },
              exit: { scale: 0.8, opacity: 0 },
              transition: { duration: 0.08 },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("path", { d: ICON_CLIPBOARD_PLAIN.board, stroke: "currentColor", strokeWidth: "2", strokeLinejoin: "round" }),
                /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("path", { d: ICON_CLIPBOARD_PLAIN.body, stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" })
              ]
            },
            "clipboard"
          ) }) }),
          versions !== "menu" && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: copied ? "Copied" : "Copy parameters" })
        ]
      }
    ),
    toolbarExtra
  ] });
  if (variant === "toolbar") return toolbar;
  if (variant === "section") {
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Folder, { title: panel.name, open: isOpen, onOpenChange: handleOpenChange, toolbar, hint: panel.hint, children: renderControls() });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "dialkit-panel-wrapper", "data-beside": beside, children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(Folder, { title: panel.name, open: isOpen, isRoot: true, inline, onOpenChange: handleOpenChange, onClose: panel.onClose, toolbar: panel.toolbar === false ? void 0 : toolbar, hint: panel.hint, children: renderControls() }) });
}

// src/components/Timeline/TimelineToggleButton.tsx
var import_react38 = require("react");
var import_react39 = require("motion/react");

// src/store/TimelineUiStore.ts
var TimelineUiStoreClass = class {
  constructor() {
    this.visible = true;
    this.initialized = false;
    this.controllers = /* @__PURE__ */ new Map();
    this.listeners = /* @__PURE__ */ new Set();
  }
  getVisible() {
    for (const controller of this.controllers.values()) {
      if (controller.visible !== void 0) return controller.visible;
    }
    return this.visible;
  }
  registerController(id, controller) {
    const previous = this.getVisible();
    if (!this.initialized) {
      this.visible = controller.defaultVisible;
      this.initialized = true;
    }
    this.controllers.set(id, controller);
    if (previous !== this.getVisible()) this.notify();
    return () => {
      const before = this.getVisible();
      this.controllers.delete(id);
      if (this.controllers.size === 0) this.initialized = false;
      if (before !== this.getVisible()) this.notify();
    };
  }
  updateController(id, controller) {
    if (!this.controllers.has(id)) return;
    const previous = this.getVisible();
    this.controllers.set(id, controller);
    if (previous !== this.getVisible()) this.notify();
  }
  requestVisible(visible) {
    const current2 = this.getVisible();
    if (current2 === visible) return;
    const controlled = Array.from(this.controllers.values()).filter(
      (controller) => controller.visible !== void 0
    );
    if (controlled.length > 0) {
      controlled.forEach((controller) => controller.onVisibilityChange?.(visible));
      return;
    }
    this.visible = visible;
    this.controllers.forEach((controller) => controller.onVisibilityChange?.(visible));
    this.notify();
  }
  toggle() {
    this.requestVisible(!this.getVisible());
  }
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  notify() {
    this.listeners.forEach((listener) => listener());
  }
};
var TimelineUiStore = /* @__PURE__ */ new TimelineUiStoreClass();

// src/components/Timeline/TimelineToggleButton.tsx
var import_jsx_runtime30 = require("react/jsx-runtime");
function TimelineToggleButton() {
  const subscribe2 = (0, import_react38.useCallback)(
    (listener) => TimelineUiStore.subscribe(listener),
    []
  );
  const getVisible = (0, import_react38.useCallback)(() => TimelineUiStore.getVisible(), []);
  const visible = (0, import_react38.useSyncExternalStore)(subscribe2, getVisible, getVisible);
  const label = visible ? "Hide timeline" : "Show timeline";
  return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
    import_react39.motion.button,
    {
      className: "dialkit-toolbar-add dialkit-timeline-toolbar-toggle",
      "data-active": visible || void 0,
      "aria-pressed": visible,
      "aria-label": label,
      onClick: () => TimelineUiStore.toggle(),
      whileTap: { scale: 0.9 },
      transition: { type: "spring", visualDuration: 0.15, bounce: 0.3 },
      children: /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", children: ICON_TIMELINE.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("path", { d, fill: "currentColor" }, i)) })
    }
  );
}

// src/pointer-focus.ts
var MODIFIERS = /* @__PURE__ */ new Set(["Alt", "Control", "Meta", "Shift"]);
var observers = 0;
var fromPointer = false;
var unobserve;
function fitSliderInput(target) {
  const input = target;
  if (input?.classList?.contains("dialkit-slider-input")) input.style.width = `${Math.max(input.value.length, 1)}ch`;
}
function observePointerFocus() {
  if (typeof document === "undefined") return () => {
  };
  if (observers++ === 0) {
    const pointerDown = () => {
      fromPointer = true;
    };
    const keyDown = (event) => {
      if (!MODIFIERS.has(event.key)) fromPointer = false;
    };
    const focusIn = (event) => {
      const target = event.target;
      if (fromPointer && target.closest?.(".dialkit-root")) target.setAttribute("data-pointer-focus", "");
      fitSliderInput(target);
    };
    const input = (event) => fitSliderInput(event.target);
    const click = (event) => {
      const header = event.target.closest?.(".dialkit-root .dialkit-folder-header-top");
      if (event.detail > 0 && header && header === document.activeElement) header.blur();
    };
    const focusOut = (event) => {
      const target = event.target;
      if (target !== document.activeElement) target.removeAttribute?.("data-pointer-focus");
    };
    document.addEventListener("pointerdown", pointerDown, true);
    document.addEventListener("keydown", keyDown, true);
    document.addEventListener("focusin", focusIn, true);
    document.addEventListener("focusout", focusOut, true);
    document.addEventListener("input", input, true);
    document.addEventListener("click", click, true);
    unobserve = () => {
      document.removeEventListener("pointerdown", pointerDown, true);
      document.removeEventListener("keydown", keyDown, true);
      document.removeEventListener("focusin", focusIn, true);
      document.removeEventListener("focusout", focusOut, true);
      document.removeEventListener("input", input, true);
      document.removeEventListener("click", click, true);
      fromPointer = false;
    };
  }
  let observing = true;
  return () => {
    if (!observing) return;
    observing = false;
    if (--observers === 0) {
      unobserve?.();
      unobserve = void 0;
    }
  };
}

// src/panel-drag.ts
var PANEL_DRAG_THRESHOLD = 8;
var COLLAPSED_PANEL_SIZE = 42;
var DRAG_EXCLUSION_SELECTOR = [
  ".dialkit-panel-icon",
  ".dialkit-panel-toolbar",
  "button",
  "input",
  "select",
  "textarea",
  "a",
  '[role="button"]',
  '[contenteditable="true"]'
].join(",");
function getPanelDragHandle(target, panel) {
  if (!(target instanceof Element) || !panel) return null;
  const inner = target.closest(".dialkit-panel-inner");
  if (!inner || !panel.contains(inner)) return null;
  if (inner.getAttribute("data-collapsed") === "true") {
    return inner;
  }
  const header = target.closest(".dialkit-panel-header");
  if (!header || !inner.contains(header)) return null;
  if (target.closest(DRAG_EXCLUSION_SELECTOR)) return null;
  return header;
}
function getPanelDragStart(pointerX, pointerY, panel) {
  const rect = panel.getBoundingClientRect();
  return {
    pointerX,
    pointerY,
    elX: rect.left,
    elY: rect.top
  };
}
function getPanelDragOffset(start, pointerX, pointerY) {
  return {
    x: start.elX + pointerX - start.pointerX,
    y: start.elY + pointerY - start.pointerY
  };
}
function hasPanelDragMoved(start, pointerX, pointerY) {
  const dx = pointerX - start.pointerX;
  const dy = pointerY - start.pointerY;
  return Math.hypot(dx, dy) >= PANEL_DRAG_THRESHOLD;
}
function getPanelOriginX(position, offset, viewportWidth = typeof window !== "undefined" ? window.innerWidth : void 0) {
  if (offset && viewportWidth) {
    return offset.x + COLLAPSED_PANEL_SIZE / 2 < viewportWidth / 2 ? "left" : "right";
  }
  return position.endsWith("left") ? "left" : "right";
}
function getPanelOriginY(position, offset, viewportHeight = typeof window !== "undefined" ? window.innerHeight : void 0) {
  if (offset && viewportHeight) {
    return offset.y + COLLAPSED_PANEL_SIZE / 2 < viewportHeight / 2 ? "top" : "bottom";
  }
  return position.startsWith("bottom") ? "bottom" : "top";
}
function getPanelCorner(position, offset, viewportWidth = typeof window !== "undefined" ? window.innerWidth : void 0, viewportHeight = typeof window !== "undefined" ? window.innerHeight : void 0) {
  return `${getPanelOriginY(position, offset, viewportHeight)}-${getPanelOriginX(position, offset, viewportWidth)}`;
}
function blockPanelDragClick(handle) {
  const blocker = (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    event.stopPropagation();
  };
  handle.addEventListener("click", blocker, { capture: true, once: true });
  window.setTimeout(() => {
    handle.removeEventListener("click", blocker, true);
  }, 0);
}
function capturePanelPointer(handle, pointerId) {
  try {
    handle.setPointerCapture(pointerId);
  } catch (error) {
    if (!(error instanceof DOMException) || !["NotFoundError", "InvalidStateError"].includes(error.name)) throw error;
  }
}
function releasePanelPointer(handle, pointerId) {
  try {
    if (handle.hasPointerCapture(pointerId)) handle.releasePointerCapture(pointerId);
  } catch (error) {
    if (!(error instanceof DOMException) || !["NotFoundError", "InvalidStateError"].includes(error.name)) throw error;
  }
}

// src/components/DialRoot.tsx
var import_jsx_runtime31 = require("react/jsx-runtime");
function rootPanels() {
  const panels = DialStore.getPanels("panel");
  return panels.some((panel) => DialStore.isPanelInPopover(panel.name)) ? panels.filter((panel) => !DialStore.isPanelInPopover(panel.name)) : panels;
}
function DialRoot({ position = "top-right", defaultOpen = true, mode = "popover", theme = "system", productionEnabled = isDevDefault, versions = "thumbnails", accordion = false, onOpenChange, include, toolbarActions }) {
  if (!productionEnabled) return null;
  const [allPanels, setPanels] = (0, import_react40.useState)([]);
  const [timelineCount, setTimelineCount] = (0, import_react40.useState)(0);
  const [mounted, setMounted] = (0, import_react40.useState)(false);
  const inline = mode === "inline";
  const [shellOpen, setShellOpen] = (0, import_react40.useState)(inline || defaultOpen);
  const shellOpenRef = (0, import_react40.useRef)(shellOpen);
  const [groupOpen, setGroupOpen] = (0, import_react40.useState)({});
  const panelRef = (0, import_react40.useRef)(null);
  const [dragOffset, setDragOffset] = (0, import_react40.useState)(null);
  const [activePosition, setActivePosition] = (0, import_react40.useState)(position);
  const lastDragOffset = (0, import_react40.useRef)(null);
  const draggingRef = (0, import_react40.useRef)(false);
  const dragStartRef = (0, import_react40.useRef)(null);
  const didDragRef = (0, import_react40.useRef)(false);
  const dragTargetRef = (0, import_react40.useRef)(null);
  const panelOpenStatesRef = (0, import_react40.useRef)(/* @__PURE__ */ new Map());
  const rootOpenRef = (0, import_react40.useRef)(null);
  const [openFolders, setOpenFolders] = (0, import_react40.useState)({});
  const setOpenFolder = (id, path) => setOpenFolders((prev) => ({ ...prev, [id]: path }));
  (0, import_react40.useEffect)(() => observePointerFocus(), []);
  (0, import_react40.useEffect)(() => {
    setMounted(true);
    setPanels(rootPanels());
    setTimelineCount(TimelineStore.getTimelines().length);
    const unsubscribePanels = DialStore.subscribeGlobal(() => {
      setPanels(rootPanels());
    });
    const unsubscribeTimelines = TimelineStore.subscribeGlobal(() => {
      setTimelineCount(TimelineStore.getTimelines().length);
    });
    return () => {
      unsubscribePanels();
      unsubscribeTimelines();
    };
  }, []);
  const includeKey = JSON.stringify(include ?? null);
  const panels = (0, import_react40.useMemo)(() => filterRootPanels(allPanels, include), [allPanels, includeKey]);
  const slots = (0, import_react40.useMemo)(() => layoutRootPanels(panels, { placeBeside: !inline }), [panels, inline]);
  const ungroupedIds = (0, import_react40.useMemo)(() => panels.filter((panel) => !panel.group && !panel.beside).map((panel) => panel.id), [panels]);
  const otherKeys = (0, import_react40.useMemo)(() => slots.flatMap(({ entry, beside }) => [
    ...entry.kind === "group" ? [entry.key] : entry.kind === "panel" && entry.panel.beside ? [entry.key] : [],
    ...beside.map((panel) => panel.id)
  ]), [slots]);
  const mergedUngrouped = slots.some(({ entry }) => entry.kind === "shell");
  (0, import_react40.useEffect)(() => {
    setOpenFolders((prev) => pruneOpenFolders(prev, allPanels.map((panel) => panel.id)));
  }, [allPanels]);
  (0, import_react40.useEffect)(() => {
    const fallbackOpen = inline || defaultOpen;
    const nextStates = /* @__PURE__ */ new Map();
    for (const key of [...ungroupedIds, ...otherKeys]) {
      nextStates.set(key, panelOpenStatesRef.current.get(key) ?? DialStore.getPanelOpen(key) ?? fallbackOpen);
    }
    panelOpenStatesRef.current = nextStates;
    rootOpenRef.current = Array.from(nextStates.values()).some(Boolean);
  }, [defaultOpen, inline, ungroupedIds, otherKeys]);
  const anyShellOpen = (0, import_react40.useCallback)((ungroupedOpen) => {
    const fallbackOpen = inline || defaultOpen;
    const stateOf = (key) => panelOpenStatesRef.current.get(key) ?? fallbackOpen;
    const ungrouped = ungroupedOpen ?? (mergedUngrouped ? shellOpenRef.current : ungroupedIds.some(stateOf));
    return ungrouped || otherKeys.some(stateOf);
  }, [defaultOpen, inline, mergedUngrouped, ungroupedIds, otherKeys]);
  (0, import_react40.useEffect)(() => {
    if (!panelRef.current || inline) return;
    const observer = new MutationObserver(() => {
      const inners = panelRef.current?.querySelectorAll(".dialkit-panel-inner");
      if (!inners || inners.length === 0) return;
      const collapsed = Array.from(inners).every(
        (el) => el.getAttribute("data-collapsed") === "true"
      );
      const currentDragOffset = dragOffset;
      if (!collapsed) {
        if (currentDragOffset) {
          lastDragOffset.current = currentDragOffset;
          setActivePosition(getPanelCorner(position, currentDragOffset));
        } else {
          setActivePosition(position);
        }
        setDragOffset(null);
      } else if (currentDragOffset) {
        lastDragOffset.current = currentDragOffset;
      } else if (lastDragOffset.current) {
        setDragOffset(lastDragOffset.current);
      }
    });
    observer.observe(panelRef.current, { subtree: true, attributes: true, attributeFilter: ["data-collapsed"] });
    return () => observer.disconnect();
  }, [inline, dragOffset, position]);
  const handlePointerDown = (0, import_react40.useCallback)((e) => {
    const panel = panelRef.current;
    const handle = getPanelDragHandle(e.target, panel);
    if (!panel || !handle) return;
    dragTargetRef.current = handle;
    dragStartRef.current = getPanelDragStart(e.clientX, e.clientY, panel);
    didDragRef.current = false;
    draggingRef.current = true;
    capturePanelPointer(handle, e.pointerId);
  }, []);
  const handlePointerMove = (0, import_react40.useCallback)((e) => {
    if (!draggingRef.current || !dragStartRef.current) return;
    if (!didDragRef.current && !hasPanelDragMoved(dragStartRef.current, e.clientX, e.clientY)) return;
    didDragRef.current = true;
    setDragOffset(getPanelDragOffset(dragStartRef.current, e.clientX, e.clientY));
  }, []);
  const handlePointerUp = (0, import_react40.useCallback)((e) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    dragStartRef.current = null;
    const dragTarget = dragTargetRef.current;
    if (dragTarget?.hasPointerCapture(e.pointerId)) {
      releasePanelPointer(dragTarget, e.pointerId);
    }
    if (didDragRef.current) {
      e.stopPropagation();
      if (dragTarget) {
        blockPanelDragClick(dragTarget);
      }
    }
    dragTargetRef.current = null;
  }, []);
  const handlePanelOpenChange = (0, import_react40.useCallback)((key, open) => {
    panelOpenStatesRef.current.set(key, open);
    const nextRootOpen = anyShellOpen();
    if (rootOpenRef.current === nextRootOpen) return;
    rootOpenRef.current = nextRootOpen;
    onOpenChange?.(nextRootOpen);
  }, [anyShellOpen, onOpenChange]);
  const handleRootOpenChange = (0, import_react40.useCallback)((open) => {
    setShellOpen(open);
    shellOpenRef.current = open;
    const nextRootOpen = anyShellOpen(open);
    if (rootOpenRef.current === nextRootOpen) return;
    rootOpenRef.current = nextRootOpen;
    onOpenChange?.(nextRootOpen);
  }, [anyShellOpen, onOpenChange]);
  const handleGroupOpenChange = (0, import_react40.useCallback)((group, open) => {
    setGroupOpen((prev) => prev[group] === open ? prev : { ...prev, [group]: open });
    handlePanelOpenChange(groupRootKey(group), open);
  }, [handlePanelOpenChange]);
  (0, import_react40.useEffect)(() => DialStore.subscribePanelOpen((id, open) => {
    for (const { entry, beside } of slots) {
      if (beside.some((panel) => panel.id === id) || entry.kind === "panel" && entry.panel.id === id) {
        handlePanelOpenChange(id, open);
        return;
      }
      if (entry.kind !== "panel" && entry.panels.some((panel) => panel.id === id)) {
        if (!open) return;
        if (entry.kind === "shell") handleRootOpenChange(true);
        else handleGroupOpenChange(entry.group, true);
        return;
      }
    }
  }), [slots, handleRootOpenChange, handlePanelOpenChange, handleGroupOpenChange]);
  if (!mounted || typeof window === "undefined") {
    return null;
  }
  if (panels.length === 0 && timelineCount === 0) {
    return null;
  }
  const dragStyle = dragOffset ? {
    top: dragOffset.y,
    left: dragOffset.x,
    right: "auto",
    bottom: "auto"
  } : void 0;
  const originX = getPanelOriginX(activePosition, dragOffset);
  const originY = getPanelOriginY(activePosition, dragOffset);
  const hasMultiplePanels = panels.length > 1;
  const timelineToggle = timelineCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(TimelineToggleButton, {}) : null;
  const besideSide = originX === "left" ? "right" : "left";
  const panelProps = (panel) => ({
    panel,
    accordion: isAccordionPanel(panel, accordion),
    openFolder: openFolders[panel.id],
    onOpenFolderChange: (path) => setOpenFolder(panel.id, path),
    versions,
    theme
  });
  const toolbarEnd = (panel, place3, toggle = null) => {
    if (!toolbarActions) return toggle;
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(import_jsx_runtime31.Fragment, { children: [
      toggle,
      toolbarActions({ panelId: panel.id, place: place3 })
    ] });
  };
  const renderEntry = (entry, first) => {
    const toggle = first ? timelineToggle : null;
    if (entry.kind === "panel") {
      return /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
        Panel,
        {
          ...panelProps(entry.panel),
          defaultOpen: inline || defaultOpen,
          inline,
          toolbarExtra: toolbarEnd(entry.panel, "panel", toggle),
          onOpenChange: (open) => handlePanelOpenChange(entry.panel.id, open)
        },
        entry.key
      );
    }
    const header = entry.kind === "group" ? entry.panels.find((panel) => panel.groupHeader) : void 0;
    const sections = entry.panels.filter((panel) => panel !== header);
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "dialkit-panel-wrapper", "data-merged": "true", "data-group": entry.kind === "group" ? entry.group : void 0, children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
      Folder,
      {
        title: entry.kind === "group" ? entry.group : "DialKit",
        open: entry.kind === "group" ? groupOpen[entry.group] ?? (inline || defaultOpen) : shellOpen,
        defaultOpen: inline || defaultOpen,
        isRoot: true,
        inline,
        onOpenChange: entry.kind === "group" ? (open) => handleGroupOpenChange(entry.group, open) : handleRootOpenChange,
        toolbar: header ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Panel, { ...panelProps(header), variant: "toolbar", toolbarExtra: toolbarEnd(header, "group-header", toggle) }) : toggle,
        children: sections.map((panel) => /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Panel, { ...panelProps(panel), defaultOpen: true, variant: "section", toolbarExtra: toolbarEnd(panel, entry.kind === "group" ? "group-section" : "shell-section") }, panel.id))
      }
    ) }, entry.key);
  };
  const panelNodes = slots.flatMap(({ entry, beside }, index) => [
    renderEntry(entry, index === 0),
    ...beside.map((panel) => /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
      Panel,
      {
        ...panelProps(panel),
        beside: besideSide,
        defaultOpen,
        toolbarExtra: toolbarEnd(panel, "panel"),
        onOpenChange: (open) => handlePanelOpenChange(panel.id, open)
      },
      panel.id
    ))
  ]);
  const onlyShell = slots.length === 1 && slots[0].beside.length === 0;
  const content = /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(ShortcutListener, { children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "dialkit-root", "data-mode": mode, "data-theme": theme, children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
    "div",
    {
      ref: panelRef,
      className: "dialkit-panel",
      "data-position": inline ? void 0 : dragOffset ? void 0 : activePosition,
      "data-origin-x": inline ? void 0 : originX,
      "data-origin-y": inline ? void 0 : originY,
      "data-mode": mode,
      "data-multiple": hasMultiplePanels && onlyShell ? "true" : void 0,
      "data-stacked": !inline && slots.length > 1 ? "true" : void 0,
      "data-accordion": accordion ? "true" : void 0,
      style: dragStyle,
      onPointerDown: !inline ? handlePointerDown : void 0,
      onPointerMove: !inline ? handlePointerMove : void 0,
      onPointerUp: !inline ? handlePointerUp : void 0,
      onPointerCancel: !inline ? handlePointerUp : void 0,
      children: panels.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "dialkit-panel-wrapper", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
        Folder,
        {
          title: "DialKit",
          open: shellOpen,
          defaultOpen: inline || defaultOpen,
          isRoot: true,
          inline,
          onOpenChange: handleRootOpenChange,
          toolbar: timelineToggle,
          children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "dialkit-timeline-toolkit-only", children: "Timeline" })
        }
      ) }) : panelNodes
    }
  ) }) });
  if (inline) {
    return content;
  }
  return (0, import_react_dom3.createPortal)(content, document.body);
}

// src/hooks/useDialTimeline.ts
var import_react41 = require("react");

// src/timeline-core.ts
var CLIP_VALUE_STEP = 0.01;
var TIMELINE_MIN_CLIP_DURATION = 0.05;
var DEFAULT_STEP_DURATION = 0.3;
var DEFAULT_CLIP_TRANSITION = { type: "spring", bounce: 0.2 };
var RESERVED_KEYS = /* @__PURE__ */ new Set(["time", "playing", "duration", "play", "pause", "replay", "seek"]);
function isClipConfig(value) {
  return isPlainObject(value) && Number.isFinite(value.at);
}
function isGroupConfig(value) {
  if (!isPlainObject(value) || "at" in value) return false;
  const entries = Object.values(value);
  return entries.length > 0 && entries.some(isClipConfig);
}
function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function nonNegativeFinite(value, fallback = 0) {
  return typeof value === "number" && Number.isFinite(value) ? Math.max(0, value) : fallback;
}
function animatedDuration(value, fallback = DEFAULT_STEP_DURATION) {
  return Math.max(TIMELINE_MIN_CLIP_DURATION, nonNegativeFinite(value, fallback));
}
function transitionDefaultDuration(transition) {
  if (transition.type === "easing") return animatedDuration(transition.duration);
  if (isPhysicsSpring(transition)) {
    return animatedDuration(springSettleDuration(springParams(transition)));
  }
  if (transition.visualDuration !== void 0) return animatedDuration(transition.visualDuration);
  return animatedDuration(springSettleDuration(springParams(transition)));
}
function defaultStepDuration(step, inheritedTransition) {
  const curve = step.transition ?? inheritedTransition;
  if (curve && isPhysicsSpring(curve)) return transitionDefaultDuration(curve);
  if (step.duration !== void 0) return animatedDuration(step.duration);
  if (step.transition) return transitionDefaultDuration(step.transition);
  return DEFAULT_STEP_DURATION;
}
function defaultTrackDuration(track, inheritedTransition) {
  const curve = track.transition ?? inheritedTransition;
  if (track.steps?.length) {
    return track.steps.reduce((sum, step) => sum + defaultStepDuration(step, curve), 0);
  }
  if (curve && isPhysicsSpring(curve)) return transitionDefaultDuration(curve);
  if (track.duration !== void 0) return animatedDuration(track.duration);
  if (track.transition) return transitionDefaultDuration(track.transition);
  return DEFAULT_STEP_DURATION;
}
function defaultClipDuration(clip) {
  const defaultCurve = isTransitionConfig(clip.transition) ? clip.transition : DEFAULT_CLIP_TRANSITION;
  if (clip.props) {
    return Object.values(clip.props).reduce(
      (max, track) => Math.max(
        max,
        nonNegativeFinite(track.delay) + defaultTrackDuration(track, defaultCurve)
      ),
      0
    );
  }
  if (clip.steps?.length) {
    return clip.steps.reduce((sum, step) => sum + defaultStepDuration(step, defaultCurve), 0);
  }
  const animating = Boolean(clip.transition || clip.from || clip.to);
  if (!animating) return nonNegativeFinite(clip.duration);
  if (isPhysicsSpring(defaultCurve)) return transitionDefaultDuration(defaultCurve);
  if (clip.duration !== void 0) return animatedDuration(clip.duration);
  if (isTransitionConfig(clip.transition)) return transitionDefaultDuration(clip.transition);
  return clip.from || clip.to ? transitionDefaultDuration(DEFAULT_CLIP_TRANSITION) : 0;
}
function parseClipSegments(value) {
  if (!isPlainObject(value)) return void 0;
  const segIn = nonNegativeFinite(value.in);
  const segOut = nonNegativeFinite(value.out);
  return segIn + segOut > 0 ? { in: segIn, out: segOut } : void 0;
}
function segmentedMinDuration(segments) {
  return segments ? Math.max(TIMELINE_MIN_CLIP_DURATION, Math.ceil((segments.in + segments.out) * 100 - 1e-6) / 100) : TIMELINE_MIN_CLIP_DURATION;
}
function segmentWidths(duration, segments) {
  const span = Math.max(0, duration);
  const fixed = segments.in + segments.out;
  if (fixed <= 0) return { in: 0, idle: span, out: 0 };
  if (fixed > span) {
    const scale = span / fixed;
    return { in: segments.in * scale, idle: 0, out: segments.out * scale };
  }
  return { in: segments.in, idle: span - fixed, out: segments.out };
}
function clipBarDuration(clip) {
  const base = defaultClipDuration(clip);
  const segments = parseClipSegments(clip.segments);
  return segments ? Math.max(base, segments.in + segments.out) : base;
}
function nonEmptyString(value) {
  return typeof value === "string" && value.trim() ? value.trim() : void 0;
}
function normalizeLoopMode(value) {
  if (value === true || value === "mirror" || value === "repeat") return "repeat";
  return "off";
}
function normalizeStoredTransition(transition, clipDuration) {
  if (transition.type === "easing") {
    return { ...transition, duration: clipDuration };
  }
  if (isPhysicsSpring(transition)) {
    return transition;
  }
  return { type: "spring", bounce: transition.bounce ?? 0.2 };
}
function collectClipEntries(config) {
  const entries = [];
  for (const [key, value] of Object.entries(config)) {
    if (key === "duration") continue;
    if (RESERVED_KEYS.has(key)) {
      console.warn(`[dialkit] Timeline key "${key}" collides with a reserved key and was skipped.`);
      continue;
    }
    if (isClipConfig(value)) {
      entries.push({ path: key, childKey: key, clip: value });
    } else if (isGroupConfig(value)) {
      for (const [childKey, childClip] of Object.entries(value)) {
        if (isClipConfig(childClip)) {
          entries.push({ path: `${key}.${childKey}`, childKey, group: key, clip: childClip });
        } else {
          console.warn(
            `[dialkit] Timeline clip "${key}.${childKey}" is missing a numeric "at" and was skipped.`
          );
        }
      }
    } else {
      console.warn(
        `[dialkit] Timeline entry "${key}" is neither a clip (needs a numeric "at") nor a group of clips and was skipped.`
      );
    }
  }
  return entries;
}
function definedValues(values) {
  if (!values) return void 0;
  const result = {};
  for (const [key, value] of Object.entries(values)) {
    if (value !== void 0) result[key] = value;
  }
  return result;
}
function setDialPath(dialConfig, path, value) {
  const segments = path.split(".");
  let node = dialConfig;
  for (const segment of segments.slice(0, -1)) {
    node = node[segment] ?? (node[segment] = {});
  }
  node[segments[segments.length - 1]] = value;
}
function parseTimelineConfig(config) {
  const entries = collectClipEntries(config);
  let maxEnd = 0;
  for (const { clip } of entries) {
    maxEnd = Math.max(maxEnd, nonNegativeFinite(clip.at) + clipBarDuration(clip) + nonNegativeFinite(clip.tail));
  }
  const duration = typeof config.duration === "number" && Number.isFinite(config.duration) && config.duration > 0 ? config.duration : maxEnd > 0 ? Math.ceil(maxEnd * 100 - 1e-4) / 100 : 1;
  const dialConfig = {};
  const clips = [];
  entries.forEach(({ path, childKey, group, clip }, index) => {
    const raw = clip;
    if (raw.props && (raw.steps?.length || raw.from || raw.to)) {
      console.warn(
        `[dialkit] Timeline clip "${path}": "props" is mutually exclusive with from/to/steps \u2014 using "props".`
      );
    } else if (raw.steps?.length && raw.to) {
      console.warn(
        `[dialkit] Timeline clip "${path}": "to" is ignored when "steps" is present \u2014 each leg's "to" defines its targets.`
      );
    }
    const hasSteps = Boolean(clip.steps?.length) && !clip.props;
    const hasProps = Boolean(clip.props);
    const single = isTransitionConfig(clip.transition) ? clip.transition : void 0;
    const total = clipBarDuration(clip);
    const defaultCurve = single ?? DEFAULT_CLIP_TRANSITION;
    const clipAt = nonNegativeFinite(clip.at);
    const clipDial = {
      at: [clipAt, 0, duration, CLIP_VALUE_STEP]
    };
    if (clip.hints) clipDial._hints = { ...clip.hints };
    if (clip.labels) clipDial._labels = { ...clip.labels };
    if (!hasSteps && !hasProps) {
      clipDial.duration = [total, 0, duration, CLIP_VALUE_STEP];
    }
    if (!hasSteps && !hasProps && (clip.transition || clip.from || clip.to)) {
      clipDial.transition = normalizeStoredTransition(defaultCurve, total);
    }
    let tracks;
    if (clip.props) {
      tracks = [];
      for (const [prop, track] of Object.entries(clip.props)) {
        if (TRACK_RESERVED.has(prop) || /^step\d+$/.test(prop)) {
          console.warn(`[dialkit] Timeline property "${prop}" collides with a clip field and was skipped.`);
          continue;
        }
        const trackDuration = defaultTrackDuration(track, defaultCurve);
        const trackCurve = track.transition ?? defaultCurve;
        const hasTrackSteps = Boolean(track.steps?.length);
        const trackDial = {
          delay: [nonNegativeFinite(track.delay), 0, duration, CLIP_VALUE_STEP]
        };
        if (!hasTrackSteps) {
          trackDial.duration = [trackDuration, 0, duration, CLIP_VALUE_STEP];
          trackDial.transition = normalizeStoredTransition(trackCurve, trackDuration);
        }
        const fromValue = track.from ?? (hasTrackSteps ? void 0 : track.to);
        if (hasTrackSteps && fromValue === void 0) {
          console.warn(
            `[dialkit] Timeline clip "${path}": track "${prop}" has steps but no "from" \u2014 declare its starting value.`
          );
        }
        if (fromValue !== void 0) {
          trackDial.from = scalarDial(prop, fromValue, hasTrackSteps ? track.steps[0]?.to : track.to);
        }
        if (!hasTrackSteps && track.to !== void 0) {
          trackDial.to = scalarDial(prop, track.to, fromValue);
        }
        let trackStepKeys;
        if (hasTrackSteps) {
          trackStepKeys = [];
          let previous = fromValue;
          track.steps.forEach((step, stepIndex) => {
            const stepKey = `step${stepIndex + 1}`;
            trackStepKeys.push(stepKey);
            const stepDuration = defaultStepDuration(step, trackCurve);
            const stepDial = {
              duration: [stepDuration, 0, duration, CLIP_VALUE_STEP],
              transition: normalizeStoredTransition(step.transition ?? trackCurve, stepDuration)
            };
            if (step.to !== void 0) {
              stepDial.to = scalarDial(prop, step.to, previous);
              previous = step.to;
            }
            trackDial[stepKey] = stepDial;
          });
        }
        clipDial[prop] = trackDial;
        tracks.push({ prop, stepKeys: trackStepKeys });
      }
    }
    if (clip.from && !hasProps) {
      clipDial.from = withFromToRanges(
        clip.from,
        hasSteps ? definedValues(clip.steps[0]?.to) : clip.to
      );
    }
    if (!hasSteps && !hasProps && clip.to) {
      clipDial.to = withFromToRanges(clip.to, clip.from);
    }
    let stepKeys;
    if (hasSteps) {
      stepKeys = [];
      let running = clip.from;
      clip.steps.forEach((step, stepIndex) => {
        const stepKey = `step${stepIndex + 1}`;
        stepKeys.push(stepKey);
        const stepDuration = defaultStepDuration(step, defaultCurve);
        const stepDial = {
          duration: [stepDuration, 0, duration, CLIP_VALUE_STEP],
          transition: normalizeStoredTransition(step.transition ?? defaultCurve, stepDuration)
        };
        const stepTo = definedValues(step.to);
        if (stepTo) {
          for (const prop of Object.keys(stepTo)) {
            if (!running || !(prop in running)) {
              console.warn(
                `[dialkit] Timeline clip "${path}": property "${prop}" first animates in step ${stepIndex + 1} with no starting value \u2014 declare it in "from".`
              );
            }
          }
          stepDial.to = withFromToRanges(stepTo, running);
        }
        clipDial[stepKey] = stepDial;
        running = { ...running ?? {}, ...stepTo ?? {} };
      });
    }
    setDialPath(dialConfig, path, clipDial);
    const lane = nonEmptyString(clip.lane);
    const laneLabel = nonEmptyString(clip.laneLabel);
    const segments = parseClipSegments(clip.segments);
    clips.push({
      key: path,
      label: typeof clip.label === "string" && clip.label ? clip.label : formatLabel(childKey),
      color: TIMELINE_CLIP_COLORS[index % TIMELINE_CLIP_COLORS.length],
      loop: normalizeLoopMode(clip.loop),
      group,
      stepKeys,
      tracks,
      ...nonNegativeFinite(clip.tail) > 0 ? { tail: nonNegativeFinite(clip.tail) } : {},
      ...lane ? { lane } : {},
      ...lane && laneLabel ? { laneLabel } : {},
      ...segments ? { segments } : {},
      ...typeof clip.hint === "string" && clip.hint ? { hint: clip.hint } : {},
      ...nonEmptyString(clip.panel) ? { panel: nonEmptyString(clip.panel) } : {}
    });
  });
  return { duration, dialConfig, clips };
}
var TRACK_RESERVED = /* @__PURE__ */ new Set(["at", "duration", "loop", "from", "to", "transition", "delay"]);
function scalarDial(prop, value, counterpart) {
  const record = withFromToRanges(
    { [prop]: value },
    counterpart === void 0 ? void 0 : { [prop]: counterpart }
  );
  return record[prop];
}
var FROM_TO_RANGE_PRESETS = [
  [/^(x|y|z|tx|ty|offsetx|offsety|translatex|translatey)$/i, { min: -100, max: 100, step: 1 }],
  [/rotat|angle|skew/i, { min: -180, max: 180, step: 1 }],
  [/^scale/i, { min: 0, max: 2, step: 0.01 }],
  [/opacity|alpha/i, { min: 0, max: 1, step: 0.01 }],
  [/blur|radius|spread/i, { min: 0, max: 100, step: 1 }]
];
function inferFromToRange(key, value, counterpart) {
  const lo = Math.min(value, counterpart ?? value);
  const hi = Math.max(value, counterpart ?? value);
  const preset = FROM_TO_RANGE_PRESETS.find(([pattern]) => pattern.test(key))?.[1];
  if (preset) {
    return [value, Math.min(preset.min, lo), Math.max(preset.max, hi), preset.step];
  }
  if (lo >= 0 && hi <= 1) {
    return [value, 0, 1, 0.01];
  }
  const extent = Math.max(Math.abs(lo), Math.abs(hi), 1);
  const min = lo < 0 ? -extent * 2 : 0;
  const max = Math.max(extent * 2, hi);
  return [value, min, max, inferStep(min, max)];
}
function withFromToRanges(config, counterpart) {
  const result = {};
  for (const [key, value] of Object.entries(config)) {
    const other = counterpart?.[key];
    if (typeof value === "number") {
      result[key] = inferFromToRange(key, value, typeof other === "number" ? other : void 0);
    } else if (isPlainObject(value) && !("type" in value)) {
      result[key] = withFromToRanges(
        value,
        isPlainObject(other) && !("type" in other) ? other : void 0
      );
    } else {
      result[key] = value;
    }
  }
  return result;
}
function curveStatic(transition, duration) {
  if (!transition) return { duration };
  if (transition.type === "easing") return { duration, ease: transition.ease };
  const spring = springParams(transition);
  return { duration, spring, settle: springSettleDuration(spring) };
}
function sampleCurve(curve, elapsed) {
  if (elapsed <= 0) return 0;
  if (curve.spring) {
    if (curve.settle !== void 0 && elapsed >= curve.settle) return 1;
    return springProgress(elapsed, curve.spring);
  }
  if (curve.ease) {
    return cubicBezierProgress(clamp2(curve.duration > 0 ? elapsed / curve.duration : 1, 0, 1), curve.ease);
  }
  return curve.duration > 0 ? Math.min(1, elapsed / curve.duration) : 1;
}
function resolvedAtPath(resolved, path) {
  let node = resolved;
  for (const segment of path.split(".")) {
    node = isPlainObject(node) ? node[segment] : void 0;
  }
  return isPlainObject(node) ? node : {};
}
function computeStaticClips(parsed, flatValues) {
  const resolved = resolveDialValues(parsed.dialConfig, flatValues);
  return parsed.clips.map(
    (clip) => buildClipStatic(resolvedAtPath(resolved, clip.key), clip, parsed.duration)
  );
}
function computeStaticTimeline(parsed, flatValues) {
  let clips = computeStaticClips(parsed, flatValues);
  const tails = new Map(parsed.clips.map((clip) => [clip.key, clip.tail ?? 0]));
  const maxEnd = clips.reduce(
    (end, clip) => Math.max(end, clip.at + clip.duration + (tails.get(clip.key) ?? 0)),
    parsed.duration
  );
  const duration = maxEnd > parsed.duration ? Math.ceil(maxEnd * 100 - 1e-4) / 100 : parsed.duration;
  if (duration !== parsed.duration) {
    clips = clips.map(
      (clip) => clip.loop === "repeat" ? { ...clip, end: duration } : clip
    );
  }
  return { duration, clips };
}
function computeClipStaticFromValues(values, clip, timelineDuration) {
  return buildClipStatic(unflattenClipValues(values, clip.key), clip, timelineDuration);
}
function buildClipStatic(clipResolved, clip, timelineDuration) {
  {
    const at = typeof clipResolved.at === "number" ? clipResolved.at : 0;
    const from = isPlainObject(clipResolved.from) ? clipResolved.from : void 0;
    const single = isTransitionConfig(clipResolved.transition) ? clipResolved.transition : void 0;
    const staticClip = {
      key: clip.key,
      childKey: clip.group ? clip.key.slice(clip.group.length + 1) : clip.key,
      group: clip.group,
      at,
      duration: 0,
      loop: "off",
      end: 0,
      isPhysics: false,
      from,
      tracks: [],
      explicitSteps: Boolean(clip.stepKeys?.length)
    };
    if (clip.tracks?.length) {
      const tracks = clip.tracks.map(({ prop, stepKeys }) => {
        const trackResolved = isPlainObject(clipResolved[prop]) ? clipResolved[prop] : {};
        const delay = typeof trackResolved.delay === "number" ? trackResolved.delay : 0;
        const fromValue = trackResolved.from;
        let steps;
        let trackDuration = 0;
        if (stepKeys?.length) {
          let running = fromValue;
          steps = stepKeys.map((stepKey) => {
            const stepResolved = isPlainObject(trackResolved[stepKey]) ? trackResolved[stepKey] : {};
            const storedDuration = typeof stepResolved.duration === "number" ? stepResolved.duration : 0;
            const raw = isTransitionConfig(stepResolved.transition) ? stepResolved.transition : void 0;
            const effective = raw ? resolveClipTransition(raw, storedDuration) : { transition: void 0, duration: storedDuration, isPhysics: false };
            const toValue = stepResolved.to;
            const step = {
              key: stepKey,
              offset: trackDuration,
              duration: effective.duration,
              isPhysics: effective.isPhysics,
              start: running === void 0 ? {} : { [prop]: running },
              to: toValue === void 0 ? {} : { [prop]: toValue },
              curve: curveStatic(effective.transition, effective.duration)
            };
            if (toValue !== void 0) running = toValue;
            trackDuration += effective.duration;
            return step;
          });
        } else {
          const storedDuration = typeof trackResolved.duration === "number" ? trackResolved.duration : 0;
          const raw = isTransitionConfig(trackResolved.transition) ? trackResolved.transition : void 0;
          const effective = raw ? resolveClipTransition(raw, storedDuration) : { transition: void 0, duration: storedDuration, isPhysics: false };
          const toValue = trackResolved.to;
          trackDuration = effective.duration;
          steps = [
            {
              key: null,
              offset: 0,
              duration: effective.duration,
              isPhysics: effective.isPhysics,
              start: fromValue === void 0 ? {} : { [prop]: fromValue },
              to: toValue === void 0 ? {} : { [prop]: toValue },
              curve: curveStatic(effective.transition, effective.duration)
            }
          ];
        }
        return { prop, delay, duration: trackDuration, steps };
      });
      staticClip.tracks = tracks;
      staticClip.props = tracks.map((track) => track.prop);
      staticClip.duration = tracks.reduce((max, track) => Math.max(max, track.delay + track.duration), 0);
      staticClip.from = Object.fromEntries(
        tracks.map((track) => [track.prop, track.steps[0].start[track.prop]])
      );
      staticClip.to = Object.fromEntries(
        tracks.map((track) => {
          const last = track.steps[track.steps.length - 1];
          return [track.prop, last.to[track.prop] ?? last.start[track.prop]];
        })
      );
      staticClip.loop = staticClip.duration > 0 ? clip.loop : "off";
      staticClip.end = staticClip.loop === "off" ? staticClip.at + staticClip.duration : timelineDuration;
      return staticClip;
    }
    if (clip.stepKeys?.length) {
      let running = { ...from ?? {} };
      let offset = 0;
      const steps = clip.stepKeys.map((stepKey) => {
        const stepResolved = isPlainObject(clipResolved[stepKey]) ? clipResolved[stepKey] : {};
        const storedDuration = typeof stepResolved.duration === "number" ? stepResolved.duration : 0;
        const raw = isTransitionConfig(stepResolved.transition) ? stepResolved.transition : void 0;
        const effective = raw ? resolveClipTransition(raw, storedDuration) : { transition: void 0, duration: storedDuration, isPhysics: false };
        const to = isPlainObject(stepResolved.to) ? stepResolved.to : {};
        const step = {
          key: stepKey,
          offset,
          duration: effective.duration,
          isPhysics: effective.isPhysics,
          start: running,
          to,
          curve: curveStatic(effective.transition, effective.duration)
        };
        running = { ...running, ...to };
        offset += effective.duration;
        return step;
      });
      staticClip.tracks = [{ delay: 0, duration: offset, steps }];
      staticClip.duration = offset;
      staticClip.to = running;
    } else {
      const storedDuration = typeof clipResolved.duration === "number" ? clipResolved.duration : 0;
      const to = isPlainObject(clipResolved.to) ? clipResolved.to : void 0;
      if (single) {
        const effective = resolveClipTransition(single, storedDuration);
        staticClip.duration = effective.duration;
        staticClip.isPhysics = effective.isPhysics;
        staticClip.transition = effective.transition;
        staticClip.css = transitionToCss(effective.transition);
        staticClip.to = to;
        if (from && to) {
          staticClip.tracks = [
            {
              delay: 0,
              duration: effective.duration,
              steps: [
                {
                  key: null,
                  offset: 0,
                  duration: effective.duration,
                  isPhysics: effective.isPhysics,
                  start: from,
                  to,
                  curve: curveStatic(effective.transition, effective.duration)
                }
              ]
            }
          ];
        }
      } else {
        staticClip.duration = storedDuration;
        staticClip.to = to;
        if (from && to) {
          const base = resolveClipTransition(DEFAULT_CLIP_TRANSITION, storedDuration);
          staticClip.duration = base.duration;
          staticClip.tracks = [
            {
              delay: 0,
              duration: base.duration,
              steps: [
                {
                  key: null,
                  offset: 0,
                  duration: base.duration,
                  isPhysics: false,
                  start: from,
                  to,
                  curve: curveStatic(base.transition, base.duration)
                }
              ]
            }
          ];
        }
      }
    }
    if (staticClip.tracks.length) {
      const props = new Set(Object.keys(from ?? {}));
      for (const track of staticClip.tracks) {
        for (const step of track.steps) {
          for (const prop of Object.keys(step.to)) props.add(prop);
        }
      }
      staticClip.props = Array.from(props);
    }
    staticClip.loop = staticClip.duration > 0 ? clip.loop : "off";
    staticClip.end = staticClip.loop === "off" ? staticClip.at + staticClip.duration : timelineDuration;
    return staticClip;
  }
}
function stepAtPosition(steps, pos) {
  for (const step of steps) {
    if (pos < step.offset + step.duration) return step;
  }
  return steps[steps.length - 1];
}
function evalPropAtPos(steps, prop, pos) {
  const step = stepAtPosition(steps, pos);
  const within = Math.max(0, pos - step.offset);
  if (prop in step.to) {
    const eased = sampleCurve(step.curve, within);
    return interpolateResolved(step.start[prop], step.to[prop], eased);
  }
  return step.start[prop];
}
function computeClipState(clip, time, cycleTime = time) {
  const total = clip.duration;
  const looping = clip.loop === "repeat" && total > 0;
  const started = time >= clip.at || looping && cycleTime > time;
  const done = time >= clip.end;
  const elapsed = time - clip.at;
  const phaseElapsed = looping ? cycleTime - clip.at : elapsed;
  const fold = (e) => looping ? e % total : e;
  const basePos = started ? fold(Math.max(0, phaseElapsed)) : 0;
  const progress = total > 0 ? clamp2(basePos / total, 0, 1) : started ? 1 : 0;
  let current2;
  let stepIndex = 0;
  if (clip.tracks.length && clip.props?.length) {
    current2 = {};
    for (const track of clip.tracks) {
      const props = track.prop !== void 0 ? [track.prop] : clip.props;
      for (const prop of props) {
        const startValue = track.steps[0]?.start[prop];
        if (!started) {
          if (startValue !== void 0) current2[prop] = startValue;
          continue;
        }
        const phase = phaseElapsed - track.delay;
        if (phase <= 0) {
          if (startValue !== void 0) current2[prop] = startValue;
          continue;
        }
        const pos = looping && track.duration > 0 ? phase % track.duration : phase;
        const value = evalPropAtPos(track.steps, prop, pos);
        if (value !== void 0) current2[prop] = value;
      }
    }
    const shared = clip.tracks[0];
    if (started && clip.explicitSteps && shared.prop === void 0) {
      stepIndex = shared.steps.indexOf(stepAtPosition(shared.steps, basePos));
    }
  }
  return {
    at: clip.at,
    duration: clip.duration,
    loop: clip.loop,
    started,
    active: started && !done,
    done,
    progress,
    step: clip.explicitSteps ? stepIndex : void 0,
    from: clip.from,
    to: clip.to,
    animate: started ? clip.to : clip.from,
    transition: clip.transition,
    css: clip.css,
    current: current2
  };
}
function interpolateResolved(from, to, p) {
  if (typeof from === "number" && typeof to === "number") {
    return from + (to - from) * p;
  }
  if (typeof from === "string" && typeof to === "string") {
    const mixed = mixHexColors(from, to, p);
    if (mixed) return mixed;
  }
  if (isPlainObject(from) && isPlainObject(to)) {
    const result = {};
    for (const key of Object.keys(from)) {
      result[key] = key in to ? interpolateResolved(from[key], to[key], p) : from[key];
    }
    for (const key of Object.keys(to)) {
      if (!(key in from)) result[key] = to[key];
    }
    return result;
  }
  return p < 0.5 ? from : to;
}
function parseHex(hex) {
  if (!isHexColor(hex)) return null;
  let h = hex.slice(1);
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
    h.length === 8 ? parseInt(h.slice(6, 8), 16) : 255
  ];
}
function mixHexColors(a, b, p) {
  const ca = parseHex(a);
  const cb = parseHex(b);
  if (!ca || !cb) return null;
  const t = clamp2(p, 0, 1);
  const mixed = ca.map((v, i) => Math.round(v + (cb[i] - v) * t));
  const hex = (n) => n.toString(16).padStart(2, "0");
  const rgb = `#${hex(mixed[0])}${hex(mixed[1])}${hex(mixed[2])}`;
  return mixed[3] === 255 ? rgb : `${rgb}${hex(mixed[3])}`;
}
function transitionToCss(transition) {
  if (!transition) return void 0;
  if (transition.type === "easing") {
    return {
      transitionDuration: `${round22(transition.duration)}s`,
      transitionTimingFunction: `cubic-bezier(${transition.ease.map((v) => round22(v)).join(", ")})`
    };
  }
  const params = springParams(transition);
  const dampingRatio = params.damping / (2 * Math.sqrt(params.stiffness * params.mass));
  const duration = transition.visualDuration ?? springSettleDuration(params);
  const bounce = transition.bounce ?? Math.max(0, round22(1 - dampingRatio));
  return {
    transitionDuration: `${round22(duration)}s`,
    transitionTimingFunction: bounce > 0.05 ? `cubic-bezier(0.34, ${round22(1.2 + bounce)}, 0.64, 1)` : "cubic-bezier(0.25, 0.6, 0.35, 1)"
  };
}
function timelinePopoverDisplayValues(values, clipKey, stepKeys, stepKey) {
  const display = { ...values };
  const swap = (path, duration) => {
    const raw = display[path];
    if (isTransitionConfig(raw)) display[path] = resolveClipTransition(raw, duration).transition;
  };
  if (stepKey) {
    swap(`${clipKey}.${stepKey}.transition`, numberValue(values[`${clipKey}.${stepKey}.duration`]));
    return display;
  }
  const cycle = stepKeys?.length ? stepKeys.reduce((sum, sk) => sum + numberValue(values[`${clipKey}.${sk}.duration`]), 0) : numberValue(values[`${clipKey}.duration`]);
  swap(`${clipKey}.transition`, cycle);
  return display;
}
function numberValue(value) {
  return typeof value === "number" ? value : 0;
}
function unflattenClipValues(values, clipKey) {
  const prefix = `${clipKey}.`;
  const result = {};
  const entries = Object.entries(values).filter(([path]) => path.startsWith(prefix)).map(([path, value]) => ({ segments: path.slice(prefix.length).split("."), value })).sort((a, b) => a.segments.length - b.segments.length);
  for (const { segments, value } of entries) {
    let node = result;
    for (let i = 0; i < segments.length - 1; i++) {
      const existing = node[segments[i]];
      node = isPlainObject(existing) ? existing : node[segments[i]] = {};
    }
    node[segments[segments.length - 1]] = cloneTimelineValue(value);
  }
  return result;
}
function cloneTimelineValue(value) {
  if (Array.isArray(value)) return value.map(cloneTimelineValue);
  if (!isPlainObject(value)) return value;
  return Object.fromEntries(
    Object.entries(value).map(([key, nested]) => [key, cloneTimelineValue(nested)])
  );
}
function clampTrackDelay(delay, at, trackDuration, timelineDuration) {
  return clamp2(round22(delay), 0, Math.max(0, round22(timelineDuration - at - trackDuration)));
}
function clampClipResizeEnd(duration, at, timelineDuration) {
  return clamp2(round22(duration), TIMELINE_MIN_CLIP_DURATION, timelineDuration - at);
}
function clampClipResizeStart(newAt, at, duration) {
  const clampedAt = clamp2(round22(newAt), 0, at + duration - TIMELINE_MIN_CLIP_DURATION);
  return { at: clampedAt, duration: round22(at + duration - clampedAt) };
}
function clampStepResize(duration, at, otherStepsTotal, timelineDuration) {
  const max = Math.max(TIMELINE_MIN_CLIP_DURATION, timelineDuration - at - otherStepsTotal);
  return clamp2(round22(duration), TIMELINE_MIN_CLIP_DURATION, max);
}
function canShareTrack(clips) {
  return clips.every(
    (clip) => !clip.group && !clip.stepKeys?.length && !clip.tracks?.length && clip.loop === "off"
  );
}
function singleTrackLanes(clips) {
  const lanes = [];
  for (const clip of clips) {
    if (clip.lane !== void 0 && !lanes.includes(clip.lane)) lanes.push(clip.lane);
  }
  return lanes;
}
function timelineJoins(spans) {
  const ordered = [...spans].sort((a, b) => a.at - b.at);
  const joins = [];
  for (let index = 1; index < ordered.length; index++) {
    const from = ordered[index - 1];
    const to = ordered[index];
    const end = from.at + from.duration;
    joins.push({ fromKey: from.key, toKey: to.key, time: end > to.at ? to.at : (end + to.at) / 2 });
  }
  return joins;
}
function timelineClipSpans(values, clips, timelineDuration) {
  return clips.map((clip) => {
    const { at, duration } = computeClipStaticFromValues(values, clip, timelineDuration);
    return {
      key: clip.key,
      at,
      duration,
      ...clip.tail ? { tail: clip.tail } : {},
      ...clip.lane !== void 0 ? { lane: clip.lane } : {},
      ...clip.segments ? { minDuration: segmentedMinDuration(clip.segments) } : {}
    };
  });
}
function timelineClipDragBounds(spans, key, timelineDuration, options = {}) {
  const index = spans.findIndex((span) => span.key === key);
  const self = spans[index];
  let start = 0;
  let end = options.singleTrack && self ? Number.POSITIVE_INFINITY : timelineDuration;
  let next;
  const targets = /* @__PURE__ */ new Set();
  spans.forEach((span, i) => {
    if (i === index) return;
    if (options.singleTrack && self && span.lane !== self.lane) return;
    targets.add(round22(span.at));
    targets.add(round22(span.at + span.duration));
    if (!options.singleTrack) return;
    if ((span.tail ?? 0) > 0) targets.add(round22(span.at + span.duration + (span.tail ?? 0)));
    if (!self) return;
    const before = span.at < self.at || span.at === self.at && i < index;
    if (before) start = Math.max(start, Math.min(span.at + span.duration, self.at));
    else {
      const bound = Math.max(span.at, self.at + self.duration);
      end = Math.min(end, bound);
      next = Math.min(next ?? bound, bound);
    }
  });
  if (options.playhead !== void 0) targets.add(options.playhead);
  return { start, end, ...next !== void 0 && { next }, targets: [...targets].sort((a, b) => a - b) };
}
function nearestWithin(candidates, wanted, min, max) {
  let best;
  for (const candidate of candidates) {
    if (candidate < min - 1e-9 || candidate > max + 1e-9) continue;
    if (best === void 0 || Math.abs(candidate - wanted) < Math.abs(best - wanted)) best = candidate;
  }
  return best;
}
function dragTimelineClip(mode, clip, delta, bounds, snap = false) {
  const { at, duration } = clip;
  const tail = clip.tail ?? 0;
  const min = clip.minDuration ?? TIMELINE_MIN_CLIP_DURATION;
  if (mode === "move") {
    const max2 = Math.max(bounds.start, bounds.end - duration);
    const wanted2 = at + delta;
    const landed2 = snap ? nearestWithin(
      bounds.targets.flatMap((t) => tail > 0 ? [t, t - duration, t - duration - tail] : [t, t - duration]),
      wanted2,
      bounds.start,
      max2
    ) : void 0;
    return { at: clamp2(round22(landed2 ?? wanted2), bounds.start, max2), duration };
  }
  if (mode === "end") {
    const max2 = bounds.end - at;
    const wanted2 = duration + delta;
    const landed2 = snap ? nearestWithin(
      bounds.targets.flatMap((t) => tail > 0 ? [t - at, t - at - tail] : [t - at]),
      wanted2,
      min,
      max2
    ) : void 0;
    return { at, duration: clamp2(round22(landed2 ?? wanted2), min, max2) };
  }
  const max = at + duration - min;
  const wanted = at + delta;
  const landed = snap ? nearestWithin(bounds.targets, wanted, bounds.start, max) : void 0;
  const next = clamp2(round22(landed ?? wanted), bounds.start, max);
  return { at: next, duration: round22(at + duration - next) };
}
function pressTimelineSelection(selection, key, press) {
  if (press === "edge") return selection;
  if (press === "select") return selection.has(key) ? selection : /* @__PURE__ */ new Set([key]);
  const next = new Set(selection);
  if (next.has(key)) next.delete(key);
  else next.add(key);
  return next;
}
function timelineBlockMove(spans, keys, delta, options = {}) {
  const lane = [...spans].sort((a, b) => a.at - b.at);
  let lo = Number.NEGATIVE_INFINITY;
  let hi = Number.POSITIVE_INFINITY;
  let start = Number.POSITIVE_INFINITY;
  let barEnd = Number.NEGATIVE_INFINITY;
  let tailEnd = Number.NEGATIVE_INFINITY;
  const targets = /* @__PURE__ */ new Set();
  lane.forEach((span, i) => {
    const end = span.at + span.duration;
    if (!keys.has(span.key)) {
      targets.add(round22(span.at));
      targets.add(round22(end));
      if ((span.tail ?? 0) > 0) targets.add(round22(end + (span.tail ?? 0)));
      return;
    }
    start = Math.min(start, span.at);
    barEnd = Math.max(barEnd, end);
    if ((span.tail ?? 0) > 0) tailEnd = Math.max(tailEnd, end + (span.tail ?? 0));
    lo = Math.max(lo, -span.at);
    const prev = lane.slice(0, i).reverse().find((other) => !keys.has(other.key));
    if (prev) lo = Math.max(lo, Math.min(prev.at + prev.duration - span.at, 0));
    const next = lane.slice(i + 1).find((other) => !keys.has(other.key));
    if (next) hi = Math.min(hi, Math.max(next.at - end, 0));
  });
  if (!Number.isFinite(start)) return 0;
  if (options.playhead !== void 0) targets.add(round22(options.playhead));
  const points = tailEnd > barEnd + 1e-9 ? [start, barEnd, tailEnd] : [start, barEnd];
  const landed = options.snap ? nearestWithin([...targets].flatMap((target) => points.map((point) => target - point)), delta, lo, hi) : void 0;
  return round22(clamp2(landed ?? delta, lo, hi));
}
function timelineReorderAts(spans, keys, slot) {
  const gaps = spans.map((span, i) => i === 0 ? span.at : span.at - (spans[i - 1].at + spans[i - 1].duration));
  const moved = spans.filter((span) => keys.includes(span.key));
  const others = spans.filter((span) => !keys.includes(span.key));
  const bounded = Math.max(0, Math.min(others.length, Math.round(slot)));
  const order = [...others.slice(0, bounded), ...moved, ...others.slice(bounded)];
  const ats = {};
  let cursor = 0;
  order.forEach((span, i) => {
    const at = round22(cursor + gaps[i]);
    ats[span.key] = at;
    cursor = at + span.duration;
  });
  return ats;
}
function timelineReorderSlot(spans, keys, time) {
  const others = spans.filter((span) => !keys.includes(span.key));
  const index = others.findIndex((span) => time < span.at + span.duration / 2);
  return index < 0 ? others.length : index;
}
function timelineClipProgress(time, at, duration) {
  if (duration <= 0) return time >= at ? 1 : 0;
  return clamp2((time - at) / duration, 0, 1);
}
function normalizeTimelineValuesForCopy(values, clips) {
  const normalized = { ...values };
  for (const path of Object.keys(normalized)) {
    if (path.endsWith(".__mode")) delete normalized[path];
  }
  const normalizeTransitionAt = (transitionPath, durationPath) => {
    const raw = normalized[transitionPath];
    if (!isTransitionConfig(raw)) return;
    if (isPhysicsSpring(raw)) {
      normalized[durationPath] = transitionDefaultDuration(raw);
    }
    normalized[transitionPath] = normalizeStoredTransition(
      raw,
      numberValue(normalized[durationPath])
    );
  };
  for (const clip of clips) {
    for (const stepKey of clip.stepKeys ?? []) {
      normalizeTransitionAt(
        `${clip.key}.${stepKey}.transition`,
        `${clip.key}.${stepKey}.duration`
      );
    }
    normalizeTransitionAt(`${clip.key}.transition`, `${clip.key}.duration`);
    for (const track of clip.tracks ?? []) {
      const trackKey = `${clip.key}.${track.prop}`;
      for (const stepKey of track.stepKeys ?? []) {
        normalizeTransitionAt(
          `${trackKey}.${stepKey}.transition`,
          `${trackKey}.${stepKey}.duration`
        );
      }
      normalizeTransitionAt(`${trackKey}.transition`, `${trackKey}.duration`);
      if (normalized[`${trackKey}.delay`] === 0) {
        delete normalized[`${trackKey}.delay`];
      }
    }
    delete normalized[`${clip.key}.loop`];
  }
  return normalized;
}
var ZOOM_WHEEL_DISTANCE = 240;
var ZOOM_PINCH_DISTANCE = 100;
function wheelZoomFactor(event) {
  if (!event.altKey && !event.ctrlKey) return null;
  const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
  return Math.exp(-delta / (event.ctrlKey ? ZOOM_PINCH_DISTANCE : ZOOM_WHEEL_DISTANCE));
}
function formatClock(time, tenths = false) {
  const safe = Math.max(0, time);
  const minutes = Math.floor(safe / 60);
  const seconds = safe - minutes * 60;
  const secondsText = tenths ? seconds.toFixed(1).padStart(4, "0") : String(Math.floor(seconds)).padStart(2, "0");
  return `${String(minutes).padStart(2, "0")}:${secondsText}`;
}
function formatSeconds(value) {
  return `${round22(value)}s`;
}
function formatStepLabel(stepKey) {
  const match = /^step(\d+)$/.exec(stepKey);
  return match ? `Step ${match[1]}` : formatLabel(stepKey);
}

// src/timeline/adapter.ts
function resolveTimelineLoop(loop) {
  if (typeof loop === "object" && loop !== null) {
    return {
      enabled: true,
      start: Number.isFinite(loop.from) ? Math.max(0, loop.from) : 0
    };
  }
  return { enabled: Boolean(loop), start: 0 };
}
function buildTimelineMeta(id, name, duration, parsed, loop, track = "rows", extras = {}) {
  const resolvedLoop = resolveTimelineLoop(loop);
  const single = track === "single" && singleTrackFits(name, parsed);
  return {
    id,
    name,
    duration,
    loop: resolvedLoop.enabled,
    loopStart: resolvedLoop.start,
    track: single ? "single" : "rows",
    clips: parsed.clips,
    ...single && extras.pinStart ? { pinStart: true } : {},
    ...extras.onClipClick ? { onClipClick: extras.onClipClick } : {}
  };
}
var warnedSingleTrack = /* @__PURE__ */ new WeakSet();
function singleTrackFits(name, parsed) {
  if (canShareTrack(parsed.clips)) return true;
  if (!warnedSingleTrack.has(parsed)) {
    warnedSingleTrack.add(parsed);
    console.warn(
      `[dialkit] Timeline "${name}": track: 'single' holds plain clips only (no groups, steps, props or looping clips) \u2014 using rows.`
    );
  }
  return false;
}
function buildTimelineValues(staticClips, transport, timelineDuration, loopStart, actions) {
  var _a;
  const result = {
    time: transport.time,
    playing: transport.playing,
    duration: timelineDuration,
    ...actions
  };
  const span = loopSpan(transport.duration, loopStart);
  const cycleTime = (span > 0 ? transport.wraps * span : 0) + transport.time;
  for (const clip of staticClips) {
    const state4 = computeClipState(clip, transport.time, cycleTime);
    if (clip.group) {
      const bucket = result[_a = clip.group] ?? (result[_a] = {});
      bucket[clip.childKey] = state4;
    } else {
      result[clip.key] = state4;
    }
  }
  return result;
}

// src/hooks/useDialTimeline.ts
function useDialTimeline(name, config, options) {
  const serializedConfig = useSerialized(config);
  const parsed = (0, import_react41.useMemo)(() => parseTimelineConfig(config), [serializedConfig]);
  const { panelId, flatValues } = useDialStorePanel(name, parsed.dialConfig, {
    id: options?.id,
    persist: options?.persist,
    kind: "timeline",
    presetsEditable: options?.presetsEditable,
    presetsLockable: options?.presetsLockable,
    showBasePreset: options?.showBasePreset
  });
  const staticTimeline = (0, import_react41.useMemo)(
    () => computeStaticTimeline(parsed, flatValues),
    [parsed, flatValues]
  );
  const timelineDuration = staticTimeline.duration;
  const staticClips = staticTimeline.clips;
  const parsedRef = (0, import_react41.useRef)(parsed);
  parsedRef.current = parsed;
  const optionsRef = (0, import_react41.useRef)(options);
  optionsRef.current = options;
  const { enabled: loopEnabled, start: loopStart } = resolveTimelineLoop(options?.loop);
  const hasClipClick = typeof options?.onClipClick === "function";
  const handleClipClick = (0, import_react41.useCallback)((key) => optionsRef.current?.onClipClick?.(key), []);
  const buildMeta = (0, import_react41.useCallback)(
    () => buildTimelineMeta(
      panelId,
      name,
      timelineDuration,
      parsedRef.current,
      loopEnabled ? { from: loopStart } : false,
      options?.track,
      { pinStart: options?.pinStart, onClipClick: hasClipClick ? handleClipClick : void 0 }
    ),
    [panelId, name, timelineDuration, loopEnabled, loopStart, options?.track, options?.pinStart, hasClipClick, handleClipClick]
  );
  const buildMetaRef = (0, import_react41.useRef)(buildMeta);
  buildMetaRef.current = buildMeta;
  (0, import_react41.useEffect)(() => {
    TimelineStore.register(buildMetaRef.current(), { autoplay: optionsRef.current?.autoplay ?? true });
    return () => TimelineStore.unregister(panelId);
  }, [panelId, name]);
  const mountedRef = (0, import_react41.useRef)(false);
  (0, import_react41.useEffect)(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    TimelineStore.update(buildMeta());
  }, [buildMeta, parsed]);
  const subscribeTransport = (0, import_react41.useCallback)(
    (callback) => TimelineStore.subscribe(panelId, callback),
    [panelId]
  );
  const perFrame = options?.frame ?? true;
  const edgesRef = (0, import_react41.useRef)(null);
  const staticClipsRef = (0, import_react41.useRef)(staticClips);
  staticClipsRef.current = staticClips;
  const getTransport = (0, import_react41.useCallback)(() => {
    const transport2 = TimelineStore.getTransport(panelId);
    if (perFrame) return transport2;
    const clips = staticClipsRef.current;
    let key = `${transport2.playing ? "p" : "s"}${transport2.wraps}:`;
    for (const clip of clips) {
      key += transport2.time >= clip.end ? "2" : transport2.time >= clip.at ? "1" : "0";
    }
    const held = edgesRef.current;
    if (held && held.clips === clips && held.key === key) return held.transport;
    edgesRef.current = { clips, key, transport: transport2 };
    return transport2;
  }, [panelId, perFrame]);
  const transport = (0, import_react41.useSyncExternalStore)(subscribeTransport, getTransport, getTransport);
  const play = (0, import_react41.useCallback)(() => TimelineStore.play(panelId), [panelId]);
  const pause = (0, import_react41.useCallback)(() => TimelineStore.pause(panelId), [panelId]);
  const replay = (0, import_react41.useCallback)(() => TimelineStore.replay(panelId), [panelId]);
  const seek = (0, import_react41.useCallback)((time) => TimelineStore.seek(panelId, time), [panelId]);
  return (0, import_react41.useMemo)(
    () => buildTimelineValues(staticClips, transport, timelineDuration, loopStart, {
      play,
      pause,
      replay,
      seek
    }),
    [staticClips, transport, timelineDuration, loopStart, play, pause, replay, seek]
  );
}

// src/components/Timeline/DialTimeline.tsx
var import_react43 = require("react");
var import_react_dom4 = require("react-dom");
var import_react44 = require("motion/react");

// src/components/Timeline/transport-animation.ts
var import_react42 = require("react");
var TIME_PROPERTY = "--dial-timeline-hundredths";
var registered2 = false;
function registerTimeProperty() {
  if (registered2 || typeof CSS === "undefined" || !("registerProperty" in CSS)) return;
  registered2 = true;
  try {
    CSS.registerProperty({ name: TIME_PROPERTY, syntax: "<integer>", inherits: true, initialValue: "0" });
  } catch {
  }
}
function transportAnimation(node, total, frames) {
  if (!(total > 0) || frames.length === 0) return null;
  const tail = frames[frames.length - 1];
  const all = tail && tail.at < total ? [...frames, { ...tail, at: total }] : frames;
  const animation = node.animate(
    all.map(({ at, ...frame }) => ({ ...frame, offset: Math.min(1, Math.max(0, at / total)) })),
    { duration: total * 1e3, fill: "both", easing: "linear" }
  );
  animation.pause();
  return animation;
}
function useTransportAnimations(id, build, deps, onTime, rest = [Number.NEGATIVE_INFINITY, Number.POSITIVE_INFINITY]) {
  const buildRef = (0, import_react42.useRef)(build);
  buildRef.current = build;
  const onTimeRef = (0, import_react42.useRef)(onTime);
  onTimeRef.current = onTime;
  const restRef = (0, import_react42.useRef)(rest);
  restRef.current = rest;
  (0, import_react42.useLayoutEffect)(() => {
    let total = TimelineStore.getTransport(id).duration;
    let animations = buildRef.current(total);
    let last = Number.NaN;
    const seek = (initial) => {
      let force = initial;
      const transport = TimelineStore.getTransport(id);
      if (transport.duration !== total) {
        for (const a of animations) a?.cancel();
        total = transport.duration;
        animations = buildRef.current(total);
        force = true;
      }
      const time = transport.time;
      const [from, to] = restRef.current;
      const resting = last < from && time < from || last > to && time > to;
      if (force || !resting) {
        for (const a of animations) if (a) a.currentTime = time * 1e3;
        last = time;
      }
      onTimeRef.current?.(time);
    };
    seek(true);
    const stop2 = TimelineStore.subscribe(id, () => seek(false));
    return () => {
      stop2();
      for (const a of animations) a?.cancel();
    };
  }, [id, ...deps]);
}

// src/components/Timeline/DialTimeline.tsx
var import_jsx_runtime32 = require("react/jsx-runtime");
var DRAG_THRESHOLD_PX2 = 3;
var LIFT_PX = 12;
var TAIL_TUCK_PX = 8;
var MAJOR_TICK_TARGET_PX = 140;
var MILLISECOND_STEP = 1e-3;
var SECOND_TICK_STEPS = [
  1e-3,
  2e-3,
  5e-3,
  0.01,
  0.02,
  0.05,
  0.1,
  0.2,
  0.5,
  1,
  2,
  5,
  10,
  15,
  30,
  60,
  120,
  300,
  600
];
var MIN_TIMELINE_MAX_ZOOM = 8;
var PLAYHEAD_FLAG_WIDTH = 38;
var PLAYHEAD_FLAG_EDGE_OVERHANG = 1;
var POPOVER_WIDTH = 280;
var ZOOM_DRAG_DISTANCE = 180;
var DEFAULT_DOCK_MAX_HEIGHT = 400;
var MIN_DOCK_MAX_HEIGHT = 120;
var NO_SELECTION = /* @__PURE__ */ new Set();
var subscribeGlobalTimelines = (callback) => TimelineStore.subscribeGlobal(callback);
var getTimelines = () => TimelineStore.getTimelines();
var subscribeTimelineVisibility = (callback) => TimelineUiStore.subscribe(callback);
var getTimelineVisibility = () => TimelineUiStore.getVisible();
function runBarClick(clip, stepKey, clipPopover, actions) {
  actions.onClipClick?.(clip.key);
  if (!stepKey && clip.tracks?.length) {
    actions.toggleTracks(clip.key);
    return;
  }
  if (clipPopover) actions.openPopover();
}
var EXPORT_HINT = "Exports the timeline.";
var DialTimeline = (0, import_react43.memo)(function DialTimeline2({
  theme = "system",
  defaultVisible = true,
  visible,
  onVisibilityChange,
  defaultOpen = true,
  productionEnabled = isDevDefault,
  onExport,
  clipPopover,
  selectedClipKey,
  renderJoin,
  onTrackPress,
  actionsStart,
  container
}) {
  if (!productionEnabled) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
    DialTimelineDock,
    {
      theme,
      container: container ?? null,
      defaultVisible,
      visible,
      onVisibilityChange,
      defaultOpen,
      onExport,
      clipPopover,
      selectedClipKey,
      renderJoin,
      onTrackPress,
      actionsStart
    }
  );
});
function DialTimelineDock({
  theme,
  container,
  defaultVisible,
  visible,
  onVisibilityChange,
  defaultOpen,
  ...host
}) {
  const [mounted, setMounted] = (0, import_react43.useState)(false);
  useHints(true);
  const [dockMaxHeight, setDockMaxHeight] = (0, import_react43.useState)(DEFAULT_DOCK_MAX_HEIGHT);
  const visibilityControllerId = (0, import_react43.useRef)(/* @__PURE__ */ Symbol("dialkit-timeline-visibility"));
  const dockRef = (0, import_react43.useRef)(null);
  const resizeCleanupRef = (0, import_react43.useRef)(null);
  (0, import_react43.useEffect)(() => TimelineUiStore.registerController(visibilityControllerId.current, {
    visible,
    defaultVisible,
    onVisibilityChange
  }), []);
  (0, import_react43.useEffect)(() => {
    TimelineUiStore.updateController(visibilityControllerId.current, {
      visible,
      defaultVisible,
      onVisibilityChange
    });
  }, [defaultVisible, onVisibilityChange, visible]);
  (0, import_react43.useEffect)(() => {
    setMounted(true);
  }, []);
  (0, import_react43.useEffect)(() => observePointerFocus(), []);
  (0, import_react43.useEffect)(() => () => resizeCleanupRef.current?.(), []);
  const handleResizePointerDown = (0, import_react43.useCallback)((e) => {
    const dock = dockRef.current;
    if (!dock) return;
    e.preventDefault();
    e.stopPropagation();
    resizeCleanupRef.current?.();
    const pointerY = e.clientY;
    const startHeight = dock.getBoundingClientRect().height;
    const handlePointerMove = (event) => {
      event.preventDefault();
      const viewportMax = Math.max(MIN_DOCK_MAX_HEIGHT, window.innerHeight - 24);
      setDockMaxHeight(clamp2(startHeight + pointerY - event.clientY, MIN_DOCK_MAX_HEIGHT, viewportMax));
    };
    const finishResize = () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", finishResize);
      window.removeEventListener("pointercancel", finishResize);
      resizeCleanupRef.current = null;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: false });
    window.addEventListener("pointerup", finishResize);
    window.addEventListener("pointercancel", finishResize);
    resizeCleanupRef.current = finishResize;
  }, []);
  const timelines = (0, import_react43.useSyncExternalStore)(subscribeGlobalTimelines, getTimelines, getTimelines);
  const dockVisible = (0, import_react43.useSyncExternalStore)(
    subscribeTimelineVisibility,
    getTimelineVisibility,
    getTimelineVisibility
  );
  const hasTimelines = timelines.length > 0;
  (0, import_react43.useEffect)(() => {
    const dock = dockRef.current;
    if (!dock || typeof ResizeObserver === "undefined") return;
    const sheet = new CSSStyleSheet();
    sheet.insertRule(".dialkit-panel-wrapper, [data-timeline-clearance] {}");
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
    const { style } = sheet.cssRules[0];
    const publish = () => {
      const rect = dock.getBoundingClientRect();
      const clearance = rect.height > 0 ? Math.round(window.innerHeight - rect.top) : 0;
      style.setProperty("--dialkit-timeline-clearance", `${Math.max(0, clearance)}px`);
    };
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(dock);
    return () => {
      observer.disconnect();
      document.adoptedStyleSheets = document.adoptedStyleSheets.filter((other) => other !== sheet);
    };
  }, [dockVisible, hasTimelines, mounted]);
  if (!mounted || typeof window === "undefined" || timelines.length === 0) {
    return null;
  }
  return (0, import_react_dom4.createPortal)(
    /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "dialkit-root dialkit-timeline", "data-theme": theme, "data-contained": container ? "" : void 0, hidden: !dockVisible, children: [
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
        "div",
        {
          className: "dialkit-timeline-resize-handle",
          onPointerDown: handleResizePointerDown,
          role: "separator",
          "aria-label": "Resize timeline height",
          "data-hint": TIMELINE_HINTS.resize,
          "aria-orientation": "horizontal"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
        "div",
        {
          ref: dockRef,
          className: "dialkit-timeline-dock",
          style: { maxHeight: `min(${dockMaxHeight}px, calc(100vh - 24px))` },
          children: timelines.map((timeline) => /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
            TimelineSection,
            {
              meta: timeline,
              defaultOpen,
              theme,
              dockVisible,
              ...host
            },
            timeline.id
          ))
        }
      )
    ] }),
    container ?? document.body
  );
}
function useTransportSubscribe(id) {
  return (0, import_react43.useCallback)((callback) => TimelineStore.subscribe(id, callback), [id]);
}
function PlayPauseButton({ id }) {
  const subscribe2 = useTransportSubscribe(id);
  const getPlaying = (0, import_react43.useCallback)(() => TimelineStore.getTransport(id).playing, [id]);
  const playing = (0, import_react43.useSyncExternalStore)(subscribe2, getPlaying, getPlaying);
  return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
    import_react44.motion.button,
    {
      className: "dialkit-toolbar-add",
      onClick: () => playing ? TimelineStore.pause(id) : TimelineStore.play(id),
      "aria-label": playing ? "Pause" : "Play",
      "data-hint": TIMELINE_HINTS.play,
      whileTap: { scale: 0.9 },
      transition: { type: "spring", visualDuration: 0.15, bounce: 0.3 },
      children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { style: { position: "relative", width: 16, height: 16 }, children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_react44.AnimatePresence, { initial: false, mode: "wait", children: playing ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
        import_react44.motion.svg,
        {
          viewBox: "0 0 24 24",
          fill: "none",
          "aria-hidden": "true",
          style: { position: "absolute", inset: 0, width: 16, height: 16, color: "var(--dial-text-label)" },
          initial: { scale: 0.8, opacity: 0 },
          animate: { scale: 1, opacity: 1 },
          exit: { scale: 0.8, opacity: 0 },
          transition: { duration: 0.08 },
          children: ICON_PAUSE.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("path", { d, fill: "currentColor" }, i))
        },
        "pause"
      ) : /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
        import_react44.motion.svg,
        {
          viewBox: "0 0 24 24",
          fill: "none",
          "aria-hidden": "true",
          style: { position: "absolute", inset: 0, width: 16, height: 16, color: "var(--dial-text-label)" },
          initial: { scale: 0.8, opacity: 0 },
          animate: { scale: 1, opacity: 1 },
          exit: { scale: 0.8, opacity: 0 },
          transition: { duration: 0.08 },
          children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("path", { d: ICON_PLAY, fill: "currentColor" })
        },
        "play"
      ) }) })
    }
  );
}
function ReplayButton({ onReplay }) {
  return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
    import_react44.motion.button,
    {
      className: "dialkit-toolbar-add",
      onClick: onReplay,
      "aria-label": "Replay",
      "data-hint": TIMELINE_HINTS.replay,
      whileTap: { scale: 0.9 },
      transition: { type: "spring", visualDuration: 0.15, bounce: 0.3 },
      children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", children: ICON_REPLAY.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("path", { d, fill: "currentColor" }, i)) })
    }
  );
}
function LoopButton({ id, loop }) {
  return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
    import_react44.motion.button,
    {
      className: "dialkit-toolbar-add dialkit-timeline-toolbar-toggle dialkit-timeline-loop",
      "data-active": loop || void 0,
      "aria-pressed": loop,
      "aria-label": "Toggle loop",
      "data-hint": TIMELINE_HINTS.loop,
      onClick: () => TimelineStore.setLoop(id, !loop),
      whileTap: { scale: 0.9 },
      transition: { type: "spring", visualDuration: 0.15, bounce: 0.3 },
      children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: ICON_LOOP.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("path", { d }, i)) })
    }
  );
}
function ClipFill({ id, at, duration }) {
  const ref = (0, import_react43.useRef)(null);
  const width = () => `${timelineClipProgress(TimelineStore.getTransport(id).time, at, duration) * 100}%`;
  useTransportAnimations(
    id,
    (total) => {
      const el = ref.current;
      if (!el) return [];
      const frames = duration > 0 ? [
        { at: 0, width: "0%" },
        { at, width: "0%" },
        { at: at + duration, width: "100%" }
      ] : [
        { at: 0, width: "0%" },
        { at, width: "0%" },
        { at, width: "100%" }
      ];
      return [transportAnimation(el, total, frames)];
    },
    [at, duration],
    void 0,
    [at, at + duration]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { ref, className: "dialkit-timeline-clip-fill", style: { width: width() }, "aria-hidden": "true" });
}
function ClipTail({ id, at, left, width, lit }) {
  const subscribe2 = useTransportSubscribe(id);
  const getPlayed = (0, import_react43.useCallback)(() => TimelineStore.getTransport(id).time >= at, [at, id]);
  const played = (0, import_react43.useSyncExternalStore)(subscribe2, getPlayed, getPlayed);
  return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "dialkit-timeline-clip-tail", "data-lit": lit || played || void 0, style: { left, width }, "aria-hidden": "true" });
}
function TimelinePlayheadFlag({
  id,
  duration,
  pxPerSecond,
  viewStart,
  viewEnd,
  laneWidth,
  rulerRef,
  onResetView
}) {
  const controlRef = (0, import_react43.useRef)(null);
  const flagRef = (0, import_react43.useRef)(null);
  const settleRef = (0, import_react43.useRef)(void 0);
  useTransportAnimations(
    id,
    (total) => {
      const control = controlRef.current;
      const flag = flagRef.current;
      if (!control || !flag || !(laneWidth > 0) || !(pxPerSecond > 0)) return [];
      registerTimeProperty();
      const xAt = (time) => clamp2((time - viewStart) * pxPerSecond, 0, laneWidth);
      const timeAt = (x) => clamp2(viewStart + x / pxPerSecond, viewStart, viewEnd);
      const lastTime = timeAt(laneWidth);
      const show = transportAnimation(control, total, [
        { at: 0, visibility: "hidden" },
        { at: viewStart, visibility: "hidden" },
        { at: viewStart, visibility: "visible" },
        { at: viewEnd, visibility: "visible" },
        ...viewEnd < total ? [{ at: viewEnd, visibility: "hidden" }] : []
      ]);
      const leftAt = (x) => `calc(var(--dial-timeline-label-w) + ${x}px)`;
      const place3 = transportAnimation(control, total, [
        { at: 0, left: leftAt(0) },
        { at: viewStart, left: leftAt(0) },
        { at: lastTime, left: leftAt(xAt(lastTime)) }
      ]);
      const edge = PLAYHEAD_FLAG_WIDTH / 2 - PLAYHEAD_FLAG_EDGE_OVERHANG;
      const offsetAt = (x) => clamp2(x, edge, laneWidth - edge) - x;
      const corners = [0, edge, laneWidth - edge, laneWidth].map((x) => clamp2(x, 0, laneWidth)).sort((a, b) => a - b);
      const flagPlace = transportAnimation(flag, total, [
        { at: 0, translate: `${offsetAt(0)}px 0` },
        ...corners.map((x) => ({ at: timeAt(x), translate: `${offsetAt(x)}px 0` }))
      ]);
      const label = transportAnimation(flag, total, [
        { at: 0, [TIME_PROPERTY]: 0 },
        { at: total, [TIME_PROPERTY]: Math.round(total * 100) }
      ]);
      return [show, place3, flagPlace, label];
    },
    [viewStart, viewEnd, laneWidth, pxPerSecond],
    () => {
      clearTimeout(settleRef.current);
      settleRef.current = setTimeout(() => {
        const control = controlRef.current;
        const now2 = String(TimelineStore.getTransport(id).time);
        if (control && control.getAttribute("aria-valuenow") !== now2) control.setAttribute("aria-valuenow", now2);
      }, 150);
    }
  );
  (0, import_react43.useEffect)(() => () => clearTimeout(settleRef.current), []);
  const scrubRef = (0, import_react43.useRef)(null);
  const cleanupScrubRef = (0, import_react43.useRef)(null);
  const seekFromClientX = (0, import_react43.useCallback)((clientX) => {
    const rect = scrubRef.current?.rect;
    const scrub = scrubRef.current;
    const contentWidth = rect?.width ?? 0;
    if (!rect || !scrub || contentWidth <= 0) return;
    const nextTime = clamp2(
      scrub.viewStart + (clientX - rect.left) / contentWidth * (scrub.viewEnd - scrub.viewStart),
      scrub.viewStart,
      scrub.viewEnd
    );
    TimelineStore.seek(id, nextTime);
  }, [id]);
  const handlePointerDown = (0, import_react43.useCallback)((e) => {
    const rect = rulerRef.current?.getBoundingClientRect();
    if (!rect) return;
    e.preventDefault();
    e.stopPropagation();
    cleanupScrubRef.current?.();
    const resetView = e.shiftKey;
    scrubRef.current = {
      wasPlaying: TimelineStore.getTransport(id).playing,
      rect,
      viewStart: resetView ? 0 : viewStart,
      viewEnd: resetView ? duration : viewEnd
    };
    if (resetView) onResetView();
    TimelineStore.pause(id);
    seekFromClientX(e.clientX);
    const handleWindowPointerMove = (event) => {
      event.preventDefault();
      seekFromClientX(event.clientX);
    };
    const finishWindowScrub = () => {
      window.removeEventListener("pointermove", handleWindowPointerMove);
      window.removeEventListener("pointerup", finishWindowScrub);
      window.removeEventListener("pointercancel", finishWindowScrub);
      if (scrubRef.current?.wasPlaying) TimelineStore.play(id);
      scrubRef.current = null;
      cleanupScrubRef.current = null;
    };
    window.addEventListener("pointermove", handleWindowPointerMove, { passive: false });
    window.addEventListener("pointerup", finishWindowScrub);
    window.addEventListener("pointercancel", finishWindowScrub);
    cleanupScrubRef.current = finishWindowScrub;
  }, [duration, id, onResetView, rulerRef, seekFromClientX, viewEnd, viewStart]);
  (0, import_react43.useEffect)(() => () => cleanupScrubRef.current?.(), []);
  return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
    "div",
    {
      ref: controlRef,
      className: "dialkit-timeline-playhead-control",
      style: { left: "var(--dial-timeline-label-w)" },
      onPointerDown: handlePointerDown,
      role: "slider",
      "aria-label": "Timeline current time",
      "data-hint": TIMELINE_HINTS.playhead,
      "aria-valuemin": 0,
      "aria-valuemax": duration,
      "aria-valuenow": TimelineStore.getTransport(id).time,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "dialkit-timeline-playhead-stem" }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "dialkit-timeline-playhead-anchor", children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { ref: flagRef, className: "dialkit-timeline-playhead-flag", "data-counter": "" }) })
      ]
    }
  );
}
function TimelineOverview({
  id,
  duration,
  viewStart,
  viewEnd,
  onNavigate
}) {
  const progressRef = (0, import_react43.useRef)(null);
  const playheadRef = (0, import_react43.useRef)(null);
  useTransportAnimations(
    id,
    (total) => {
      const progress = progressRef.current;
      const playhead = playheadRef.current;
      if (!progress || !playhead) return [];
      return [
        transportAnimation(progress, total, [
          { at: 0, width: "0%" },
          { at: total, width: "100%" }
        ]),
        transportAnimation(playhead, total, [
          { at: 0, left: "0%" },
          { at: total, left: "100%" }
        ])
      ];
    },
    []
  );
  const scrubRef = (0, import_react43.useRef)(null);
  const seekFromClientX = (0, import_react43.useCallback)((clientX) => {
    const rect = scrubRef.current?.rect;
    if (!rect || rect.width <= 0 || duration <= 0) return;
    const nextTime = clamp2((clientX - rect.left) / rect.width * duration, 0, duration);
    TimelineStore.seek(id, nextTime);
    onNavigate(nextTime);
  }, [duration, id, onNavigate]);
  const handlePointerDown = (0, import_react43.useCallback)((e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubRef.current = {
      wasPlaying: TimelineStore.getTransport(id).playing,
      rect: e.currentTarget.getBoundingClientRect()
    };
    TimelineStore.pause(id);
    seekFromClientX(e.clientX);
  }, [id, seekFromClientX]);
  const handlePointerMove = (0, import_react43.useCallback)((e) => {
    if (scrubRef.current) seekFromClientX(e.clientX);
  }, [seekFromClientX]);
  const finishScrub = (0, import_react43.useCallback)(() => {
    if (scrubRef.current?.wasPlaying) TimelineStore.play(id);
    scrubRef.current = null;
  }, [id]);
  const viewportLeft = duration > 0 ? viewStart / duration * 100 : 0;
  const viewportWidth = duration > 0 ? (viewEnd - viewStart) / duration * 100 : 100;
  return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
    "div",
    {
      className: "dialkit-timeline-overview",
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: finishScrub,
      onPointerCancel: finishScrub,
      onLostPointerCapture: finishScrub,
      "data-hint": TIMELINE_HINTS.overview,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
          "div",
          {
            className: "dialkit-timeline-overview-viewport",
            "data-zoomed": viewportWidth < 99.999 || void 0,
            style: { left: `${viewportLeft}%`, width: `${viewportWidth}%` }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { ref: progressRef, className: "dialkit-timeline-overview-progress" }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { ref: playheadRef, className: "dialkit-timeline-overview-playhead" })
      ]
    }
  );
}
function clampViewStart(start, duration, visibleDuration) {
  return clamp2(start, 0, Math.max(0, duration - visibleDuration));
}
function formatRulerSeconds(time, step) {
  if (step >= 1 && Number.isInteger(time)) return formatClock(time);
  const decimals = Math.min(3, Math.max(1, Math.ceil(-Math.log10(step))));
  return `${time.toFixed(decimals)}s`;
}
var TimelineSection = (0, import_react43.memo)(function TimelineSection2({
  meta,
  defaultOpen,
  theme,
  dockVisible,
  onExport,
  clipPopover = true,
  selectedClipKey,
  renderJoin,
  onTrackPress,
  actionsStart
}) {
  const [open, setOpen] = (0, import_react43.useState)(defaultOpen);
  const [copied, setCopied] = (0, import_react43.useState)(false);
  const [popover, setPopover] = (0, import_react43.useState)(null);
  const [selectedKeys, setSelectedKeys] = (0, import_react43.useState)(NO_SELECTION);
  const selectedRef = (0, import_react43.useRef)(selectedKeys);
  selectedRef.current = selectedKeys;
  const [collapsedGroups, setCollapsedGroups] = (0, import_react43.useState)(() => /* @__PURE__ */ new Set());
  const [expandedTracks, setExpandedTracks] = (0, import_react43.useState)(() => /* @__PURE__ */ new Set());
  const [zoom, setZoom] = (0, import_react43.useState)(1);
  const [viewStart, setViewStart] = (0, import_react43.useState)(0);
  const [foldSettled, setFoldSettled] = (0, import_react43.useState)(false);
  if (!open && foldSettled) setFoldSettled(false);
  const subscribeValues = (0, import_react43.useCallback)(
    (callback) => DialStore.subscribe(meta.id, callback),
    [meta.id]
  );
  const getValues = (0, import_react43.useCallback)(() => DialStore.getValues(meta.id), [meta.id]);
  const values = (0, import_react43.useSyncExternalStore)(subscribeValues, getValues, getValues);
  const presets = DialStore.getPresets(meta.id);
  const activePresetId = DialStore.getActivePresetId(meta.id);
  const laneAreaRef = (0, import_react43.useRef)(null);
  const horizontalScrollRef = (0, import_react43.useRef)(null);
  const [laneWidth, setLaneWidth] = (0, import_react43.useState)(0);
  (0, import_react43.useLayoutEffect)(() => {
    if (!open) return;
    const ruler = laneAreaRef.current;
    if (!ruler) return;
    const measure = (entries) => {
      setLaneWidth(entries?.[0]?.borderBoxSize?.[0]?.inlineSize ?? ruler.offsetWidth);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(ruler);
    return () => observer.disconnect();
  }, [open]);
  const visibleDuration = meta.duration > 0 ? meta.duration / zoom : meta.duration;
  const safeViewStart = clampViewStart(viewStart, meta.duration, visibleDuration);
  const viewEnd = safeViewStart + visibleDuration;
  const pxPerSecond = visibleDuration > 0 && laneWidth > 0 ? laneWidth / visibleDuration : 0;
  const millisecondReadableZoom = laneWidth > 0 && meta.duration > 0 ? MAJOR_TICK_TARGET_PX * meta.duration / (MILLISECOND_STEP * 10 * laneWidth) : MIN_TIMELINE_MAX_ZOOM;
  const maxZoom = Math.max(MIN_TIMELINE_MAX_ZOOM, millisecondReadableZoom);
  (0, import_react43.useEffect)(() => {
    setZoom((current2) => clamp2(current2, 1, maxZoom));
  }, [maxZoom]);
  (0, import_react43.useEffect)(() => {
    setViewStart((current2) => clampViewStart(current2, meta.duration, meta.duration / zoom));
  }, [meta.duration, zoom]);
  (0, import_react43.useLayoutEffect)(() => {
    const scroller = horizontalScrollRef.current;
    if (!scroller || pxPerSecond <= 0) return;
    const nextScrollLeft = safeViewStart * pxPerSecond;
    if (Math.abs(scroller.scrollLeft - nextScrollLeft) > 0.5) {
      scroller.scrollLeft = nextScrollLeft;
    }
  }, [open, pxPerSecond, safeViewStart]);
  (0, import_react43.useEffect)(() => {
    if (!dockVisible) setPopover(null);
  }, [dockVisible]);
  const centerViewAt = (0, import_react43.useCallback)((time) => {
    if (zoom <= 1 || meta.duration <= 0) return;
    const windowDuration = meta.duration / zoom;
    setViewStart(clampViewStart(time - windowDuration / 2, meta.duration, windowDuration));
  }, [meta.duration, zoom]);
  const resetView = (0, import_react43.useCallback)(() => {
    setZoom(1);
    setViewStart(0);
  }, []);
  const handleReplay = (0, import_react43.useCallback)(() => {
    setViewStart(0);
    TimelineStore.replay(meta.id);
  }, [meta.id]);
  const handleHorizontalScroll = (0, import_react43.useCallback)((e) => {
    if (pxPerSecond <= 0) return;
    setViewStart(clampViewStart(
      e.currentTarget.scrollLeft / pxPerSecond,
      meta.duration,
      visibleDuration
    ));
  }, [meta.duration, pxPerSecond, visibleDuration]);
  const viewRef = (0, import_react43.useRef)({ zoom, viewStart: safeViewStart });
  viewRef.current = { zoom, viewStart: safeViewStart };
  const applyAnchoredZoom = (0, import_react43.useCallback)((nextZoom, anchorRatio, anchorTime) => {
    const nextVisibleDuration = meta.duration / nextZoom;
    const nextViewStart = clampViewStart(anchorTime - anchorRatio * nextVisibleDuration, meta.duration, nextVisibleDuration);
    viewRef.current = { zoom: nextZoom, viewStart: nextViewStart };
    setZoom(nextZoom);
    setViewStart(nextViewStart);
  }, [meta.duration]);
  const bodyRef = (0, import_react43.useRef)(null);
  const wheelRef = (0, import_react43.useRef)(() => {
  });
  wheelRef.current = (e) => {
    const factor = wheelZoomFactor(e);
    if (factor !== null) {
      e.preventDefault();
      const lane = laneAreaRef.current;
      if (!lane || meta.duration <= 0 || factor === 1) return;
      const rect = lane.getBoundingClientRect();
      const anchorRatio = rect.width > 0 ? clamp2((e.clientX - rect.left) / rect.width, 0, 1) : 0.5;
      const reached = viewRef.current;
      applyAnchoredZoom(
        clamp2(reached.zoom * factor, 1, maxZoom),
        anchorRatio,
        reached.viewStart + anchorRatio * (meta.duration / reached.zoom)
      );
      return;
    }
    const scroller = horizontalScrollRef.current;
    if (!scroller || zoom <= 1) return;
    const horizontalDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
    if (horizontalDelta === 0) return;
    if (scroller.classList.contains("lenis")) return;
    e.preventDefault();
    scroller.scrollLeft += horizontalDelta;
  };
  (0, import_react43.useEffect)(() => {
    const body = bodyRef.current;
    if (!open || !body) return;
    const onWheel = (e) => wheelRef.current(e);
    body.addEventListener("wheel", onWheel, { passive: false });
    return () => body.removeEventListener("wheel", onWheel);
  }, [open]);
  const zoomDragRef = (0, import_react43.useRef)(null);
  const rulerScrubRef = (0, import_react43.useRef)(null);
  const seekRulerFromClientX = (0, import_react43.useCallback)((clientX) => {
    const scrub = rulerScrubRef.current;
    const contentWidth = scrub?.rect.width ?? 0;
    if (!scrub || contentWidth <= 0) return;
    TimelineStore.seek(
      meta.id,
      clamp2(
        scrub.viewStart + (clientX - scrub.rect.left) / contentWidth * scrub.visibleDuration,
        scrub.viewStart,
        scrub.viewStart + scrub.visibleDuration
      )
    );
  }, [meta.id]);
  const handleRulerPointerDown = (0, import_react43.useCallback)((e) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const contentWidth = rect.width;
    if (contentWidth <= 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (!e.altKey) {
      const resetView2 = e.shiftKey;
      rulerScrubRef.current = {
        wasPlaying: TimelineStore.getTransport(meta.id).playing,
        rect,
        viewStart: resetView2 ? 0 : safeViewStart,
        visibleDuration: resetView2 ? meta.duration : visibleDuration
      };
      if (resetView2) {
        setZoom(1);
        setViewStart(0);
      }
      TimelineStore.pause(meta.id);
      seekRulerFromClientX(e.clientX);
      return;
    }
    const anchorRatio = clamp2((e.clientX - rect.left) / contentWidth, 0, 1);
    zoomDragRef.current = {
      pointerX: e.clientX,
      rect,
      zoom,
      viewStart: safeViewStart,
      anchorRatio,
      anchorTime: safeViewStart + anchorRatio * visibleDuration,
      moved: false
    };
  }, [meta.duration, meta.id, safeViewStart, seekRulerFromClientX, visibleDuration, zoom]);
  const handleRulerPointerMove = (0, import_react43.useCallback)((e) => {
    if (rulerScrubRef.current) {
      seekRulerFromClientX(e.clientX);
      return;
    }
    const drag = zoomDragRef.current;
    if (!drag || meta.duration <= 0) return;
    const dx = e.clientX - drag.pointerX;
    if (!drag.moved && Math.abs(dx) <= DRAG_THRESHOLD_PX2) return;
    drag.moved = true;
    applyAnchoredZoom(
      clamp2(drag.zoom * Math.exp(dx / ZOOM_DRAG_DISTANCE), 1, maxZoom),
      drag.anchorRatio,
      drag.anchorTime
    );
  }, [applyAnchoredZoom, maxZoom, meta.duration, seekRulerFromClientX]);
  const handleRulerPointerUp = (0, import_react43.useCallback)(() => {
    if (rulerScrubRef.current?.wasPlaying) TimelineStore.play(meta.id);
    rulerScrubRef.current = null;
    zoomDragRef.current = null;
  }, [meta.id]);
  const handleRulerPointerCancel = (0, import_react43.useCallback)(() => {
    if (rulerScrubRef.current?.wasPlaying) TimelineStore.play(meta.id);
    rulerScrubRef.current = null;
    zoomDragRef.current = null;
  }, [meta.id]);
  const trackScrubRef = (0, import_react43.useRef)(null);
  const seekTrackFromClientX = (0, import_react43.useCallback)((clientX) => {
    const scrub = trackScrubRef.current;
    const contentWidth = scrub?.rect.width ?? 0;
    if (!scrub || contentWidth <= 0) return;
    const nextTime = clamp2(
      scrub.viewStart + (clientX - scrub.rect.left) / contentWidth * scrub.visibleDuration,
      scrub.viewStart,
      scrub.viewStart + scrub.visibleDuration
    );
    TimelineStore.seek(meta.id, nextTime);
  }, [meta.id]);
  const handleTrackPointerDown = (0, import_react43.useCallback)((e) => {
    const target = e.target;
    if (target.closest(".dialkit-timeline-label, button, .dialkit-timeline-join")) return;
    if (target.closest(".dialkit-timeline-scroll-row")) return;
    if (!e.shiftKey && target.closest(".dialkit-timeline-clip")) return;
    setSelectedKeys(NO_SELECTION);
    const rect = laneAreaRef.current?.getBoundingClientRect();
    if (!rect) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const resetView2 = e.shiftKey;
    trackScrubRef.current = {
      wasPlaying: TimelineStore.getTransport(meta.id).playing,
      rect,
      viewStart: resetView2 ? 0 : safeViewStart,
      visibleDuration: resetView2 ? meta.duration : visibleDuration
    };
    if (resetView2) {
      setZoom(1);
      setViewStart(0);
    }
    setPopover(null);
    TimelineStore.pause(meta.id);
    seekTrackFromClientX(e.clientX);
  }, [meta.duration, meta.id, safeViewStart, seekTrackFromClientX, visibleDuration]);
  const handleTrackPointerMove = (0, import_react43.useCallback)((e) => {
    if (trackScrubRef.current) seekTrackFromClientX(e.clientX);
  }, [seekTrackFromClientX]);
  const finishTrackScrub = (0, import_react43.useCallback)(() => {
    if (trackScrubRef.current?.wasPlaying) TimelineStore.play(meta.id);
    trackScrubRef.current = null;
  }, [meta.id]);
  const handleCopy = (0, import_react43.useCallback)(() => {
    const normalized = normalizeTimelineValuesForCopy(DialStore.getValues(meta.id), meta.clips);
    navigator.clipboard.writeText(buildCopyInstruction("useDialTimeline", meta.name, normalized));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, [meta.clips, meta.id, meta.name]);
  const closePopover = (0, import_react43.useCallback)(() => setPopover(null), []);
  const popoverPanel = popover?.clip.panel;
  (0, import_react43.useEffect)(() => {
    if (!popoverPanel) return;
    DialStore.setPanelInPopover(popoverPanel, true);
    return () => DialStore.setPanelInPopover(popoverPanel, false);
  }, [popoverPanel]);
  const shownPanelRef = (0, import_react43.useRef)(void 0);
  (0, import_react43.useEffect)(() => {
    const previous = shownPanelRef.current;
    shownPanelRef.current = popoverPanel;
    if (!previous || previous === popoverPanel) return;
    const shown = DialStore.getPanels("panel").find((panel) => panel.name === previous);
    if (shown && "onClose" in shown && typeof shown.onClose === "function") shown.onClose();
  }, [popoverPanel]);
  const openClipPopover = (0, import_react43.useCallback)(
    (clip, rect, stepKey) => {
      const targetPath = stepKey ? `${clip.key}.${stepKey}` : clip.key;
      const exclude = stepKey ? void 0 : clipPopoverExclusions(clip);
      if (!clip.panel && getClipControls(meta.id, targetPath, exclude).length === 0) return;
      setPopover(
        (prev) => prev?.clip.key === clip.key && prev?.stepKey === stepKey ? null : {
          clip,
          stepKey,
          anchor: {
            left: rect.left,
            top: rect.top,
            right: rect.right,
            bottom: rect.bottom,
            width: rect.width,
            height: rect.height
          }
        }
      );
    },
    [meta.id]
  );
  const toggleTracks = (0, import_react43.useCallback)((clipKey) => {
    setExpandedTracks((prev) => {
      const next = new Set(prev);
      if (next.has(clipKey)) next.delete(clipKey);
      else next.add(clipKey);
      return next;
    });
  }, []);
  const onClipClick = meta.onClipClick;
  const handleBarClick = (0, import_react43.useCallback)(
    (clip, rect, stepKey) => {
      runBarClick(clip, stepKey, clipPopover, {
        onClipClick,
        toggleTracks,
        openPopover: () => openClipPopover(clip, rect, stepKey)
      });
    },
    [clipPopover, onClipClick, openClipPopover, toggleTracks]
  );
  const singleTrack = meta.track === "single";
  const getDragBounds = (0, import_react43.useCallback)((clipKey) => {
    const transport = TimelineStore.getTransport(meta.id);
    return timelineClipDragBounds(
      timelineClipSpans(DialStore.getValues(meta.id), meta.clips, meta.duration),
      clipKey,
      meta.duration,
      { singleTrack, playhead: transport.playing ? void 0 : transport.time }
    );
  }, [meta.clips, meta.duration, meta.id, singleTrack]);
  (0, import_react43.useEffect)(() => {
    if (!singleTrack) return;
    const onPointerDown = (e) => {
      const target = e.target;
      if (target?.closest?.(".dialkit-timeline-clip, [data-timeline-popover]")) return;
      setSelectedKeys((prev) => prev.size ? NO_SELECTION : prev);
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    return () => document.removeEventListener("pointerdown", onPointerDown, true);
  }, [singleTrack]);
  const blockRef = (0, import_react43.useRef)(null);
  const pressClip = (key, press) => {
    const next = pressTimelineSelection(selectedRef.current, key, press);
    if (next !== selectedRef.current) {
      selectedRef.current = next;
      setSelectedKeys(next);
    }
    blockRef.current = null;
    const clip = meta.clips.find((candidate) => candidate.key === key);
    if (press !== "select" || !clip) return;
    const laneClips = meta.clips.filter((other) => other.lane === clip.lane);
    const keys = new Set(laneClips.filter((other) => next.has(other.key)).map((other) => other.key));
    if (keys.size < 2) return;
    const spans = timelineClipSpans(DialStore.getValues(meta.id), laneClips, meta.duration);
    const opening = clip.lane === void 0 && meta.pinStart && spans.length ? spans.reduce((a, b) => b.at < a.at ? b : a).key : null;
    blockRef.current = { key, spans, keys, locked: opening !== null && keys.has(opening) };
  };
  const moveBlock = (key, dt, snap) => {
    const block = blockRef.current;
    if (!block || block.key !== key) return false;
    if (block.locked) return true;
    const transport = TimelineStore.getTransport(meta.id);
    const delta = timelineBlockMove(block.spans, block.keys, dt, {
      snap,
      playhead: transport.playing ? void 0 : transport.time
    });
    const writes = {};
    for (const span of block.spans) {
      if (block.keys.has(span.key)) writes[`${span.key}.at`] = round22(span.at + delta);
    }
    DialStore.updateValues(meta.id, writes, { source: "user" });
    return true;
  };
  const [reorderCue, setReorderCue] = (0, import_react43.useState)(null);
  const reorderRef = (0, import_react43.useRef)(null);
  const liftClip = (clip) => {
    const block = blockRef.current?.key === clip.key ? blockRef.current : null;
    if (block) {
      const restore = {};
      for (const span of block.spans) if (block.keys.has(span.key)) restore[`${span.key}.at`] = span.at;
      DialStore.updateValues(meta.id, restore, { source: "user" });
    }
    const laneClips = meta.clips.filter((other) => other.lane === clip.lane);
    const spans = timelineClipSpans(DialStore.getValues(meta.id), laneClips, meta.duration).sort((a, b) => a.at - b.at);
    const keys = block ? spans.filter((span) => block.keys.has(span.key)).map((span) => span.key) : [clip.key];
    reorderRef.current = { keys, spans, slot: null };
    setReorderCue({ keys, lane: clip.lane, time: null });
  };
  const hoverReorder = (clientX) => {
    const reorder = reorderRef.current;
    const rect = laneAreaRef.current?.getBoundingClientRect();
    if (!reorder || !rect || pxPerSecond <= 0) return;
    const time = safeViewStart + (clientX - rect.left) / pxPerSecond;
    const slot = timelineReorderSlot(reorder.spans, reorder.keys, time);
    reorder.slot = slot;
    const others = reorder.spans.filter((span) => !reorder.keys.includes(span.key));
    const last = others[others.length - 1];
    const cueTime = others[slot]?.at ?? (last ? last.at + last.duration : 0);
    setReorderCue((prev) => prev && prev.time !== cueTime ? { ...prev, time: cueTime } : prev);
  };
  const dropReorder = () => {
    const reorder = reorderRef.current;
    reorderRef.current = null;
    setReorderCue(null);
    if (!reorder || reorder.slot === null) return;
    const writes = {};
    for (const [key, at] of Object.entries(timelineReorderAts(reorder.spans, reorder.keys, reorder.slot))) {
      writes[`${key}.at`] = at;
    }
    DialStore.updateValues(meta.id, writes, { source: "user" });
  };
  const toggleGroup = (0, import_react43.useCallback)((group) => {
    setCollapsedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(group)) next.delete(group);
      else next.add(group);
      return next;
    });
  }, []);
  const rawStep = pxPerSecond > 0 ? MAJOR_TICK_TARGET_PX / pxPerSecond : 1;
  const adaptiveMajorStep = SECOND_TICK_STEPS.find((step) => step >= rawStep) ?? SECOND_TICK_STEPS[SECOND_TICK_STEPS.length - 1];
  const majorStep = zoom < 1.5 && meta.duration >= 1 ? Math.max(1, adaptiveMajorStep) : adaptiveMajorStep;
  const fineTickStep = majorStep / 10;
  const majorTicks = [];
  const mediumTicks = [];
  const fineTicks = [];
  const firstMajorTick = Math.ceil((safeViewStart - 1e-6) / majorStep) * majorStep;
  for (let t = firstMajorTick; t <= viewEnd + 1e-6; t += majorStep) {
    majorTicks.push(Number(t.toFixed(4)));
  }
  const firstFineIndex = Math.ceil((safeViewStart - 1e-6) / fineTickStep);
  const lastFineIndex = Math.floor((viewEnd + 1e-6) / fineTickStep);
  for (let index = firstFineIndex; index <= lastFineIndex; index++) {
    if (index % 10 === 0) continue;
    const tick = Number((index * fineTickStep).toFixed(6));
    if (index % 5 === 0) mediumTicks.push(tick);
    else fineTicks.push(tick);
  }
  const rows2 = [];
  let lastGroup;
  const lanes = singleTrack ? singleTrackLanes(meta.clips) : [];
  if (singleTrack) for (const lane of [void 0, ...lanes]) {
    const laneClips = meta.clips.filter((clip) => clip.lane === lane);
    const label = lane === void 0 ? null : laneClips.find((clip) => clip.laneLabel)?.laneLabel ?? laneClips[0]?.label ?? lane;
    const stats = laneClips.map((clip) => ({ clip, stat: computeClipStaticFromValues(values, clip, meta.duration) }));
    const pinnedKey = lane === void 0 && meta.pinStart && stats.length ? stats.reduce((a, b) => b.stat.at < a.stat.at ? b : a).clip.key : null;
    const joins = renderJoin && lane === void 0 && pxPerSecond > 0 ? timelineJoins(stats.map(({ clip, stat }) => ({ key: clip.key, at: stat.at, duration: stat.duration }))).filter((join) => join.time >= safeViewStart && join.time <= viewEnd) : [];
    rows2.push(
      /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "dialkit-timeline-row", "data-lane": lane === void 0 ? void 0 : "", "data-joins": renderJoin && lane === void 0 ? "" : void 0, children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "dialkit-timeline-label", children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "dialkit-timeline-lane", children: [
          stats.map(({ clip, stat }) => {
            return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
              TimelineClip,
              {
                timelineId: meta.id,
                clip,
                at: stat.at,
                duration: stat.duration,
                loop: stat.loop,
                fixedDuration: stat.isPhysics,
                single: true,
                pinned: clip.key === pinnedKey,
                lifted: reorderCue?.keys.includes(clip.key) ?? false,
                onLift: liftClip,
                onReorderHover: hoverReorder,
                onReorderDrop: dropReorder,
                pxPerSecond,
                viewStart: safeViewStart,
                timelineDuration: meta.duration,
                selected: selectedKeys.has(clip.key) || popover?.clip.key === clip.key || clip.key === selectedClipKey,
                getDragBounds,
                onPress: pressClip,
                onBlockMove: moveBlock,
                onClick: handleBarClick,
                onDrag: closePopover
              },
              clip.key
            );
          }),
          reorderCue && reorderCue.time !== null && reorderCue.lane === lane && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "dialkit-timeline-reorder-cue", style: { left: (reorderCue.time - safeViewStart) * pxPerSecond }, "aria-hidden": "true" })
        ] }),
        joins.map((join) => /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
          "div",
          {
            className: "dialkit-timeline-join",
            style: { left: `calc(var(--dial-timeline-label-w) + ${Math.round((join.time - safeViewStart) * pxPerSecond)}px)` },
            children: renderJoin?.({ fromKey: join.fromKey, toKey: join.toKey })
          },
          `${join.fromKey}>${join.toKey}`
        ))
      ] }, lane === void 0 ? "single" : `lane:${lane}`)
    );
  }
  else for (const clip of meta.clips) {
    if (clip.group !== lastGroup) {
      lastGroup = clip.group;
      if (clip.group) {
        const group = clip.group;
        const isCollapsed = collapsedGroups.has(group);
        rows2.push(
          /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "dialkit-timeline-row dialkit-timeline-group-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "dialkit-timeline-label", children: [
              /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
                "button",
                {
                  className: "dialkit-timeline-group-toggle",
                  "data-open": !isCollapsed,
                  onClick: () => toggleGroup(group),
                  "aria-label": isCollapsed ? "Expand layer" : "Collapse layer",
                  children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("path", { d: ICON_CHEVRON }) })
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { children: formatLabel(group) })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "dialkit-timeline-lane" })
          ] }, `group:${group}`)
        );
      }
    }
    if (clip.group && collapsedGroups.has(clip.group)) continue;
    const isProps = Boolean(clip.tracks?.length);
    const tracksOpen = isProps && expandedTracks.has(clip.key);
    const stat = computeClipStaticFromValues(values, clip, meta.duration);
    rows2.push(
      /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "dialkit-timeline-row", "data-grouped": clip.group ? "" : void 0, children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "dialkit-timeline-label", children: [
          isProps ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
            "button",
            {
              className: "dialkit-timeline-group-toggle",
              "data-open": tracksOpen,
              onClick: (e) => {
                e.stopPropagation();
                toggleTracks(clip.key);
              },
              "aria-label": tracksOpen ? "Collapse properties" : "Expand properties",
              children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("path", { d: ICON_CHEVRON }) })
            }
          ) : null,
          clip.label
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "dialkit-timeline-lane", children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
          TimelineClip,
          {
            timelineId: meta.id,
            clip,
            at: stat.at,
            duration: stat.duration,
            loop: stat.loop,
            steps: clip.stepKeys?.length ? stat.tracks[0]?.steps : void 0,
            fixedDuration: isProps ? true : stat.isPhysics,
            composite: isProps,
            pxPerSecond,
            viewStart: safeViewStart,
            timelineDuration: meta.duration,
            selected: popover?.clip.key === clip.key || clip.key === selectedClipKey,
            selectedStepKey: popover?.clip.key === clip.key ? popover.stepKey : void 0,
            getDragBounds,
            onClick: handleBarClick,
            onDrag: closePopover
          }
        ) })
      ] }, clip.key)
    );
    if (tracksOpen) {
      for (const trackRef of clip.tracks ?? []) {
        const track = stat.tracks.find((candidate) => candidate.prop === trackRef.prop);
        if (!track) continue;
        const trackKey = `${clip.key}.${trackRef.prop}`;
        const trackMeta = {
          key: trackKey,
          label: `${clip.label} \xB7 ${formatLabel(trackRef.prop)}`,
          color: clip.color,
          loop: clip.loop,
          group: clip.group,
          stepKeys: trackRef.stepKeys
        };
        rows2.push(
          /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
            "div",
            {
              className: "dialkit-timeline-row dialkit-timeline-track-row",
              "data-grouped": clip.group ? "" : void 0,
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "dialkit-timeline-label", children: formatLabel(trackRef.prop) }),
                /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "dialkit-timeline-lane", children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
                  TimelineClip,
                  {
                    timelineId: meta.id,
                    clip: trackMeta,
                    at: stat.at + track.delay,
                    duration: track.duration,
                    loop: stat.loop,
                    steps: trackRef.stepKeys?.length ? track.steps : void 0,
                    fixedDuration: !trackRef.stepKeys?.length && track.steps[0]?.isPhysics === true,
                    baseAt: stat.at,
                    delayMode: true,
                    pxPerSecond,
                    viewStart: safeViewStart,
                    timelineDuration: meta.duration,
                    selected: popover?.clip.key === trackKey,
                    selectedStepKey: popover?.clip.key === trackKey ? popover.stepKey : void 0,
                    getDragBounds,
                    onClick: openClipPopover,
                    onDrag: closePopover
                  }
                ) })
              ]
            },
            trackKey
          )
        );
      }
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
    "div",
    {
      className: "dialkit-timeline-section",
      role: "group",
      "aria-label": meta.name,
      "data-track": singleTrack ? "single" : void 0,
      "data-lanes": lanes.length > 0 || void 0,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "dialkit-timeline-header", "data-open": open || void 0, children: [
          /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "dialkit-timeline-transport", children: [
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(PlayPauseButton, { id: meta.id }),
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(ReplayButton, { onReplay: handleReplay }),
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(LoopButton, { id: meta.id, loop: meta.loop })
          ] }),
          !open && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
            TimelineOverview,
            {
              id: meta.id,
              duration: meta.duration,
              viewStart: safeViewStart,
              viewEnd,
              onNavigate: centerViewAt
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "dialkit-timeline-actions", children: [
            actionsStart,
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
              PresetManager,
              {
                panelId: meta.id,
                presets,
                activePresetId,
                noun: "sequence"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
              import_react44.motion.button,
              {
                className: "dialkit-toolbar-add",
                onClick: handleCopy,
                "aria-label": copied ? "Copied parameters" : "Copy parameters",
                "data-hint": TIMELINE_HINTS.copy,
                whileTap: { scale: 0.9 },
                transition: { type: "spring", visualDuration: 0.15, bounce: 0.3 },
                children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { style: { position: "relative", width: 16, height: 16 }, children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_react44.AnimatePresence, { initial: false, mode: "wait", children: copied ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
                  import_react44.motion.svg,
                  {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    "aria-hidden": "true",
                    style: { position: "absolute", inset: 0, width: 16, height: 16 },
                    initial: { scale: 0.8, opacity: 0 },
                    animate: { scale: 1, opacity: 1 },
                    exit: { scale: 0.8, opacity: 0 },
                    transition: { duration: 0.08 },
                    children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("path", { d: ICON_CHECK })
                  },
                  "check"
                ) : /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
                  import_react44.motion.svg,
                  {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    "aria-hidden": "true",
                    style: { position: "absolute", inset: 0, width: 16, height: 16 },
                    initial: { scale: 0.8, opacity: 0 },
                    animate: { scale: 1, opacity: 1 },
                    exit: { scale: 0.8, opacity: 0 },
                    transition: { duration: 0.08 },
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("path", { d: ICON_CLIPBOARD_PLAIN.board, stroke: "currentColor", strokeWidth: "2", strokeLinejoin: "round" }),
                      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("path", { d: ICON_CLIPBOARD_PLAIN.body, stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" })
                    ]
                  },
                  "clipboard"
                ) }) })
              }
            ),
            onExport && /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
              import_react44.motion.button,
              {
                className: "dialkit-toolbar-add dialkit-timeline-export",
                onClick: onExport,
                "aria-label": "Export",
                "data-hint": EXPORT_HINT,
                whileTap: { scale: 0.9 },
                transition: { type: "spring", visualDuration: 0.15, bounce: 0.3 },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("path", { d: "M12 3v12" }),
                    /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("path", { d: "m7 10 5 5 5-5" }),
                    /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("path", { d: "M5 21h14" })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { children: "Export" })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
              "button",
              {
                className: "dialkit-timeline-chevron",
                "data-open": open,
                "aria-expanded": open,
                onClick: () => setOpen(!open),
                "aria-label": open ? "Collapse timeline" : "Expand timeline",
                "data-hint": TIMELINE_HINTS.toggle,
                children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("path", { d: ICON_CHEVRON }) })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_react44.AnimatePresence, { initial: false, children: open && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
          import_react44.motion.div,
          {
            className: "dialkit-timeline-fold",
            initial: { height: 0, overflow: "clip" },
            animate: { height: "auto", overflow: foldSettled ? "visible" : "clip" },
            exit: { height: 0, overflow: "clip" },
            transition: { type: "spring", visualDuration: 0.35, bounce: 0.1 },
            onAnimationComplete: (definition) => {
              if (open && definition.height === "auto") setFoldSettled(true);
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
              "div",
              {
                ref: bodyRef,
                className: "dialkit-timeline-body",
                onPointerDownCapture: onTrackPress && ((e) => {
                  if (!e.target.closest?.(".dialkit-timeline-clip, .dialkit-timeline-join")) onTrackPress();
                }),
                onPointerDown: handleTrackPointerDown,
                onPointerMove: handleTrackPointerMove,
                onPointerUp: finishTrackScrub,
                onPointerCancel: finishTrackScrub,
                onLostPointerCapture: finishTrackScrub,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "dialkit-timeline-grid", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "dialkit-timeline-row dialkit-timeline-ruler-row", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "dialkit-timeline-label" }),
                      /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
                        "div",
                        {
                          ref: laneAreaRef,
                          className: "dialkit-timeline-ruler",
                          onPointerDown: handleRulerPointerDown,
                          onPointerMove: handleRulerPointerMove,
                          onPointerUp: handleRulerPointerUp,
                          onPointerCancel: handleRulerPointerCancel,
                          onLostPointerCapture: handleRulerPointerCancel,
                          "data-hint": TIMELINE_HINTS.ruler,
                          children: [
                            fineTicks.map((t) => /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "dialkit-timeline-tick dialkit-timeline-tick-fine", style: { left: (t - safeViewStart) * pxPerSecond } }, `fine:${t}`)),
                            mediumTicks.map((t) => /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "dialkit-timeline-tick dialkit-timeline-tick-medium", style: { left: (t - safeViewStart) * pxPerSecond } }, `medium:${t}`)),
                            majorTicks.map((t) => /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "dialkit-timeline-tick", style: { left: (t - safeViewStart) * pxPerSecond }, children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "dialkit-timeline-tick-label", children: formatRulerSeconds(t, majorStep) }) }, t))
                          ]
                        }
                      )
                    ] }),
                    rows2,
                    pxPerSecond > 0 && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
                      TimelinePlayheadFlag,
                      {
                        id: meta.id,
                        duration: meta.duration,
                        pxPerSecond,
                        viewStart: safeViewStart,
                        viewEnd,
                        laneWidth,
                        rulerRef: laneAreaRef,
                        onResetView: resetView
                      }
                    )
                  ] }),
                  zoom > 1 && /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "dialkit-timeline-scroll-row", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "dialkit-timeline-label" }),
                    /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
                      "div",
                      {
                        ref: horizontalScrollRef,
                        className: "dialkit-timeline-horizontal-scroll",
                        onScroll: handleHorizontalScroll,
                        "aria-label": "Timeline horizontal scroll",
                        children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { style: { width: laneWidth * zoom } })
                      }
                    )
                  ] })
                ]
              }
            )
          },
          "body"
        ) }),
        popover && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
          ClipPopover,
          {
            panelId: meta.id,
            popover,
            values,
            theme,
            maxDuration: singleTrack && !popover.stepKey ? singleTrackMaxDuration(getDragBounds(popover.clip.key), computeClipStaticFromValues(values, popover.clip, meta.duration).at) : void 0,
            physicsSettleCap: singleTrack && !popover.stepKey ? physicsSettleCapFor(getDragBounds(popover.clip.key), computeClipStaticFromValues(values, popover.clip, meta.duration).at) : void 0,
            onClose: closePopover
          }
        )
      ]
    }
  );
});
function ClipPopover({
  panelId,
  popover,
  values,
  theme,
  maxDuration,
  physicsSettleCap,
  onClose
}) {
  const ref = (0, import_react43.useRef)(null);
  const [naturalHeight, setNaturalHeight] = (0, import_react43.useState)(0);
  const [viewport, setViewport] = (0, import_react43.useState)(() => ({
    width: window.visualViewport?.width ?? window.innerWidth,
    height: window.visualViewport?.height ?? window.innerHeight,
    offsetLeft: window.visualViewport?.offsetLeft ?? 0,
    offsetTop: window.visualViewport?.offsetTop ?? 0
  }));
  const hostPanels = (0, import_react43.useSyncExternalStore)(subscribePanels, readPanels, readPanels);
  const hostPanel = popover.clip.panel ? hostPanels.find((panel) => panel.name === popover.clip.panel) : void 0;
  (0, import_react43.useLayoutEffect)(() => {
    const element11 = ref.current;
    if (!element11) return;
    const measure = () => setNaturalHeight(element11.scrollHeight + 2);
    measure();
    const observer = new ResizeObserver(measure);
    const body = element11.querySelector(".dialkit-timeline-popover-body");
    observer.observe(body ?? element11);
    return () => observer.disconnect();
  }, [popover.clip.key, popover.stepKey, hostPanel?.id]);
  (0, import_react43.useEffect)(() => {
    const updateViewport = () => setViewport({
      width: window.visualViewport?.width ?? window.innerWidth,
      height: window.visualViewport?.height ?? window.innerHeight,
      offsetLeft: window.visualViewport?.offsetLeft ?? 0,
      offsetTop: window.visualViewport?.offsetTop ?? 0
    });
    window.addEventListener("resize", updateViewport);
    window.visualViewport?.addEventListener("resize", updateViewport);
    window.visualViewport?.addEventListener("scroll", updateViewport);
    return () => {
      window.removeEventListener("resize", updateViewport);
      window.visualViewport?.removeEventListener("resize", updateViewport);
      window.visualViewport?.removeEventListener("scroll", updateViewport);
    };
  }, []);
  (0, import_react43.useEffect)(() => {
    const handlePointerDown = (e) => {
      const target = e.target;
      if (target.closest?.("[data-timeline-popover]")) return;
      if (target.closest?.(".dialkit-timeline-clip")) return;
      if (target.closest?.(".dialkit-timeline-label")) return;
      onClose();
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("pointerdown", handlePointerDown, true);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown, true);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);
  const { clip, stepKey } = popover;
  let controls;
  let title;
  if (clip.panel) {
    controls = [];
    title = clip.label;
  } else if (stepKey) {
    controls = getClipControls(panelId, `${clip.key}.${stepKey}`);
    if (stepKey === clip.stepKeys?.[0]) {
      const from = getControlAt(panelId, `${clip.key}.from`);
      if (from) {
        const toIndex = controls.findIndex((control) => control.path === `${clip.key}.${stepKey}.to`);
        controls = toIndex >= 0 ? [...controls.slice(0, toIndex), from, ...controls.slice(toIndex)] : [...controls, from];
      }
    }
    title = `${clip.label} \xB7 ${formatStepLabel(stepKey)}`;
  } else {
    controls = getClipControls(panelId, clip.key, clipPopoverExclusions(clip));
    title = clip.label;
  }
  if (!clip.panel && controls.length === 0) return null;
  const targetPath = stepKey ? `${clip.key}.${stepKey}` : clip.key;
  const durationMeta = getControlAt(panelId, `${targetPath}.duration`);
  const durationValue = durationMeta ? values[durationMeta.path] : void 0;
  const durationMin = Math.max(stepKey ? TIMELINE_MIN_CLIP_DURATION : segmentedMinDuration(clip.segments), durationMeta?.min ?? 0);
  const durationMax = maxDuration === void 0 ? durationMeta?.max : Math.max(durationMin, Math.min(durationMeta?.max ?? maxDuration, maxDuration));
  const transitionDuration = durationMeta?.type === "slider" && typeof durationValue === "number" ? {
    value: durationValue,
    onChange: (next) => DialStore.updateValue(
      panelId,
      durationMeta.path,
      // A typed value skips the slider's own bounds.
      clamp2(next, durationMin, durationMax ?? Number.POSITIVE_INFINITY),
      { source: "user" }
    ),
    min: durationMin,
    max: durationMax,
    step: durationMeta.step,
    hint: durationMeta.hint
  } : void 0;
  const displayValues = timelinePopoverDisplayValues(values, clip.key, clip.stepKeys, stepKey);
  const viewportRight = viewport.offsetLeft + viewport.width;
  const viewportBottom = viewport.offsetTop + viewport.height;
  const popoverWidth = Math.min(POPOVER_WIDTH, Math.max(220, viewport.width - 24));
  const left = clamp2(
    popover.anchor.left + popover.anchor.width / 2 - popoverWidth / 2,
    viewport.offsetLeft + 12,
    Math.max(viewport.offsetLeft + 12, viewportRight - popoverWidth - 12)
  );
  const spaceAbove = Math.max(0, popover.anchor.top - viewport.offsetTop - 22);
  const spaceBelow = Math.max(0, viewportBottom - popover.anchor.bottom - 22);
  const placeAbove = naturalHeight === 0 ? spaceAbove >= spaceBelow : naturalHeight <= spaceAbove || naturalHeight > spaceBelow && spaceAbove >= spaceBelow;
  const availableHeight = placeAbove ? spaceAbove : spaceBelow;
  const renderedHeight = Math.min(naturalHeight || availableHeight, availableHeight);
  const unclampedTop = placeAbove ? popover.anchor.top - 10 - renderedHeight : popover.anchor.bottom + 10;
  const top = clamp2(
    unclampedTop,
    viewport.offsetTop + 12,
    Math.max(viewport.offsetTop + 12, viewportBottom - renderedHeight - 12)
  );
  return (0, import_react_dom4.createPortal)(
    /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "dialkit-root", "data-theme": theme, "data-timeline-popover": "", children: /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
      "div",
      {
        ref,
        className: "dialkit-timeline-popover",
        "data-placement": placeAbove ? "above" : "below",
        style: {
          left,
          top,
          width: popoverWidth,
          maxHeight: availableHeight,
          // Hidden until measured and, for a host panel, until it has
          // registered and filled the popover.
          visibility: naturalHeight > 0 && (!clip.panel || hostPanel) ? "visible" : "hidden"
        },
        role: "dialog",
        "aria-label": `Edit ${title}`,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "dialkit-timeline-popover-header", children: [
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "dialkit-timeline-popover-title", children: title }),
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("button", { className: "dialkit-timeline-popover-close", onClick: onClose, "aria-label": "Close editor", "data-hint": TIMELINE_HINTS.closeEditor, children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("path", { d: "M6 6L18 18M18 6L6 18" }) }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "dialkit-timeline-popover-body", children: clip.panel ? hostPanel && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(PopoverPanelControls, { panelId: hostPanel.id }, hostPanel.id) : /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
            ControlRenderer,
            {
              panelId,
              controls,
              values: displayValues,
              transitionDuration,
              physicsSettleCap
            }
          ) })
        ]
      }
    ) }),
    document.body
  );
}
var subscribePanels = (listener) => DialStore.subscribeGlobal(listener);
var readPanels = () => DialStore.getPanels("panel");
function PopoverPanelControls({ panelId }) {
  const subscribe2 = (0, import_react43.useCallback)((listener) => DialStore.subscribe(panelId, listener), [panelId]);
  const readPanel = (0, import_react43.useCallback)(() => DialStore.getPanel(panelId), [panelId]);
  const readValues = (0, import_react43.useCallback)(() => DialStore.getValues(panelId), [panelId]);
  const panel = (0, import_react43.useSyncExternalStore)(subscribe2, readPanel, readPanel);
  const values = (0, import_react43.useSyncExternalStore)(subscribe2, readValues, readValues);
  const [openFolder, setOpenFolder] = (0, import_react43.useState)(void 0);
  if (!panel) return null;
  const accordion = isAccordionPanel(panel, false);
  return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
    ControlRenderer,
    {
      panelId,
      controls: panel.controls,
      values,
      openFolder: accordion ? resolveOpenFolder(panel.controls, openFolder) : void 0,
      onOpenFolderChange: accordion ? setOpenFolder : void 0,
      animateControls: true
    }
  );
}
function singleTrackMaxDuration(bounds, at) {
  return Number.isFinite(bounds.end) ? bounds.end - at : void 0;
}
function physicsSettleCapFor(bounds, at) {
  return bounds.next === void 0 ? void 0 : Math.max(TIMELINE_MIN_CLIP_DURATION, bounds.next - at);
}
function clipPopoverExclusions(clip) {
  return /* @__PURE__ */ new Set([
    ...clip.stepKeys ?? [],
    ...clip.tracks?.map((track) => track.prop) ?? []
  ]);
}
function getClipControls(panelId, controlPath, excludeChildren) {
  const panel = DialStore.getPanel(panelId);
  const folder = panel ? findControl(panel.controls, controlPath) : null;
  if (!folder?.children) return [];
  return folder.children.filter((control) => {
    const childKey = control.path.slice(controlPath.length + 1);
    if (childKey === "at" || childKey === "duration") return false;
    return !excludeChildren?.has(childKey);
  });
}
function getControlAt(panelId, path) {
  const panel = DialStore.getPanel(panelId);
  return panel ? findControl(panel.controls, path) : null;
}
function TimelineClip({
  timelineId,
  clip,
  at,
  duration,
  loop,
  steps,
  fixedDuration,
  composite = false,
  single = false,
  pinned = false,
  lifted = false,
  onLift,
  onReorderHover,
  onReorderDrop,
  baseAt = 0,
  delayMode = false,
  pxPerSecond,
  viewStart,
  timelineDuration,
  selected,
  selectedStepKey,
  getDragBounds,
  onPress,
  onBlockMove,
  onClick,
  onDrag
}) {
  const dragRef = (0, import_react43.useRef)(null);
  const [dragging, setDragging] = (0, import_react43.useState)(false);
  const [hovered, setHovered] = (0, import_react43.useState)(false);
  const subscribeTimeline = useTransportSubscribe(timelineId);
  const getHighlighted = (0, import_react43.useCallback)(
    () => single && TimelineStore.getTimeline(timelineId)?.highlightedClip === clip.key,
    [single, timelineId, clip.key]
  );
  const highlighted = (0, import_react43.useSyncExternalStore)(subscribeTimeline, getHighlighted, getHighlighted);
  const isSteps = Boolean(steps?.length);
  const tail = single ? clip.tail ?? 0 : 0;
  const handlePointerDown = (0, import_react43.useCallback)(
    (e) => {
      if (e.shiftKey && !onPress) return;
      e.stopPropagation();
      const target = e.target;
      let mode = "move";
      let boundaryIndex;
      const boundary = target.dataset?.boundary;
      if (boundary !== void 0) {
        mode = "boundary";
        boundaryIndex = Number(boundary);
      } else if (!fixedDuration) {
        const edge = target.dataset?.edge;
        if (edge) mode = edge;
      }
      if (e.shiftKey) {
        if (mode === "move") onPress?.(clip.key, "toggle");
        return;
      }
      onPress?.(clip.key, mode === "move" ? "select" : "edge");
      dragRef.current = {
        mode,
        boundaryIndex,
        pointerX: e.clientX,
        pointerY: e.clientY,
        at,
        duration,
        bounds: getDragBounds(clip.key),
        stepDurations: steps?.map((step) => step.duration),
        clickEl: target.closest?.("[data-step]") ?? null,
        moved: false,
        locked: pinned && mode === "move"
      };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    [at, clip.key, duration, fixedDuration, getDragBounds, onPress, pinned, steps]
  );
  const handlePointerMove = (0, import_react43.useCallback)(
    (e) => {
      const drag = dragRef.current;
      if (!drag || pxPerSecond <= 0 || drag.locked) return;
      const dx = e.clientX - drag.pointerX;
      const dy = e.clientY - drag.pointerY;
      const liftable = drag.mode === "move" && onLift !== void 0;
      if (!drag.moved) {
        if (Math.abs(dx) <= DRAG_THRESHOLD_PX2 && !(liftable && Math.abs(dy) > DRAG_THRESHOLD_PX2)) return;
        drag.moved = true;
        setDragging(true);
        onDrag();
      }
      if (liftable) {
        if (!drag.lifted && Math.abs(dy) > LIFT_PX) {
          drag.lifted = true;
          DialStore.updateValue(timelineId, `${clip.key}.at`, drag.at, { source: "user" });
          onLift(clip);
        }
        if (drag.lifted) {
          onReorderHover?.(e.clientX);
          return;
        }
      }
      const dt = dx / pxPerSecond;
      if (drag.mode === "boundary" && steps && drag.stepDurations) {
        const index = drag.boundaryIndex ?? 0;
        const others = drag.stepDurations.reduce((sum, d, j) => j === index ? sum : sum + d, 0);
        DialStore.updateValue(
          timelineId,
          `${clip.key}.${steps[index].key ?? ""}.duration`,
          clampStepResize(drag.stepDurations[index] + dt, drag.at, others, timelineDuration),
          { source: "user" }
        );
      } else if (drag.mode === "move" && onBlockMove?.(clip.key, dt, e.metaKey || e.ctrlKey)) {
      } else if (!delayMode && drag.mode !== "boundary" && !(drag.mode === "start" && steps)) {
        const next = dragTimelineClip(
          drag.mode,
          { at: drag.at, duration: drag.duration, tail, minDuration: segmentedMinDuration(clip.segments) },
          dt,
          drag.bounds,
          e.metaKey || e.ctrlKey
        );
        DialStore.updateValues(timelineId, {
          ...drag.mode !== "end" && { [`${clip.key}.at`]: next.at },
          ...drag.mode !== "move" && { [`${clip.key}.duration`]: next.duration }
        }, { source: "user" });
      } else if (drag.mode === "move" && delayMode) {
        DialStore.updateValue(
          timelineId,
          `${clip.key}.delay`,
          clampTrackDelay(drag.at + dt - baseAt, baseAt, drag.duration, timelineDuration),
          { source: "user" }
        );
      } else if (drag.mode === "end") {
        DialStore.updateValue(
          timelineId,
          `${clip.key}.duration`,
          clampClipResizeEnd(drag.duration + dt, drag.at, timelineDuration),
          { source: "user" }
        );
      } else if (steps && drag.stepDurations) {
        const limit = Math.max(baseAt, 0);
        const next = clampClipResizeStart(Math.max(drag.at + dt, limit), drag.at, drag.stepDurations[0]);
        DialStore.updateValues(timelineId, {
          [delayMode ? `${clip.key}.delay` : `${clip.key}.at`]: delayMode ? Math.max(0, next.at - baseAt) : next.at,
          [`${clip.key}.${steps[0].key ?? ""}.duration`]: next.duration
        }, { source: "user" });
      } else {
        const limit = Math.max(baseAt, 0);
        const next = clampClipResizeStart(Math.max(drag.at + dt, limit), drag.at, drag.duration);
        DialStore.updateValues(timelineId, {
          [delayMode ? `${clip.key}.delay` : `${clip.key}.at`]: delayMode ? Math.max(0, next.at - baseAt) : next.at,
          [`${clip.key}.duration`]: next.duration
        }, { source: "user" });
      }
    },
    [baseAt, clip, delayMode, onBlockMove, onDrag, onLift, onReorderHover, pxPerSecond, steps, tail, timelineId, timelineDuration]
  );
  const handlePointerUp = (0, import_react43.useCallback)(
    (e) => {
      const drag = dragRef.current;
      dragRef.current = null;
      setDragging(false);
      if (drag?.lifted) {
        onReorderDrop?.();
        return;
      }
      if (drag && !drag.moved) {
        const stepKey = drag.clickEl?.dataset?.step;
        const anchorEl = drag.clickEl ?? e.currentTarget;
        onClick(clip, anchorEl.getBoundingClientRect(), stepKey);
      }
    },
    [clip, onClick, onReorderDrop]
  );
  const handlePointerCancel = (0, import_react43.useCallback)(() => {
    const drag = dragRef.current;
    dragRef.current = null;
    setDragging(false);
    if (drag?.lifted) onReorderDrop?.();
  }, [onReorderDrop]);
  const width = Math.max(duration * pxPerSecond, 14);
  const resizable = duration > 0 && !fixedDuration && !composite;
  const durationText = `${fixedDuration && !composite ? "~" : ""}${formatSeconds(duration)}`;
  const looping = loop === "repeat" && duration > 0;
  const ghostCycles = [];
  if (looping) {
    const maxGhostCycles = 256;
    const firstGhostIndex = Math.max(1, Math.floor((viewStart - at) / duration));
    for (let offset = 0; offset < maxGhostCycles; offset++) {
      const index = firstGhostIndex + offset;
      const start = at + duration * index;
      if (start >= timelineDuration - 1e-6) break;
      ghostCycles.push({
        start,
        duration: Math.min(duration, timelineDuration - start),
        index
      });
    }
  }
  const segmentParts = single && clip.segments ? segmentWidths(duration, clip.segments) : null;
  const boundaryOffsets = [];
  if (steps) {
    let cumulative = 0;
    for (const step of steps) {
      cumulative += step.duration;
      boundaryOffsets.push(cumulative);
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
    ghostCycles.map((cycle) => {
      const ghostWidth = Math.max(1, cycle.duration * pxPerSecond - 2);
      return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
        "div",
        {
          className: "dialkit-timeline-clip-ghost",
          "data-steps": isSteps || void 0,
          "aria-hidden": "true",
          style: {
            left: (cycle.start - viewStart) * pxPerSecond + 1,
            width: ghostWidth,
            background: clip.color
          },
          children: steps?.map((step, stepIndex) => /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
            "span",
            {
              className: "dialkit-timeline-clip-ghost-segment",
              style: { width: step.duration * pxPerSecond }
            },
            step.key ?? `step:${stepIndex}`
          ))
        },
        `ghost:${cycle.index}`
      );
    }),
    tail > 0 && pxPerSecond > 0 && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
      ClipTail,
      {
        id: timelineId,
        at,
        left: (at + duration - viewStart) * pxPerSecond - TAIL_TUCK_PX,
        width: tail * pxPerSecond + TAIL_TUCK_PX,
        lit: hovered || selected
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
      "div",
      {
        className: "dialkit-timeline-clip",
        "data-hint": clip.hint,
        "data-steps": isSteps || void 0,
        "data-composite": composite || void 0,
        "data-selected": selected || void 0,
        "data-dragging": dragging || void 0,
        "data-segmented": segmentParts ? "" : void 0,
        "data-pinned": pinned || void 0,
        "data-lifted": lifted || void 0,
        "data-highlighted": highlighted || void 0,
        style: {
          // A single-track bar draws 1px short of its span on each side, so butted bars keep a hairline of lane between them.
          left: (at - viewStart) * pxPerSecond + (single ? 1 : 0),
          width: single ? Math.max(width - 2, 12) : width,
          background: single ? void 0 : composite ? `${clip.color}80` : clip.color
        },
        onPointerDown: handlePointerDown,
        onPointerMove: handlePointerMove,
        onPointerUp: handlePointerUp,
        onPointerCancel: handlePointerCancel,
        onLostPointerCapture: handlePointerCancel,
        onPointerEnter: tail > 0 ? () => setHovered(true) : void 0,
        onPointerLeave: tail > 0 ? () => setHovered(false) : void 0,
        children: composite ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_jsx_runtime32.Fragment, { children: width > 56 && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "dialkit-timeline-clip-duration", children: durationText }) }) : isSteps ? /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
          steps.map((step) => {
            const segmentWidth = step.duration * pxPerSecond;
            return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
              "div",
              {
                className: "dialkit-timeline-clip-segment",
                "data-step": step.key ?? void 0,
                "data-selected": selectedStepKey === step.key || void 0,
                style: { width: segmentWidth },
                children: segmentWidth > 52 && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "dialkit-timeline-clip-duration", children: formatSeconds(step.duration) })
              },
              step.key ?? "step"
            );
          }),
          steps.map(
            (step, index) => step.isPhysics ? null : /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
              "div",
              {
                className: "dialkit-timeline-clip-handle",
                "data-boundary": index,
                style: { left: boundaryOffsets[index] * pxPerSecond - 4 }
              },
              `boundary:${step.key}`
            )
          ),
          !steps[0].isPhysics && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "dialkit-timeline-clip-handle", "data-edge": "start" })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
          single && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(ClipFill, { id: timelineId, at, duration }),
          segmentParts && /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "dialkit-timeline-clip-seg", "data-seg": "in", style: { width: segmentParts.in * pxPerSecond }, "aria-hidden": "true" }),
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "dialkit-timeline-clip-seg", "data-seg": "out", style: { width: segmentParts.out * pxPerSecond }, "aria-hidden": "true" })
          ] }),
          resizable && !pinned && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "dialkit-timeline-clip-handle", "data-edge": "start" }),
          single && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "dialkit-timeline-clip-name", children: clip.label }),
          width > 56 && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "dialkit-timeline-clip-duration", children: durationText }),
          resizable && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: "dialkit-timeline-clip-handle", "data-edge": "end" }),
          highlighted && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("svg", { className: "dialkit-timeline-clip-ants", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("rect", { rx: "4.5", ry: "4.5" }) })
        ] })
      }
    ),
    looping && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("span", { className: "dialkit-timeline-loop-infinity", "aria-hidden": "true", children: "\u221E" })
  ] });
}

// src/components/ButtonGroup.tsx
var import_jsx_runtime33 = require("react/jsx-runtime");
function ButtonGroup({ buttons }) {
  return /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { className: "dialkit-button-group", children: buttons.map((button2, index) => /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(
    "button",
    {
      className: "dialkit-button",
      onClick: button2.onClick,
      children: button2.label
    },
    index
  )) });
}

// src/components/Section.tsx
var import_jsx_runtime34 = require("react/jsx-runtime");
function Section({
  rows: rows2,
  title,
  hint: hint2,
  defaultOpen = true,
  open,
  onOpenChange,
  onReset,
  changed,
  dice = false,
  locks = false,
  actions,
  animateControls = false,
  openFolder,
  onOpenFolderChange,
  children
}) {
  const only = loneTransition(rows2.map((row) => row.control));
  const lone = only ? rows2[0] : void 0;
  const loneValue = useControlValue(lone?.panelId, lone?.control.path);
  const lockRow = lone ?? (rows2.length === 1 && LOCK_IN_HEADER.includes(rows2[0].control.type) ? rows2[0] : void 0);
  const loneChanged = useFolderChanged(lone?.panelId, onReset ? void 0 : lone?.control.path);
  const runs = [];
  if (!lone) {
    for (const row of rows2) {
      const last = runs[runs.length - 1];
      if (last?.panelId === row.panelId) {
        last.controls.push(row.control);
      } else {
        const count = runs.filter((run) => run.panelId === row.panelId).length;
        runs.push({ key: `${row.panelId}:${count}`, panelId: row.panelId, controls: [row.control] });
      }
    }
  }
  const reset = onReset ? { onReset, changed } : lone ? {
    onReset: () => DialStore.resetFolder(lone.panelId, lone.control.path, { source: "user" }),
    changed: loneChanged
  } : {};
  const copyMenu = lone && loneValue ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(TransitionCopyMenu, { panelId: lone.panelId, path: lone.control.path, value: loneValue }) : null;
  const loneControl = lone && loneValue ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
    TransitionControl,
    {
      panelId: lone.panelId,
      path: lone.control.path,
      label: lone.control.label,
      hint: lone.control.hint,
      value: loneValue,
      onChange: (value) => DialStore.updateValue(lone.panelId, lone.control.path, value, { source: "user" }),
      bare: true
    },
    lone.control.path
  ) : null;
  return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(
    Folder,
    {
      title,
      defaultOpen,
      hint: hint2 ?? lone?.control.hint,
      open,
      onOpenChange,
      ...reset,
      onRandomize: rollOf(dice, title, rows2),
      lock: locks && lockRow ? { ...lockTarget(lockRow.panelId, lockRow.control), label: title } : void 0,
      actions: actions || copyMenu ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(import_jsx_runtime34.Fragment, { children: [
        actions,
        copyMenu
      ] }) : void 0,
      children: [
        loneControl && (animateControls ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("div", { className: "dialkit-control-wrapper", children: loneControl }) : loneControl),
        runs.map((run) => /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(ControlRenderer, { panelId: run.panelId, controls: run.controls, dice, locks, animateControls, openFolder, onOpenFolderChange }, run.key)),
        children
      ]
    }
  );
}

// src/background-paint.ts
function paintBackgroundPreview(canvas, value) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const { width, height } = canvas;
  context.clearRect(0, 0, width, height);
  if (value.mode === "gradient") {
    paintGradient(canvas, value.gradient);
    return;
  }
  if (value.mode !== "solid") return;
  const color = parseColor(value.color) ?? { l: 0, c: 0, h: 0, a: 1 };
  const [r, g, b] = colorToRgb(fitGamut(color)).map((n) => Math.round(clamp(n) * 255));
  context.fillStyle = `rgb(${r} ${g} ${b} / ${color.a})`;
  context.fillRect(0, 0, width, height);
}

// src/components/VersionPictures.tsx
var import_react45 = require("react");

// src/versions/reorder.ts
var ITEM = '.dialkit-version-thumb[data-draggable="true"]';
var DRAG_THRESHOLD_PX3 = 3;
var GLIDE_MS2 = 200;
var LONG_PRESS_MS2 = 400;
var EDGE_PX = 28;
var SCROLL_STEP_PX = 6;
function observeVersionReorder(list, reorder) {
  const items = () => Array.from(list.querySelectorAll(ITEM));
  const keyOf = (node) => node.dataset.version;
  let drag;
  let frame = 0;
  const scale = () => list.offsetWidth ? list.getBoundingClientRect().width / list.offsetWidth || 1 : 1;
  const toList = (clientX, clientY) => {
    const rect = list.getBoundingClientRect();
    const zoom = scale();
    return { x: (clientX - rect.left) / zoom + list.scrollLeft, y: (clientY - rect.top) / zoom + list.scrollTop };
  };
  const reset = () => {
    delete list.dataset.dragging;
    for (const node of items()) {
      node.style.transform = "";
      delete node.dataset.dragging;
    }
  };
  const layout = ({ from, to, offset, slots }) => items().forEach((node, index) => {
    if (index === from) {
      node.style.transform = `translate(${offset.x}px, ${offset.y}px)`;
      return;
    }
    const target = from < to && index > from && index <= to ? index - 1 : to < from && index >= to && index < from ? index + 1 : index;
    const shift = { x: slots[target].x - slots[index].x, y: slots[target].y - slots[index].y };
    node.style.transform = target === index ? "" : `translate(${shift.x}px, ${shift.y}px)`;
  });
  const follow = (current2) => {
    const at = toList(current2.clientX, current2.clientY);
    current2.offset = { x: at.x - current2.start.x, y: at.y - current2.start.y };
    const center = { x: current2.slots[current2.from].x + current2.offset.x, y: current2.slots[current2.from].y + current2.offset.y };
    let nearest2 = Infinity;
    current2.slots.forEach((slot, index) => {
      const distance = Math.hypot(slot.x - center.x, slot.y - center.y);
      if (distance < nearest2) {
        nearest2 = distance;
        current2.to = index;
      }
    });
    layout(current2);
  };
  const autoScroll = () => {
    frame = 0;
    if (!drag?.lifted) return;
    const rect = list.getBoundingClientRect();
    const step = drag.clientY < rect.top + EDGE_PX ? -SCROLL_STEP_PX : drag.clientY > rect.bottom - EDGE_PX ? SCROLL_STEP_PX : 0;
    const before = list.scrollTop;
    if (step) list.scrollTop += step;
    if (list.scrollTop !== before) follow(drag);
    frame = requestAnimationFrame(autoScroll);
  };
  const stopDrag = () => {
    if (drag) clearTimeout(drag.hold);
    drag = void 0;
    cancelAnimationFrame(frame);
    frame = 0;
    document.removeEventListener("pointermove", pointermove);
    document.removeEventListener("pointerup", pointerup);
    document.removeEventListener("pointercancel", pointercancel);
    document.removeEventListener("keydown", escape, true);
  };
  const swallow = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };
  const lift = (current2) => {
    const nodes = items();
    if (nodes.length < 2) {
      stopDrag();
      return;
    }
    current2.lifted = true;
    current2.slots = nodes.map((node) => ({ x: node.offsetLeft, y: node.offsetTop }));
    list.dataset.dragging = "true";
    current2.node.dataset.dragging = "true";
    frame = requestAnimationFrame(autoScroll);
  };
  const pointermove = (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    drag.clientX = event.clientX;
    drag.clientY = event.clientY;
    if (!drag.lifted) {
      const at = toList(event.clientX, event.clientY);
      const moved = Math.hypot(at.x - drag.start.x, at.y - drag.start.y);
      if (moved <= DRAG_THRESHOLD_PX3) return;
      if (event.pointerType === "touch") {
        stopDrag();
        return;
      }
      lift(drag);
      if (!drag?.lifted) return;
    }
    follow(drag);
  };
  const commit = (node, to) => {
    const others = items().filter((other) => other !== node).map(keyOf);
    others.splice(to, 0, keyOf(node));
    reorder(others);
  };
  const pointerup = (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const done = drag;
    stopDrag();
    if (!done.lifted) return;
    window.addEventListener("click", swallow, { capture: true, once: true });
    setTimeout(() => window.removeEventListener("click", swallow, true));
    const end = { x: done.slots[done.to].x - done.slots[done.from].x, y: done.slots[done.to].y - done.slots[done.from].y };
    const glide = done.node.animate(
      [{ transform: `translate(${done.offset.x}px, ${done.offset.y}px)` }, { transform: `translate(${end.x}px, ${end.y}px)` }],
      { duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : GLIDE_MS2, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "forwards" }
    );
    glide.onfinish = () => {
      glide.cancel();
      reset();
      if (done.to !== done.from) commit(done.node, done.to);
    };
  };
  const cancel = () => {
    const done = drag;
    stopDrag();
    if (done?.lifted) reset();
  };
  const pointercancel = (event) => {
    if (event.pointerId === drag?.pointerId) cancel();
  };
  const escape = (event) => {
    if (event.key !== "Escape" || !drag?.lifted) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    cancel();
  };
  const touchmove = (event) => {
    if (drag?.lifted) event.preventDefault();
  };
  const contextmenu = (event) => {
    if (drag) event.preventDefault();
  };
  const pointerdown = (event) => {
    const target = event.target;
    const node = target.closest(ITEM);
    if (drag || list.dataset.dragging || event.button !== 0 || !node || target.closest("input, .dialkit-version-thumb-delete")) return;
    const current2 = {
      node,
      pointerId: event.pointerId,
      clientX: event.clientX,
      clientY: event.clientY,
      start: toList(event.clientX, event.clientY),
      offset: { x: 0, y: 0 },
      from: items().indexOf(node),
      to: items().indexOf(node),
      slots: [],
      lifted: false
    };
    if (event.pointerType === "touch") current2.hold = window.setTimeout(() => {
      if (drag === current2) lift(current2);
    }, LONG_PRESS_MS2);
    drag = current2;
    document.addEventListener("pointermove", pointermove);
    document.addEventListener("pointerup", pointerup);
    document.addEventListener("pointercancel", pointercancel);
    document.addEventListener("keydown", escape, true);
  };
  const keydown = (event) => {
    const target = event.target;
    const node = target.closest(ITEM);
    const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[event.key];
    if (!event.altKey || event.metaKey || event.ctrlKey || !step || !node || target.closest("input")) return;
    event.preventDefault();
    event.stopPropagation();
    const nodes = items();
    const to = Math.min(Math.max(nodes.indexOf(node) + step, 0), nodes.length - 1);
    if (nodes[to] === node) return;
    commit(node, to);
    node.querySelector("button")?.focus({ preventScroll: true });
  };
  list.addEventListener("pointerdown", pointerdown);
  list.addEventListener("touchmove", touchmove, { passive: false });
  list.addEventListener("contextmenu", contextmenu);
  list.addEventListener("keydown", keydown);
  return () => {
    if (drag?.lifted) reset();
    stopDrag();
    list.removeEventListener("pointerdown", pointerdown);
    list.removeEventListener("touchmove", touchmove);
    list.removeEventListener("contextmenu", contextmenu);
    list.removeEventListener("keydown", keydown);
  };
}

// src/versions/pictures.ts
var PICTURE_PREFIX = "version:";
var lockIcons = /* @__PURE__ */ new WeakMap();
function versionPictureId(key) {
  return `${PICTURE_PREFIX}${key}`;
}
function versionOfPicture(itemId) {
  return itemId.startsWith(PICTURE_PREFIX) ? itemId.slice(PICTURE_PREFIX.length) : null;
}
function holdPicture(itemId, parts) {
  let cleanup;
  const attach = () => {
    cleanup?.();
    cleanup = getPictureHost().attach?.(itemId, parts);
  };
  attach();
  const stop2 = subscribePictureHost(attach);
  return () => {
    stop2();
    cleanup?.();
  };
}
function subscribeVersions(panelId, listener) {
  const stopPanel = DialStore.subscribe(panelId, listener);
  const stopGlobal = DialStore.subscribeGlobal(listener);
  return () => {
    stopPanel();
    stopGlobal();
  };
}
function mountVersionActions(host, initial) {
  let props = initial;
  const actions = element9("div", "dialkit-versions-actions");
  const save = element9("button", "dialkit-versions-button");
  save.dataset.primary = "true";
  const saveText = document.createTextNode("Save version");
  save.append(icon2(ICON_PLUS, "", "0 0 24 24"), saveText);
  save.addEventListener("click", () => DialStore.saveNewPreset(props.panelId));
  const toggle = element9("button", "dialkit-versions-button");
  toggle.dataset.icon = "true";
  const grid = svg("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true" });
  for (const d of ICON_GRID) grid.append(svg("path", { d }));
  toggle.append(grid);
  toggle.addEventListener("click", () => props.onToggleGrid?.());
  actions.append(save, toggle);
  host.append(actions);
  function render() {
    const { panelId, gridOpen = false, onToggleGrid } = props;
    const versions = listVersions(panelId);
    const word = DialStore.getPresetWord(panelId);
    const hints = presetHints(word);
    const text = DialStore.getSaveLabel(panelId) ?? `Save ${word.singular.toLowerCase()}`;
    if (saveText.data !== text) saveText.data = text;
    setHint(save, hints.saveVersion);
    setHint(toggle, hints.allVersions);
    save.hidden = !DialStore.isPresetsEditable(panelId);
    save.disabled = gridOpen;
    toggle.hidden = !(versions.length > 1 && onToggleGrid);
    setAttr(toggle, "aria-pressed", String(gridOpen));
    setAttr(toggle, "aria-label", `All ${word.plural.toLowerCase()} (${versions.length})`);
    actions.hidden = save.hidden && toggle.hidden;
  }
  let stopStore = subscribeVersions(props.panelId, render);
  render();
  return {
    update(next) {
      if (next.panelId !== props.panelId) {
        stopStore();
        stopStore = subscribeVersions(next.panelId, render);
      }
      props = next;
      render();
    },
    destroy() {
      stopStore();
      setHint(save, void 0);
      setHint(toggle, void 0);
      actions.remove();
    }
  };
}
function mountVersionPictures(host, initial) {
  let props = initial;
  let editing = null;
  let shownActive = null;
  const root = element9("div", "dialkit-versions");
  root.dataset.list = "true";
  const strip = element9("div", "dialkit-versions-strip dialkit-edge-fade");
  strip.setAttribute("role", "listbox");
  strip.setAttribute("aria-label", "Versions");
  root.append(strip);
  host.append(root);
  const thumbs = /* @__PURE__ */ new Map();
  const createThumb = (key) => {
    const node = element9("div", "dialkit-version-thumb");
    node.dataset.version = key;
    const frame = element9("button", "dialkit-version-thumb-frame");
    frame.setAttribute("role", "option");
    frame.addEventListener("click", () => {
      void pickVersion(props.panelId, key);
    });
    const picture = element9("div", "dialkit-version-thumb-picture");
    frame.append(picture);
    const label = element9("span", "dialkit-version-thumb-label");
    node.append(frame, label);
    const thumb = { node, frame, label, release: holdPicture(versionPictureId(key), { picture, tile: frame }) };
    if (key !== BASE_VERSION) {
      const startRename = () => {
        if (DialStore.isPresetsEditable(props.panelId)) rename(key, label);
      };
      label.addEventListener("dblclick", startRename);
      frame.addEventListener("keydown", (event) => {
        if (event.key === "F2") startRename();
      });
      thumb.lock = element9("button", "dialkit-version-thumb-delete dialkit-version-thumb-lock");
      thumb.lock.addEventListener("click", () => {
        const locked = !!DialStore.getPresets(props.panelId).find((preset) => preset.id === key)?.locked;
        DialStore.setPresetLocked(props.panelId, key, !locked);
      });
      thumb.remove = element9("button", "dialkit-version-thumb-delete");
      thumb.remove.append(icon2(ICON_CLOSE));
      thumb.remove.addEventListener("click", () => deleteVersion(props.panelId, key));
      node.append(thumb.lock, thumb.remove);
    }
    thumbs.set(key, thumb);
    return thumb;
  };
  const removeThumb = (thumb) => {
    thumb.release();
    setHint(thumb.node, void 0);
    if (thumb.remove) setHint(thumb.remove, void 0);
    thumb.node.remove();
  };
  const rename = (key, label) => {
    if (editing) return;
    const current2 = listVersions(props.panelId).find((version) => version.key === key)?.name ?? "";
    const input = element9("input", "dialkit-version-thumb-label dialkit-version-thumb-input");
    input.value = current2;
    input.setAttribute("aria-label", `${DialStore.getPresetWord(props.panelId).singular} name`);
    editing = key;
    let done = false;
    const end = (commit) => {
      if (done) return;
      done = true;
      editing = null;
      input.replaceWith(label);
      if (commit) renameVersion(props.panelId, key, input.value);
      render();
    };
    input.addEventListener("keydown", (event) => {
      event.stopPropagation();
      if (event.key === "Enter") end(true);
      else if (event.key === "Escape") end(false);
    });
    input.addEventListener("blur", () => end(true));
    label.replaceWith(input);
    input.focus();
    input.select();
  };
  let geometry = null;
  let scrollTop = 0;
  const measure = () => {
    const boxes = /* @__PURE__ */ new Map();
    for (const thumb of thumbs.values()) boxes.set(thumb.node, { top: thumb.node.offsetTop, bottom: thumb.node.offsetTop + thumb.node.offsetHeight });
    scrollTop = strip.scrollTop;
    return { room: parseFloat(getComputedStyle(strip).paddingTop), height: strip.clientHeight, boxes };
  };
  const sizes = typeof ResizeObserver === "function" ? new ResizeObserver(() => {
    geometry = measure();
  }) : null;
  sizes?.observe(strip);
  strip.addEventListener("scroll", () => {
    scrollTop = strip.scrollTop;
  }, { passive: true });
  const showActive = (node) => {
    const known = geometry?.boxes.get(node) ? geometry : geometry = measure();
    const box = known.boxes.get(node);
    if (!box) return;
    const top = box.top - known.room;
    const bottom = box.bottom + known.room;
    if (top < scrollTop) strip.scrollTop = scrollTop = top;
    else if (bottom > scrollTop + known.height) strip.scrollTop = scrollTop = bottom - known.height;
  };
  function render() {
    const { panelId, gridOpen = false } = props;
    const versions = listVersions(panelId);
    const activeKey = versionKey(DialStore.getActivePresetId(panelId));
    const editable = DialStore.isPresetsEditable(panelId);
    const lockable = DialStore.isPresetsLockable(panelId);
    const word = DialStore.getPresetWord(panelId);
    const hints = presetHints(word);
    root.toggleAttribute("data-overview", gridOpen);
    setAttr(strip, "aria-label", word.plural);
    strip.hidden = !showsVersionStrip(panelId, versions.length);
    const keys = new Set(versions.map((version) => version.key));
    for (const [key, thumb] of thumbs) {
      if (!keys.has(key)) {
        removeThumb(thumb);
        thumbs.delete(key);
        geometry = null;
      }
    }
    versions.forEach((version, index) => {
      if (!thumbs.has(version.key)) geometry = null;
      const thumb = thumbs.get(version.key) ?? createThumb(version.key);
      const active = version.key === activeKey;
      const locked = !!version.locked;
      setAttr(thumb.node, "data-active", String(active));
      setAttr(thumb.node, "data-locked", String(locked));
      setAttr(thumb.node, "data-draggable", String(editable && version.key !== BASE_VERSION));
      setAttr(thumb.frame, "aria-selected", String(active));
      syncVersionBadge(thumb.frame, version.name, version.badge);
      setHint(thumb.node, hints.version);
      if (thumb.remove) setHint(thumb.remove, hints.deleteVersion);
      if (editing !== version.key) setText(thumb.label, version.name);
      if (thumb.lock) {
        thumb.lock.hidden = !lockable;
        setAttr(thumb.lock, "aria-label", `${locked ? "Unlock" : "Lock"} ${version.name}`);
        if (lockIcons.get(thumb.lock) !== locked) {
          lockIcons.set(thumb.lock, locked);
          thumb.lock.replaceChildren(icon2(locked ? ICON_LOCK : ICON_LOCK_OPEN));
        }
      }
      if (thumb.remove) {
        thumb.remove.hidden = !editable;
        setAttr(thumb.remove, "aria-label", `Delete ${version.name}`);
      }
      if (strip.children[index] !== thumb.node) {
        strip.insertBefore(thumb.node, strip.children[index] ?? null);
        geometry = null;
      }
    });
    if (activeKey !== shownActive) {
      shownActive = activeKey;
      const thumb = thumbs.get(activeKey);
      if (thumb) showActive(thumb.node);
    }
  }
  const stopReorder = observeVersionReorder(strip, (keys) => DialStore.reorderPresets(props.panelId, keys));
  const stopEdges = observeScrollEdges(strip);
  let stopStore = subscribeVersions(props.panelId, render);
  render();
  return {
    update(next) {
      if (next.panelId !== props.panelId) {
        stopStore();
        thumbs.forEach(removeThumb);
        thumbs.clear();
        stopStore = subscribeVersions(next.panelId, render);
      }
      props = next;
      render();
    },
    destroy() {
      stopStore();
      sizes?.disconnect();
      stopReorder();
      stopEdges();
      thumbs.forEach(removeThumb);
      thumbs.clear();
      root.remove();
    }
  };
}
function openVersionPicturesGrid(panelId, options) {
  const activeKey = () => versionKey(DialStore.getActivePresetId(panelId));
  const handle = openVersionGrid({
    versions: listVersions(panelId),
    activeKey: activeKey(),
    theme: options.theme,
    host: options.host,
    word: DialStore.getPresetWord(panelId),
    beforeSelect: (key) => confirmVersion(panelId, key),
    picture: (key, picture, tile) => holdPicture(versionPictureId(key), { picture, tile, live: () => activeKey() === key }),
    onSelect: (key) => {
      const select = () => selectVersion(panelId, key);
      if (options.selectWith) options.selectWith(select);
      else select();
    },
    scroll: options.scroll,
    onRename: (key, name) => renameVersion(panelId, key, name),
    canRename: (key) => key !== BASE_VERSION && DialStore.isPresetsEditable(panelId),
    onClose: () => {
      stop2();
      options.onClose?.();
    }
  });
  const stop2 = subscribeVersions(panelId, () => handle.update(listVersions(panelId), activeKey()));
  return handle;
}

// src/components/VersionPictures.tsx
var import_jsx_runtime35 = require("react/jsx-runtime");
function VersionPictures(props) {
  const hostRef = (0, import_react45.useRef)(null);
  const listRef = (0, import_react45.useRef)(null);
  (0, import_react45.useLayoutEffect)(() => {
    const list = mountVersionPictures(hostRef.current, props);
    listRef.current = list;
    return () => {
      list.destroy();
      listRef.current = null;
    };
  }, []);
  (0, import_react45.useLayoutEffect)(() => {
    listRef.current?.update(props);
  }, [props.panelId, props.gridOpen]);
  return /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("div", { ref: hostRef, className: "dialkit-versions-host" });
}
function VersionActions(props) {
  const hostRef = (0, import_react45.useRef)(null);
  const rowRef = (0, import_react45.useRef)(null);
  (0, import_react45.useLayoutEffect)(() => {
    const row = mountVersionActions(hostRef.current, props);
    rowRef.current = row;
    return () => {
      row.destroy();
      rowRef.current = null;
    };
  }, []);
  (0, import_react45.useLayoutEffect)(() => {
    rowRef.current?.update(props);
  }, [props.panelId, props.gridOpen, props.onToggleGrid]);
  return /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("div", { ref: hostRef, className: "dialkit-versions-host" });
}

// src/components/ShortcutsMenu.tsx
var import_react46 = require("react");
var import_react_dom5 = require("react-dom");
var import_react47 = require("motion/react");
var import_jsx_runtime36 = require("react/jsx-runtime");
function formatShortcutKey(sc) {
  if (!sc.key) return "\u2014";
  const mod = sc.modifier === "alt" ? "\u2325" : sc.modifier === "shift" ? "\u21E7" : sc.modifier === "meta" ? "\u2318" : "";
  return `${mod}${sc.key.toUpperCase()}`;
}
function formatInteraction(sc) {
  const interaction = sc.interaction ?? "scroll";
  switch (interaction) {
    case "scroll":
      return sc.key ? "key+scroll" : "scroll";
    case "drag":
      return "key+drag";
    case "move":
      return "key+move";
    case "scroll-only":
      return "scroll";
  }
}
function ShortcutsMenu({ panelId }) {
  const [isOpen, setIsOpen] = (0, import_react46.useState)(false);
  const resyncPresence = usePresenceResync();
  const [panel, setPanel] = (0, import_react46.useState)(() => DialStore.getPanel(panelId));
  (0, import_react46.useEffect)(() => {
    const update = () => setPanel(DialStore.getPanel(panelId));
    const stop2 = DialStore.subscribeGlobal(update);
    update();
    return stop2;
  }, [panelId]);
  const triggerRef = (0, import_react46.useRef)(null);
  const dropdownRef = (0, import_react46.useRef)(null);
  const [pos, setPos] = (0, import_react46.useState)({ top: 0, right: 0 });
  const open = (0, import_react46.useCallback)(() => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) {
      setPos({ top: rect.bottom + 4, right: window.innerWidth - rect.right });
    }
    setIsOpen(true);
  }, []);
  const close2 = (0, import_react46.useCallback)(() => setIsOpen(false), []);
  const toggle = (0, import_react46.useCallback)(() => {
    if (isOpen) close2();
    else open();
  }, [isOpen, open, close2]);
  (0, import_react46.useEffect)(() => {
    if (!isOpen) return;
    const handler = (e) => {
      const target = e.target;
      if (triggerRef.current?.contains(target) || dropdownRef.current?.contains(target)) return;
      close2();
    };
    const stopKeyboard = observeDropdownKeyboard(triggerRef.current, () => dropdownRef.current, close2, "help");
    document.addEventListener("mousedown", handler);
    return () => {
      stopKeyboard();
      document.removeEventListener("mousedown", handler);
    };
  }, [isOpen, close2]);
  if (!panel) return null;
  const shortcuts = Object.entries(panel.shortcuts);
  if (shortcuts.length === 0) return null;
  const rows2 = shortcuts.map(([path, shortcut]) => ({
    path,
    shortcut,
    label: DialStore.getControl(panel.id, path)?.label ?? path
  }));
  return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
      import_react47.motion.button,
      {
        ref: triggerRef,
        className: "dialkit-shortcuts-trigger",
        onClick: toggle,
        "aria-label": "Keyboard shortcuts",
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": isOpen,
        whileTap: { scale: 0.9 },
        transition: { type: "spring", visualDuration: 0.15, bounce: 0.3 },
        children: /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("rect", { x: "2", y: "6", width: "20", height: "12", rx: "2" }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("path", { d: "M6 10H6.01" }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("path", { d: "M10 10H10.01" }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("path", { d: "M14 10H14.01" }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("path", { d: "M18 10H18.01" }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("path", { d: "M8 14H16" })
        ] })
      }
    ),
    (0, import_react_dom5.createPortal)(
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_react47.AnimatePresence, { onExitComplete: resyncPresence, children: isOpen && /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(
        import_react47.motion.div,
        {
          ref: dropdownRef,
          className: "dialkit-root dialkit-shortcuts-dropdown",
          style: { position: "fixed", top: pos.top, right: pos.right },
          initial: { opacity: 0, y: 4, scale: 0.97 },
          animate: { opacity: 1, y: 0, scale: 1 },
          exit: { opacity: 0, y: 4, scale: 0.97, pointerEvents: "none" },
          transition: { type: "spring", visualDuration: 0.15, bounce: 0 },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "dialkit-shortcuts-title", children: "Keyboard Shortcuts" }),
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "dialkit-shortcuts-list", children: rows2.map((row) => /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "dialkit-shortcuts-row", children: [
              /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { className: "dialkit-shortcuts-row-key", children: formatShortcutKey(row.shortcut) }),
              /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { className: "dialkit-shortcuts-row-label", children: row.label }),
              /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("span", { className: "dialkit-shortcuts-row-mode", children: formatInteraction(row.shortcut) })
            ] }, row.path)) }),
            /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "dialkit-shortcuts-hint", children: "See pill badges on controls for keys" })
          ]
        }
      ) }),
      document.body
    )
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AnchorControl,
  BASE_VERSION,
  BackgroundControl,
  ButtonGroup,
  ColorControl,
  ControlRenderer,
  DialPad,
  DialRoot,
  DialStore,
  DialTimeline,
  EasingVisualization,
  Folder,
  GRADIENT_SHAPES,
  HintStore,
  HintTip,
  HintTooltip,
  ImageControl,
  LayerListControl,
  PictureListControl,
  PresetManager,
  Section,
  SelectControl,
  ShortcutsMenu,
  Slider,
  SpringControl,
  SpringVisualization,
  TextControl,
  TimelineStore,
  Toggle,
  Trackball,
  TransitionControl,
  TransitionCopyMenu,
  VersionActions,
  VersionGallery,
  VersionPictures,
  backgroundGradientCss,
  backgroundMediaCss,
  defaultBackgroundValue,
  defaultGradientHandles,
  dragGradientCentre,
  dragGradientEnd,
  dragGradientWidth,
  findPictureFamily,
  forgetPictureFamily,
  formatClock,
  formatGizmoAngle,
  formatLabel,
  getActivePictureFamily,
  getBackgroundHost,
  getColorHost,
  getPictureHost,
  getSavedColors,
  getSavedGradients,
  getShownPictureFamily,
  gizmoAngle,
  gizmoPoints,
  gradientFrame,
  gradientParamAt,
  hasBackgroundHost,
  layerAction,
  legacyGradientHandles,
  mountGradientGizmo,
  normalizeBackgroundValue,
  normalizeLayersValue,
  normalizePictureFamilies,
  normalizePicturesValue,
  observeScrollEdges,
  openVersionPicturesGrid,
  paintBackgroundPreview,
  paintGradient,
  parseLayerAction,
  parsePictureAction,
  pictureAction,
  rotateGradientHandles,
  setActivePictureFamily,
  setBackgroundHost,
  setColorHost,
  setPictureHost,
  setSavedColors,
  setSavedGradients,
  showPictureFamily,
  stopPlacement,
  stopPositionAt,
  subscribeActivePictureFamily,
  subscribeBackgroundHost,
  subscribeColorHost,
  subscribePictureFamily,
  subscribePictureHost,
  switchGradientShape,
  useDialKit,
  useDialKitController,
  useDialTimeline,
  versionOfPicture,
  versionPictureId,
  wheelZoomFactor,
  withVisibility
});
//# sourceMappingURL=index.cjs.map
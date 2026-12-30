// src/slider-start.ts
import { DialStore } from "dialkit/store";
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
export {
  createSliderStart,
  startNumber
};
//# sourceMappingURL=slider-start.js.map
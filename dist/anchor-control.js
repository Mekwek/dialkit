// src/control-keyboard.ts
function optionKeyIndex(key, index, count, wrap = false) {
  if (!count) return void 0;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  const delta = ["ArrowRight", "ArrowDown"].includes(key) ? 1 : ["ArrowLeft", "ArrowUp"].includes(key) ? -1 : 0;
  if (!delta) return void 0;
  return wrap ? (index + delta + count) % count : Math.max(0, Math.min(count - 1, index + delta));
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

// src/anchor-control.ts
import { setHint } from "./hints.js";
function element(tag, className, text) {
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
  const row = element("div", "dialkit-anchor");
  const name = element("span", "dialkit-anchor-label");
  const grid = element("div", "dialkit-anchor-grid");
  grid.setAttribute("role", "radiogroup");
  row.append(name, grid);
  const cells = ANCHOR_ROWS.flatMap((y) => ANCHOR_COLUMNS.map((x) => {
    const cell = element("button", "dialkit-anchor-cell");
    const option = { x, y };
    cell.type = "button";
    cell.setAttribute("role", "radio");
    cell.setAttribute("aria-label", anchorLabel(option));
    cell.append(element("span", "dialkit-anchor-dot"));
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
    const stop = value ?? MIDDLE;
    for (const { cell, option } of cells) {
      cell.setAttribute("aria-checked", String(sameCell(option, value)));
      cell.tabIndex = sameCell(option, stop) ? 0 : -1;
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
export {
  anchorKeyPick,
  mountAnchorControl
};
//# sourceMappingURL=anchor-control.js.map
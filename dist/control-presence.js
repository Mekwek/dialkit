// src/control-presence.ts
function mergeControls(rendered, controls) {
  const present = new Set(controls.map((control) => control.path));
  const rows = [...controls];
  let previous;
  for (const row of rendered) {
    if (!present.has(row.path)) {
      rows.splice(previous === void 0 ? 0 : rows.findIndex((control) => control.path === previous) + 1, 0, row);
    }
    previous = row.path;
  }
  return rows;
}
var OWN_FOLDER = ["spring", "transition", "background"];
function heldBy(control) {
  if (OWN_FOLDER.includes(control.type)) return "folder";
  if (control.type !== "folder") return void 0;
  return control.fields ? "fields" : "folder";
}
export {
  heldBy,
  mergeControls
};
//# sourceMappingURL=control-presence.js.map
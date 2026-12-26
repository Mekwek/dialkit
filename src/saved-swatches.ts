import { ICON_CLOSE } from './icons';

/** One swatch of the row. A saved one has an id, and can be deleted. */
export type Swatch<T> = { id?: string; value: T };

export type SavedSwatchesOptions<T> = {
  /** What a swatch holds, as the button and the labels name it: "gradient" or "color". */
  noun: string;
  /** The row's name for a screen reader. */
  label: string;
  hints: { save: string; use: string; remove: string };
  /** Gives a part its hint, or takes it away. */
  hint: (part: HTMLElement, text: string | undefined) => void;
  list: () => readonly Swatch<T>[];
  /** What sets a swatch apart in its label. Without it, its number. */
  name?: (value: T) => string;
  /** The swatch's fill, as a CSS image. */
  fill: (value: T) => string;
  /** Whether the control holds this value now. */
  isCurrent: (value: T) => boolean;
  use: (value: T) => void;
  /** Saves the control's value. Undefined hides the button. */
  save: () => (() => Promise<void> | void) | undefined;
  /** Deletes a saved swatch. Undefined hides the delete buttons. */
  remove: () => ((id: string) => Promise<void> | void) | undefined;
  /** Draws the control again; it calls `sync`. */
  render: () => void;
};

function button(className: string, text = '') {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = className;
  el.textContent = text;
  return el;
}

function closeIcon() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(svg.namespaceURI, 'path');
  path.setAttribute('d', ICON_CLOSE);
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '2');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.append(path);
  return svg;
}

/**
 * The save button, its status line and the row of swatches under it, shared
 * by the gradient and the color controls. The row keeps no list of its own:
 * `list` is read on every `sync`.
 */
export function savedSwatches<T>(options: SavedSwatchesOptions<T>) {
  const { noun, hints, hint } = options;
  const saveButton = button('dialkit-saved-save');
  hint(saveButton, hints.save);
  const statusLine = document.createElement('div');
  statusLine.className = 'dialkit-background-status';
  statusLine.setAttribute('role', 'status');
  const row = document.createElement('div');
  row.className = 'dialkit-saved';
  row.setAttribute('role', 'group');
  row.setAttribute('aria-label', options.label);

  let saving = false;
  let status = '';
  let signature = '';
  const currentSignature = () => JSON.stringify([options.list(), !!options.remove()]);

  /** Runs a save or a delete; a refusal shows under the button. */
  const attempt = async (run: () => Promise<void> | void, verb: string) => {
    status = '';
    try {
      await run();
    } catch (error) {
      status = error instanceof Error && error.message ? error.message : `Could not ${verb} the ${noun}.`;
    }
  };

  /** A disabled or deleted button drops the focus; the save button takes it, so the keyboard stays in the control. */
  const keepFocus = (hadFocus: boolean) => {
    if (hadFocus && document.activeElement === document.body) saveButton.focus({ preventScroll: true });
  };

  const deleteSaved = async (id: string, deleteButton: HTMLButtonElement) => {
    const remove = options.remove();
    if (!remove) return;
    const hadFocus = document.activeElement === deleteButton;
    deleteButton.disabled = true;
    await attempt(() => remove(id), 'delete');
    deleteButton.disabled = false;
    options.render();
    keepFocus(hadFocus);
  };

  const swatchItem = ({ id, value }: Swatch<T>, name: string) => {
    const item = document.createElement('div');
    item.className = 'dialkit-saved-item';
    const swatch = button('dialkit-saved-swatch');
    swatch.setAttribute('aria-label', `Use ${name}`);
    swatch.style.setProperty('--dial-gradient', options.fill(value));
    swatch.addEventListener('click', () => options.use(value));
    hint(swatch, hints.use);
    item.append(swatch);
    if (id !== undefined && options.remove()) {
      const deleteButton = button('dialkit-background-icon-button dialkit-saved-delete');
      deleteButton.setAttribute('aria-label', `Delete ${name}`);
      deleteButton.append(closeIcon());
      hint(deleteButton, hints.remove);
      deleteButton.addEventListener('click', () => void deleteSaved(id, deleteButton));
      item.append(deleteButton);
    }
    return item;
  };

  const sync = () => {
    const list = options.list();
    const next = currentSignature();
    if (next !== signature) {
      signature = next;
      row.querySelectorAll<HTMLElement>('[data-hint]').forEach(part => hint(part, undefined));
      row.replaceChildren(...list.map((swatch, i) =>
        swatchItem(swatch, `${swatch.id === undefined ? '' : 'saved '}${noun} ${options.name?.(swatch.value) ?? i + 1}`)));
    }
    row.hidden = list.length === 0;
    list.forEach(({ value }, i) => row.children[i].firstElementChild!.setAttribute('aria-pressed', String(options.isCurrent(value))));
    saveButton.hidden = !options.save();
    saveButton.disabled = saving;
    saveButton.textContent = saving ? 'Saving…' : `Save ${noun}`;
    statusLine.textContent = status;
    statusLine.hidden = !status;
  };

  saveButton.addEventListener('click', async () => {
    const save = options.save();
    if (!save || saving) return;
    const hadFocus = document.activeElement === saveButton;
    saving = true;
    options.render();
    await attempt(save, 'save');
    saving = false;
    options.render();
    keepFocus(hadFocus);
  });

  return {
    parts: [saveButton, statusLine, row] as const,
    sync,
    /** Whether the list differs from the row drawn last. */
    isStale: () => currentSignature() !== signature,
  };
}

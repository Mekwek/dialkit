import { parseColor } from '../color';

/** A color the host keeps for the user. */
export type SavedColor = { id: string; color: string };

/**
 * What a host gives every color control: where saved colors live.
 *
 * The picker shows the saved colors (`setSavedColors`) as a row of swatches.
 * It saves and deletes through `saveColor` and `deleteColor`, and hides each
 * button the host leaves out. Nothing is kept in the panel or in browser
 * storage.
 * Without a host the picker shows no swatches.
 */
export type ColorHost = {
  /** Saves a color and returns it with its id. Without it, the Save color button is hidden. */
  saveColor?: (color: string) => Promise<SavedColor>;
  /** Deletes a saved color. Without it, saved colors show no delete button. */
  deleteColor?: (id: string) => Promise<void>;
};

type Listener = () => void;

type ColorHostState = {
  host: ColorHost;
  saved: SavedColor[];
  listeners: Set<Listener>;
};

/** One state for every copy of this module, as in `BackgroundHost`. */
const STATE_KEY = Symbol.for('dialkit.colorHost');

function state(): ColorHostState {
  const scope = globalThis as unknown as Record<symbol, ColorHostState | undefined>;
  return scope[STATE_KEY] ??= { host: {}, saved: [], listeners: new Set() };
}

function notify(): void {
  state().listeners.forEach(listener => listener());
}

/** Sets the host's hooks, replacing the previous host. `setColorHost({})` removes it. */
export function setColorHost(host: ColorHost): void {
  state().host = { ...host };
  notify();
}

export function getColorHost(): ColorHost {
  return state().host;
}

/** Sets the saved colors every picker shows. Values that are no color are left out. */
export function setSavedColors(list: readonly SavedColor[]): void {
  state().saved = list.filter(({ color }) => parseColor(color) !== null).map(({ id, color }) => ({ id, color }));
  notify();
}

export function getSavedColors(): SavedColor[] {
  return state().saved;
}

/** Calls `listener` when the host or the saved colors change. Returns the unsubscribe. */
export function subscribeColorHost(listener: Listener): () => void {
  const listeners = state().listeners;
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

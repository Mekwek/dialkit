import { roundValue } from '../numeric';
import { parseColor } from '../color';
import { normalizePadValue, type DialPadConfig, type DialPadValue } from '../dial-pad';
import { normalizeAnchorValue, type AnchorConfig, type AnchorValue } from '../anchor';
import { normalizeLayersValue, sameLayersValue, type LayersConfig, type LayersValue } from '../layers';
import { normalizePictureFamilies, normalizePicturesValue, type PictureFamily, type PicturesConfig, type PicturesValue } from '../pictures';
import { defaultTransitionPresets, type TransitionPresetOption } from '../transition-presets';
import type { TrackballTurns } from '../trackball';
import { cloneGradient, normalizeBackgroundValue, normalizeGradient, sameBackgroundValue, type BackgroundConfig, type BackgroundGradient, type BackgroundValue, type BackgroundValueUpdate, type SavedGradient } from '../background';
export type { DialPadAxis, DialPadConfig, DialPadValue } from '../dial-pad';
export type { AnchorConfig, AnchorValue } from '../anchor';
export type { LayerItem, LayersConfig, LayersValue, LayerActionKind } from '../layers';
export type { PictureButton, PictureFamily, PictureItem, PicturesConfig, PicturesValue } from '../pictures';
export type {
  BackgroundConfig, BackgroundGradient, BackgroundMedia, BackgroundMediaDisplay, BackgroundMediaFit, BackgroundMediaRatio, BackgroundMode, BackgroundValue, BackgroundValueUpdate,
  GradientHandles, GradientPoint, GradientShape, GradientStop, SavedGradient,
} from '../background';

// Lightweight state store with subscriptions for dialkit

export type SpringConfig = {
  type: 'spring';
  stiffness?: number;
  damping?: number;
  mass?: number;
  visualDuration?: number;
  bounce?: number;
};

export type EasingConfig = {
  type: 'easing';
  duration: number;
  ease: [number, number, number, number];
};

export type TransitionConfig = SpringConfig | EasingConfig;

export type ActionConfig = {
  type: 'action';
  label?: string;
};

/**
 * `icon` is SVG path data in a 24 × 24 box, or a 16 × 16 box with
 * `iconSize: 16`. Segmented controls show it in place of the label.
 *
 * `tiles` draws a small square grid before the label in a single-select
 * dropdown, for an option that names an order. It holds one number per tile,
 * row by row: when the tile's turn comes, from 0 (first) to 1 (last). At rest
 * the first tile is solid and the last one faint; the grid plays the order
 * while its option, or the closed row, is hovered or focused.
 */
export type SelectOption = string | {
  value: string;
  label: string;
  icon?: string | string[];
  iconSize?: 16 | 24;
  tiles?: number[];
  /** Multiple select with `display: 'rows'`: the row the option is listed in. */
  group?: string;
};

export type SingleSelectConfig = {
  type: 'select';
  options: SelectOption[];
  multiple?: false;
  default?: string;
  /** `'segmented'` shows every option in one row instead of a dropdown. */
  display?: 'dropdown' | 'segmented';
  /** Segmented only: the options fill the row, and the label becomes the group's accessible name. */
  hideLabel?: boolean;
  /**
   * Dropdown only: a first row in the dropdown that adds an option, such as
   * an upload. `label` names it and `hint` is its hint. A click runs the
   * action `<path>.add`.
   */
  add?: SelectAddConfig;
  /** Turns the options' `tiles` around (first is last) while this rule about another control in the panel holds. */
  tilesReversedWhen?: VisibleWhen;
};

/**
 * A select whose value is every ticked option value, in the order they were
 * ticked. The app owns which values are valid: a stored value is kept even
 * when its options are not (yet) listed.
 */
export type MultiSelectConfig = {
  type: 'select';
  options: SelectOption[];
  multiple: true;
  /** Defaults to `[]`, which shows as "All". */
  default?: string[];
  /**
   * `'rows'` shows one dropdown row per option `group`, in the order the
   * groups first appear in `options`. Options without a group share a row
   * named by the control's label. All rows write the one value.
   */
  display?: 'dropdown' | 'rows';
};

export type SelectConfig = SingleSelectConfig | MultiSelectConfig;

export type SelectAddConfig = { label: string; hint?: string };

export type ColorConfig = {
  type: 'color';
  default?: string;
};

export type ImageOption = string | { value: string; label: string };

export type ImageConfig = {
  type: 'image';
  /** Image URLs, optionally paired with display labels. */
  options?: ImageOption[];
  /** Defaults to the first option, or an empty string for upload-only controls. */
  default?: string;
};

export type TextConfig = {
  type: 'text';
  default?: string;
  placeholder?: string;
};

export type DialValue = number | boolean | string | string[] | SpringConfig | EasingConfig | ActionConfig | SelectConfig | ColorConfig | ImageConfig | TextConfig | DialPadConfig | DialPadValue | BackgroundConfig | BackgroundValue | AnchorConfig | AnchorValue | LayersConfig | LayersValue | PicturesConfig | null;

/**
 * Folder keys that configure the folder instead of adding a control:
 * `_collapsed`, `_fields`, `_reset`, `_hints` (a sentence per child key),
 * `_labels` (the text a child's row shows in place of its key's own words),
 * `_row` and `_inlineLabels` (see {@link RowConfig}), `_pad` (see
 * {@link PadGroupConfig}), `_trackball` (see {@link TrackballConfig}), and
 * `_dice` (`false` keeps the folder out of the dice, see `Section`).
 */
const FOLDER_META_KEYS = ['_collapsed', '_fields', '_reset', '_hints', '_labels', '_row', '_inlineLabels', '_pad', '_trackball', '_dice'] as const;

/**
 * A row: set `_row: true` on a folder with two controls. The folder shows
 * no header; its two controls sit side by side, each with its label above
 * it, like Weight and Size in a type tool. Each value keeps its own path.
 */
export type RowConfig = Record<string, never>;

/**
 * The names a row's controls show when its labels sit inside the controls
 * (`--dial-row-label-style: 2`): set `_inlineLabels` on the `_row` folder,
 * from a child key to a shorter name, or `''` to show only the value. The
 * title above each control keeps the full name.
 */
export type InlineLabelsConfig = Record<string, string>;

/**
 * A pad group: set `_pad: true` (or these options) on a folder whose first
 * two number children are a pair. The folder shows as one pad: X drives the
 * first value, Y the second, and each value keeps its own path.
 */
export type PadGroupConfig = Pick<DialPadConfig, 'labels' | 'mapping' | 'hideLabel' | 'dragLabels'>;

function padGroupConfigOf(value: unknown): PadGroupConfig | undefined {
  if (value === true) return {};
  if (typeof value === 'object' && value !== null && !Array.isArray(value)) return value as PadGroupConfig;
  return undefined;
}

/**
 * A field row: `_fields: true`, or these options. See {@link ControlMeta.fields}.
 */
export type FieldsConfig = {
  /**
   * Most decimals a field shows. The value keeps its precision: only the
   * display rounds, and a click on the number shows the exact value.
   */
  decimals?: number;
  /**
   * Shows each value without trailing zeros: "1" for 1.00, "1.5" for 1.50,
   * and never "-0". With `decimals`, that still caps the count. Default off.
   */
  trim?: boolean;
};

/**
 * A trackball: set `_trackball: true` (or these options) on a folder of two
 * or three angles in degrees, in the order turn, tilt, roll. The folder shows
 * a small ball that turns with the view, with the numbers beside it. Each
 * value keeps its own path.
 */
export type TrackballConfig = FieldsConfig & {
  /**
   * What the angles turn. `view`, the default, is a camera that moves around
   * the scene. `object` is a thing that turns in front of the camera: turn,
   * tilt and roll are its Y, X and Z rotations, in the Euler order XYZ.
   */
  turns?: TrackballTurns;
};

function fieldsConfigOf(value: unknown): FieldsConfig | undefined {
  if (value === true) return {};
  if (typeof value === 'object' && value !== null && !Array.isArray(value)) return value as FieldsConfig;
  return undefined;
}

function inlineLabelsOf(value: unknown): InlineLabelsConfig | undefined {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return undefined;
  return Object.fromEntries(Object.entries(value).filter(([, name]) => typeof name === 'string'));
}
type FolderMetaKey = (typeof FOLDER_META_KEYS)[number];

/**
 * A slider: `[default, min, max, step?, unit?]`. The unit shows after the
 * value: `[12, -180, 180, 1, '°']` shows "12°".
 */
export type RangeConfig = [number, number, number, number?, string?];

/** A multiple select's `string[]` is a value, never a config entry. */
type DialConfigValue = Exclude<DialValue, string[]>;

export type DialConfig = {
  [key: string]: DialConfigValue | [number, number, number, number?, string?] | DialConfig | ControlWithVisibility;
};

export type VisibleWhenValue = string | number | boolean;

/** Shows a control only while another control in the same panel has (`is`) or lacks (`not`) one of the given values. */
export type VisibleWhen = {
  /** Path of the watched control, dot-separated inside folders (`'style.outline'`). */
  field: string;
} & (
  | { is: VisibleWhenValue | VisibleWhenValue[]; not?: never }
  | { not: VisibleWhenValue | VisibleWhenValue[]; is?: never }
);

export type ControlWithVisibility<T = DialConfigValue | [number, number, number, number?, string?] | DialConfig> = {
  value: T;
  visibleWhen: VisibleWhen;
};

/** Shows `control` (any control or folder) only while `rule` holds. Hidden controls keep their values. */
export function withVisibility<T extends DialValue | [number, number, number, number?, string?] | DialConfig>(
  control: T,
  rule: VisibleWhen
): ControlWithVisibility<T> {
  return { value: control, visibleWhen: rule };
}

function isVisibilityWrapper(value: unknown): value is ControlWithVisibility {
  return isRecord(value) && 'value' in value && isRecord(value.visibleWhen) && typeof value.visibleWhen.field === 'string';
}

/** The control inside a {@link withVisibility} wrapper; any other value as is. */
export function unwrapVisibility(value: DialConfig[string]): DialConfig[string] {
  return isVisibilityWrapper(value) ? value.value : value;
}

/** An anchor's value: a cell, or `null` (no cell picked) when its default is `null`. */
type AnchorConfigValue<C> = C extends { default: null } ? AnchorValue | null : AnchorValue;

export type ResolvedValues<T extends DialConfig> = {
  [K in keyof T as K extends FolderMetaKey ? never : K]: T[K] extends ControlWithVisibility<infer U extends DialConfig[string]>
    ? ResolvedValues<{ value: U }>['value']
    : T[K] extends [number, number, number, number?, string?]
    ? number
    : T[K] extends SpringConfig
      ? TransitionConfig
      : T[K] extends EasingConfig
        ? TransitionConfig
        : T[K] extends MultiSelectConfig
          ? string[]
        : T[K] extends SelectConfig
          ? string
          : T[K] extends ColorConfig | ImageConfig
            ? string
            : T[K] extends TextConfig
              ? string
              : T[K] extends DialPadConfig
                ? DialPadValue
                : T[K] extends BackgroundConfig
                  ? BackgroundValue
                : T[K] extends AnchorConfig
                  ? AnchorConfigValue<T[K]>
                : T[K] extends LayersConfig
                  ? LayersValue
                : T[K] extends PicturesConfig
                  ? PicturesValue
                  : T[K] extends DialConfig
                    ? ResolvedValues<T[K]>
                    : T[K];
};

export type DialKitValueUpdates<T extends DialConfig> = {
  [K in keyof T as K extends FolderMetaKey ? never : K]?: T[K] extends ControlWithVisibility<infer U extends DialConfig[string]>
    ? DialKitValueUpdates<{ value: U }>['value']
    : T[K] extends [number, number, number, number?, string?]
    ? number
    : T[K] extends SpringConfig | EasingConfig
      ? TransitionConfig
      : T[K] extends ActionConfig
        ? never
        : T[K] extends MultiSelectConfig
          ? string[]
        : T[K] extends SelectConfig | ColorConfig | ImageConfig | TextConfig
          ? string
          : T[K] extends DialPadConfig
            ? DialPadValue
            : T[K] extends BackgroundConfig
              ? BackgroundValueUpdate
            : T[K] extends AnchorConfig
              ? AnchorConfigValue<T[K]>
            : T[K] extends LayersConfig
              ? LayersValue
            : T[K] extends PicturesConfig
              ? PicturesValue
              : T[K] extends DialConfig
                ? DialKitValueUpdates<T[K]>
                : T[K];
};

export type ShortcutMode = 'fine' | 'normal' | 'coarse';
export type ShortcutInteraction = 'scroll' | 'drag' | 'move' | 'scroll-only';

export type ShortcutConfig = {
  key?: string;
  modifier?: 'alt' | 'shift' | 'meta';
  mode?: ShortcutMode;
  interaction?: ShortcutInteraction;
};

export type ControlMeta = {
  type: 'slider' | 'toggle' | 'spring' | 'transition' | 'folder' | 'action' | 'select' | 'color' | 'image' | 'text' | 'pad' | 'background' | 'anchor' | 'layers' | 'pictures';
  path: string;
  label: string;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  children?: ControlMeta[];
  defaultOpen?: boolean;
  /** The folder drawn for this control shows a reset button: `_reset` folders, springs, transitions, and backgrounds. */
  reset?: boolean;
  /** Folder only: `false` for a `_dice: false` folder, which no dice changes. */
  dice?: false;
  /** Folder only: `_fields` (`true` or {@link FieldsConfig}) shows its numbers as one row of fields. */
  fields?: boolean;
  /** Fields and trackball: the most decimals a field shows, from `_fields: { decimals }`. See {@link FieldsConfig}. */
  decimals?: number;
  /** Fields and trackball: values show without trailing zeros, from `_fields: { trim: true }`. See {@link FieldsConfig}. */
  trim?: boolean;
  /** Folder only: `_row` shows the folder's two controls side by side. See {@link RowConfig}. */
  row?: RowConfig;
  /** Row only: the names its controls show inside. See {@link InlineLabelsConfig}. */
  inlineLabels?: InlineLabelsConfig;
  /** Folder only: `_pad` shows the folder's first two numbers as one pad. See {@link PadGroupConfig}. */
  padGroup?: PadGroupConfig;
  /** Folder only: `_trackball` shows its angles as a ball with fields. See {@link TrackballConfig}. */
  trackball?: boolean;
  /** Trackball only: what its angles turn, from `_trackball: { turns }`. See {@link TrackballConfig}. */
  turns?: TrackballTurns;
  options?: SelectOption[];
  display?: SelectConfig['display'];
  hideLabel?: boolean;
  /** Select only: the value is a `string[]` of ticked options. See {@link MultiSelectConfig}. */
  multiple?: boolean;
  /** Select only: the dropdown's add row. See `SelectConfig.add`. */
  add?: SelectAddConfig;
  /** Select only: the options shown instead while the rule holds. See `SelectConfig.tilesReversedWhen`. */
  tilesReversed?: { when: VisibleWhen; options: SelectOption[] };
  placeholder?: string;
  pad?: DialPadConfig;
  anchor?: AnchorConfig;
  background?: BackgroundConfig;
  /** Layers only: the config, with its default made valid. Its add, duplicate and delete send `layerAction` paths. */
  layers?: LayersConfig & { default: LayersValue };
  /** Pictures only: the config, with its families and default made valid. A tile click sends a `pictureAction` path. */
  pictures?: PicturesConfig & { families: PictureFamily[]; default: PicturesValue };
  shortcut?: ShortcutConfig;
  visibleWhen?: VisibleWhen;
  /** A short sentence about the control, from its folder's `_hints`. */
  hint?: string;
};

/** How a panel's top-level folders open. See `PanelConfig.folderMode`. */
export type FolderMode = 'independent' | 'accordion';

/** What a panel's version UI calls a saved version. */
export type PresetWord = { singular: string; plural: string };

/** The word DialKit's version UI uses without `presetWord`. */
export const DEFAULT_PRESET_WORD: PresetWord = { singular: 'Version', plural: 'Versions' };

/** How DialKit draws a panel's versions, and what a click on one asks first. */
export type PresetOptions = {
  /**
   * The word every version string DialKit draws uses: the save button, the
   * menu and list labels, and the hints. Default "Version" / "Versions".
   */
  presetWord?: PresetWord;
  /**
   * The save button's text where DialKit draws one: "Save version" over the
   * pictures, "New version" in the version menu.
   */
  saveLabel?: string;
  /**
   * `false` leaves the base version (the values before any saved one) out of
   * every list DialKit draws: the pictures, the grid, the version menu.
   * Default `true`.
   */
  showBasePreset?: boolean;
  /**
   * The label drawn for each saved version, by its place among the saved
   * ones. The stored name does not change.
   */
  presetLabel?: (preset: { id: string; name: string }, index: number) => string;
  /**
   * A short mark on a version's picture ("Draft"), or null for none. When
   * what it returns changes, call `DialStore.refreshPresetDisplay`.
   */
  presetBadge?: (presetId: string) => string | null;
  /**
   * Asked before a click switches to another version, with that version's id
   * ("base" for the base version). It switches only on true. A click on the
   * version already shown does not ask.
   */
  onBeforePresetSwitch?: (presetId: string) => boolean | Promise<boolean>;
};

export type PanelConfig = {
  id: string;
  name: string;
  controls: ControlMeta[];
  values: Record<string, DialValue>;
  shortcuts: Record<string, ShortcutConfig>;
  kind?: 'timeline';
  /**
   * `false` makes the version menu switch versions only: no rename, lock,
   * delete or reorder (for example a viewer of a shared page). Default `true`.
   */
  presetsEditable?: boolean;
  /** `false` drops the lock button from the version menu. Default `true`. */
  presetsLockable?: boolean;
  /** A short sentence about the panel, shown on its header while the hint key is held. */
  hint?: string;
  /**
   * How the panel's top-level folders open: `'accordion'` keeps one open at
   * a time, `'independent'` lets each open on its own. Without it, the panel
   * follows its DialRoot's `accordion`.
   */
  folderMode?: FolderMode;
  /**
   * Called by the X in the panel's header, instead of closing the panel to
   * a small button: the host removes the panel (a selection panel clears
   * the selection).
   */
  onClose?: () => void;
  /**
   * `false` drops the toolbar (versions and copy) from the panel's header.
   * Default `true`.
   */
  toolbar?: boolean;
  /**
   * A group name. Panels that share one draw as sections of their own shell,
   * titled by the group, apart from the shell of the panels without a group.
   */
  group?: string;
  /**
   * In a group, `true` puts this panel's toolbar (versions and copy) in the
   * group shell's header, and drops its section.
   */
  groupHeader?: boolean;
  /**
   * The name of a group, or of the one panel without a group, that this
   * panel opens next to: out of the column, on the side toward the middle of
   * the screen, level with that shell's top edge. Without that shell, or in
   * an inline root, the panel shows as a shell of its own. A panel in a
   * group stays in its group.
   */
  beside?: string;
  /**
   * The word saved versions are named with: the base version is
   * "<prefix> 1" and each new one the next number ("Version 2"). Without it,
   * versions are "V1", "V2"…
   */
  versionPrefix?: string;
} & PresetOptions;

type Listener = () => void;
type ActionListener = (action: string) => void;
type ResetListener = (folderPath: string) => void;

/**
 * Who made a write. `'user'` is a person editing through a control (a
 * widget, a reset button, a keyboard shortcut, a timeline drag). `'host'` is
 * everything else: the app mirroring its own state into the panel, applying
 * a saved look, following a value the app computed. Only a user write is
 * saved into the active preset (or the base values) and persisted, and only
 * a user write reaches `subscribeUserChanges`. A host write changes the
 * panel and notifies `subscribe` listeners as before.
 */
export type WriteSource = 'user' | 'host';

export type WriteOptions = {
  /** Defaults to `'host'`: a write that names no source is the app's own. */
  source?: WriteSource;
};

/** One user write, as `subscribeUserChanges` hears it. */
export type UserChange = {
  panelId: string;
  /** The values the write changed, by path (a transition's `.__mode` included). */
  changes: Record<string, DialValue>;
  /** The panel's active preset when the write was made: the look the edit
   *  belongs to, even if a listener runs after a switch. Null for the base. */
  activePresetId: string | null;
};

export type UserChangeListener = (change: UserChange) => void;

export type Preset = {
  id: string;
  name: string;
  values: Record<string, DialValue>;
  locked?: boolean;
};

export type TransitionMode = 'easing' | 'simple' | 'advanced';

/** A curve or spring the user saved, shared by every transition control. */
export type TransitionPreset = {
  id: string;
  name: string;
  mode: TransitionMode;
  value: TransitionConfig;
};

/**
 * A host that keeps saved transitions somewhere else, such as a server. With
 * one set, the transition control asks it to save and to delete, and changes
 * the list only after it answers, the way the background control uses its
 * host for gradients. A rejection leaves the list as it was, and the control
 * shows the error's message.
 */
export type TransitionHost = {
  /** Saves a transition and resolves to it as stored, with the host's id. */
  saveTransition: (preset: Omit<TransitionPreset, 'id'>) => Promise<TransitionPreset>;
  deleteTransition: (id: string) => Promise<void>;
};

/** The transition a transition control copied, with the mode it was in. */
export type CopiedTransition = {
  value: TransitionConfig;
  mode: TransitionMode;
};

export type DialKitPersistOptions = boolean | {
  key?: string;
  storage?: 'localStorage' | 'sessionStorage';
  presets?: boolean;
};

export type DialStorePanelOptions = {
  defaultCollapsed?: boolean;
  retainOnUnmount?: boolean;
  persist?: DialKitPersistOptions;
  kind?: 'timeline';
  /**
   * `false` makes the version menu switch versions only: no rename, lock,
   * delete or reorder (for example a viewer of a shared page). Default `true`.
   */
  presetsEditable?: boolean;
  /** `false` drops the lock button from the version menu. Default `true`. */
  presetsLockable?: boolean;
  /** A short sentence about the panel, shown on its header while the hint key is held. */
  hint?: string;
  /**
   * How the panel's top-level folders open: `'accordion'` keeps one open at
   * a time, `'independent'` lets each open on its own. Without it, the panel
   * follows its DialRoot's `accordion`.
   */
  folderMode?: FolderMode;
  /**
   * Called by the X in the panel's header, instead of closing the panel to
   * a small button: the host removes the panel (a selection panel clears
   * the selection).
   */
  onClose?: () => void;
  /**
   * `false` drops the toolbar (versions and copy) from the panel's header.
   * Default `true`.
   */
  toolbar?: boolean;
  /**
   * A group name. Panels that share one draw as sections of their own shell,
   * titled by the group, apart from the shell of the panels without a group.
   */
  group?: string;
  /**
   * In a group, `true` puts this panel's toolbar (versions and copy) in the
   * group shell's header, and drops its section.
   */
  groupHeader?: boolean;
  /**
   * The name of a group, or of the one panel without a group, that this
   * panel opens next to: out of the column, on the side toward the middle of
   * the screen, level with that shell's top edge. Without that shell, or in
   * an inline root, the panel shows as a shell of its own. A panel in a
   * group stays in its group.
   */
  beside?: string;
  /**
   * The word saved versions are named with: the base version is
   * "<prefix> 1" and each new one the next number ("Version 2"). Without it,
   * versions are "V1", "V2"…
   */
  versionPrefix?: string;
} & PresetOptions;

type PersistConfig = {
  key: string;
  storage: 'localStorage' | 'sessionStorage';
  presets: boolean;
};

type PersistedPanelState = {
  version: 1;
  values?: Record<string, DialValue>;
  baseValues?: Record<string, DialValue>;
  presets?: Preset[];
  activePresetId?: string | null;
  baseName?: string;
  gradients?: SavedGradient[];
};

// Stable empty object for unregistered panels (React 19 useSyncExternalStore requirement)
const EMPTY_VALUES: Record<string, DialValue> = Object.freeze({});
const TRANSITION_PRESETS_KEY = 'dialkit:transition-presets';

function copyTransitionValue(value: TransitionConfig): TransitionConfig {
  return value.type === 'easing' ? { ...value, ease: [...value.ease] } : { ...value };
}

/** "Custom N" for a mode, numbered after the highest saved one so names stay unique. */
function nextTransitionPresetName(presets: TransitionPreset[], mode: TransitionMode): string {
  const highest = presets.reduce((max, preset) => {
    const match = /^Custom (\d+)$/.exec(preset.name);
    return preset.mode === mode && match ? Math.max(max, Number(match[1])) : max;
  }, 0);
  return `Custom ${highest + 1}`;
}

/** A stored transition is kept only when it has every value its mode edits. */
function isStoredTransitionPreset(preset: unknown): preset is TransitionPreset {
  if (!isRecord(preset) || typeof preset.id !== 'string' || typeof preset.name !== 'string' || !isRecord(preset.value)) return false;
  const value = preset.value;
  const finite = (...keys: string[]) => keys.every(key => Number.isFinite(value[key]));
  switch (preset.mode) {
    case 'easing':
      // Bézier X stays within 0–1; Y may overshoot.
      return value.type === 'easing' && finite('duration') && Array.isArray(value.ease) && value.ease.length === 4 &&
        value.ease.every((n, index) => Number.isFinite(n) && (index % 2 === 1 || (n >= 0 && n <= 1)));
    case 'simple':
      return value.type === 'spring' && finite('visualDuration', 'bounce');
    case 'advanced':
      return value.type === 'spring' && finite('stiffness', 'damping', 'mass');
    default:
      return false;
  }
}

function samePresetWord(a: PresetWord | undefined, b: PresetWord | undefined): boolean {
  return a === b || (!!a && !!b && a.singular === b.singular && a.plural === b.plural);
}

export function resolveDialValues<T extends DialConfig>(
  config: T,
  flatValues: Record<string, DialValue>
): ResolvedValues<T> {
  return resolveConfigValues(config, flatValues, '') as ResolvedValues<T>;
}

export function flattenDialValueUpdates<T extends DialConfig>(
  config: T,
  updates: DialKitValueUpdates<T>
): Record<string, DialValue> {
  const values: Record<string, DialValue> = {};
  if (typeof updates === 'object' && updates !== null) {
    flattenConfigUpdates(config, updates as Record<string, unknown>, '', values);
  }
  return values;
}

function resolveConfigValues(
  config: DialConfig,
  flatValues: Record<string, DialValue>,
  prefix: string
): Record<string, unknown> {
  const result: Record<string, unknown> = {};

  for (const [key, rawValue] of Object.entries(config)) {
    if (isFolderMetaKey(key)) continue;
    const path = prefix ? `${prefix}.${key}` : key;
    const configValue = unwrapVisibility(rawValue);

    if (isLeafConfigValue(configValue)) {
      // `null` is a value (an anchor with no cell picked); only a missing one takes the default.
      result[key] = flatValues[path] !== undefined ? flatValues[path] : configDefaultValue(configValue);
    } else if (typeof configValue === 'object' && configValue !== null) {
      result[key] = resolveConfigValues(configValue as DialConfig, flatValues, path);
    }
  }

  return result;
}

function flattenConfigUpdates(
  config: DialConfig,
  updates: Record<string, unknown>,
  prefix: string,
  values: Record<string, DialValue>
): void {
  for (const [key, rawValue] of Object.entries(config)) {
    if (isFolderMetaKey(key) || !(key in updates)) continue;

    const nextValue = updates[key];
    if (nextValue === undefined) continue;

    const path = prefix ? `${prefix}.${key}` : key;
    const configValue = unwrapVisibility(rawValue);

    if (isActionConfigValue(configValue)) {
      continue;
    }

    if (isLeafConfigValue(configValue)) {
      values[path] = nextValue as DialValue;
      continue;
    }

    if (
      typeof configValue === 'object' &&
      configValue !== null &&
      typeof nextValue === 'object' &&
      nextValue !== null &&
      !Array.isArray(nextValue)
    ) {
      flattenConfigUpdates(configValue as DialConfig, nextValue as Record<string, unknown>, path, values);
    }
  }
}

/** Folder metadata such as `_collapsed` configures the folder and is not a value. */
export function isFolderMetaKey(key: string): boolean {
  return (FOLDER_META_KEYS as readonly string[]).includes(key);
}

/** A field row holds two to four numbers and at most one boolean, its lock. */
function canShowFields(children: ControlMeta[]): boolean {
  const axes = children.filter(child => child.type === 'slider').length;
  const locks = children.filter(child => child.type === 'toggle').length;
  return axes >= 2 && axes <= 4 && locks <= 1 && axes + locks === children.length;
}

function canShowTrackball(children: ControlMeta[]): boolean {
  return children.length >= 2 && children.length <= 3 && children.every(child => child.type === 'slider');
}

function applyFieldFormat(control: ControlMeta, { decimals, trim }: FieldsConfig) {
  if (typeof decimals === 'number' && Number.isFinite(decimals)) control.decimals = decimals;
  if (trim === true) control.trim = true;
}

export function isLeafConfigValue(value: unknown): boolean {
  return (
    (Array.isArray(value) && value.length <= 5 && typeof value[0] === 'number') ||
    typeof value === 'number' ||
    typeof value === 'boolean' ||
    typeof value === 'string' ||
    isSpringConfigValue(value) ||
    isEasingConfigValue(value) ||
    isActionConfigValue(value) ||
    isSelectConfigValue(value) ||
    isColorConfigValue(value) ||
    isImageConfigValue(value) ||
    isTextConfigValue(value) ||
    isPadConfigValue(value) ||
    isBackgroundConfigValue(value) ||
    isAnchorConfigValue(value) ||
    isLayersConfigValue(value) ||
    isPicturesConfigValue(value)
  );
}

/** Defaults shared by the store and the values returned before a panel mounts. */
function configDefaultValue(value: DialConfig[string]): DialValue {
  if (Array.isArray(value)) return value[0];
  if (isSelectConfigValue(value)) return value.multiple ? value.default ?? [] : value.default ?? getFirstOptionValue(value.options);
  if (isColorConfigValue(value)) return value.default ?? '#000000';
  if (isImageConfigValue(value)) return value.default ?? getFirstOptionValue(value.options ?? []);
  if (isTextConfigValue(value)) return value.default ?? '';
  if (isPadConfigValue(value)) return normalizePadValue(undefined, value);
  if (isAnchorConfigValue(value)) return normalizeAnchorValue(undefined, value);
  if (isBackgroundConfigValue(value)) return normalizeBackgroundValue(value.default);
  if (isLayersConfigValue(value)) return normalizeLayersValue(value.default);
  if (isPicturesConfigValue(value)) return normalizePicturesValue(value.default);
  return value as DialValue;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sameControlValue(previous: unknown, next: unknown, control?: ControlMeta): boolean {
  if (Object.is(previous, next)) return true;
  if (control?.type === 'layers') return sameLayersValue(previous, next);
  if (control?.type === 'background') {
    return isRecord(previous) && isRecord(next) && sameBackgroundValue(previous as BackgroundValue, next as BackgroundValue);
  }
  return (control?.type === 'pad' || control?.type === 'anchor') &&
    isRecord(previous) && isRecord(next) && previous.x === next.x && previous.y === next.y;
}

/** Deep equality for stored values: springs, easings, and pads are compared by content. */
function sameValue(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length &&
    keys.every((key) => sameValue((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key]));
}

/** Whether a stored value has everything `part` names. */
function holdsValue(value: unknown, part: unknown): boolean {
  if (!isRecord(value) || !isRecord(part)) return sameValue(value, part);
  return Object.keys(part).every((key) => sameValue(value[key], part[key]));
}

function hasType(value: unknown, type: string): boolean {
  return typeof value === 'object' && value !== null && 'type' in value && (value as { type: string }).type === type;
}

export function isSpringConfigValue(value: unknown): value is SpringConfig {
  return hasType(value, 'spring');
}

export function isEasingConfigValue(value: unknown): value is EasingConfig {
  return hasType(value, 'easing');
}

/** The editor a transition value opens in: the same mapping registration
 * gives a config default. Null for anything that is not a transition. */
function transitionModeFor(value: unknown): TransitionMode | null {
  if (isEasingConfigValue(value)) return 'easing';
  if (isSpringConfigValue(value)) {
    const hasPhysics = value.stiffness !== undefined || value.damping !== undefined || value.mass !== undefined;
    const hasTime = value.visualDuration !== undefined || value.bounce !== undefined;
    return hasPhysics && !hasTime ? 'advanced' : 'simple';
  }
  return null;
}

export function isHexColor(value: string): boolean {
  return /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/.test(value);
}

/** camelCase → Title Case, the label rule used everywhere a key becomes UI text. */
export function formatLabel(key: string): string {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase())
    .trim();
}

/** Default slider step for a numeric range. */
export function inferStep(min: number, max: number): number {
  const range = max - min;
  if (range <= 1) return 0.01;
  if (range <= 10) return 0.1;
  if (range <= 100) return 1;
  return 10;
}

function isActionConfigValue(value: unknown): value is ActionConfig {
  return hasType(value, 'action');
}

function isSelectConfigValue(value: unknown): value is SelectConfig {
  return hasType(value, 'select') && 'options' in (value as object) && Array.isArray((value as SelectConfig).options);
}

function isColorConfigValue(value: unknown): value is ColorConfig {
  return hasType(value, 'color');
}

function isImageConfigValue(value: unknown): value is ImageConfig {
  return hasType(value, 'image');
}

function isTextConfigValue(value: unknown): value is TextConfig {
  return hasType(value, 'text');
}

function isPadConfigValue(value: unknown): value is DialPadConfig {
  return hasType(value, 'pad');
}

function isAnchorConfigValue(value: unknown): value is AnchorConfig {
  return hasType(value, 'anchor');
}

function isBackgroundConfigValue(value: unknown): value is BackgroundConfig {
  return hasType(value, 'background');
}

function isLayersConfigValue(value: unknown): value is LayersConfig {
  return hasType(value, 'layers');
}

function isPicturesConfigValue(value: unknown): value is PicturesConfig {
  return hasType(value, 'pictures');
}

function getFirstOptionValue(options: (string | { value: string; label: string })[]): string {
  const first = options[0];
  if (first === undefined) return '';
  return typeof first === 'string' ? first : first.value;
}

type ParsedConfig = ReturnType<DialStoreClass['parseConfig']>;

/** Distinct configs remembered per panel id before the oldest is dropped. */
const PARSED_CONFIG_CACHE_LIMIT = 16;

/**
 * The cache key of a config and its shortcuts, or undefined when the config
 * holds a function (such as a background `upload`): JSON drops functions, so
 * two configs with different functions would share a key.
 */
function parsedConfigKey(config: DialConfig, shortcuts?: Record<string, ShortcutConfig>): string | undefined {
  let hasFunction = false;
  const key = JSON.stringify(config, (_key, value: unknown) => {
    if (typeof value === 'function') hasFunction = true;
    return value;
  });
  // Registration stores `shortcuts ?? {}` and an update reads it back, so an
  // absent map and an empty one key the same.
  return hasFunction ? undefined : `${key}\n${JSON.stringify(shortcuts ?? {})}`;
}

class DialStoreClass {
  private panelOpenListeners = new Set<(panelId: string, open: boolean) => void>();
  private panelOpenStates = new Map<string, boolean>();
  /** The nested folders opened or closed by hand, by panel and path. A folder
   *  unmounts when its parent closes, so its state lives here. */
  private folderOpenStates = new Map<string, Map<string, boolean>>();
  private panels: Map<string, PanelConfig> = new Map();
  private lockedPaths = new Map<string, Set<string>>();
  /** Per panel, what a double click puts back at each path a person edited. See getStartValue. */
  private startValues = new Map<string, Record<string, DialValue>>();
  private controlsByPanel = new WeakMap<PanelConfig, Map<string, ControlMeta>>();
  private resetKeysByPanel = new WeakMap<PanelConfig, Map<string, string[]>>();
  // Full control trees of panels with visibility rules; `panel.controls` holds the visible part.
  private allControls = new WeakMap<PanelConfig, ControlMeta[]>();
  private panelsSnapshot: PanelConfig[] = [];
  private standardPanelsSnapshot: PanelConfig[] = [];
  private timelinePanelsSnapshot: PanelConfig[] = [];
  private listeners: Map<string, Set<Listener>> = new Map();
  private globalListeners: Set<Listener> = new Set();
  /** Names of the panels a timeline clip popover shows. See setPanelInPopover. */
  private panelsInPopover = new Set<string>();
  private snapshots: Map<string, Record<string, DialValue>> = new Map();
  private actionListeners: Map<string, Set<ActionListener>> = new Map();
  private resetListeners: Map<string, Set<ResetListener>> = new Map();
  /** User-write listeners by panel id, and `'*'` for every panel. */
  private userListeners: Map<string, Set<UserChangeListener>> = new Map();
  private presets: Map<string, Preset[]> = new Map();
  private activePreset: Map<string, string | null> = new Map();
  private gradients: Map<string, SavedGradient[]> = new Map();
  private baseValues: Map<string, Record<string, DialValue>> = new Map();
  private baseNames: Map<string, string> = new Map();
  private defaultValues: Map<string, Record<string, DialValue>> = new Map();
  /** Host values a reset returns to, over the defaults. See setResetValues. */
  private hostResetValues: Map<string, Record<string, DialValue>> = new Map();
  /** How many resets ran: a slider that sees it change springs to its new value instead of jumping. */
  private resetCount = 0;
  private lastResetAt = -Infinity;
  private registrationCounts: Map<string, number> = new Map();
  private retainedPanels: Set<string> = new Set();
  private persistConfigs: Map<string, PersistConfig> = new Map();
  private transitionPresets: TransitionPreset[] = [];
  private transitionHost: TransitionHost | null = null;
  private transitionStorageLoaded: Set<PersistConfig['storage']> = new Set();
  private copiedTransition: CopiedTransition | null = null;
  private transitionListeners: Set<Listener> = new Set();
  /**
   * Parsed configs per panel id, by `parsedConfigKey`. A host that swaps
   * between a few configs (layout presets) registers the same shapes again
   * and again; a parsed tree is never changed after its parse, so it can be
   * shared.
   */
  private parsedConfigs = new Map<string, Map<string, ParsedConfig>>();
  /** The cache key of the config each registered panel holds. */
  private panelConfigKeys = new Map<string, string | undefined>();

  registerPanel(id: string, name: string, config: DialConfig, shortcuts?: Record<string, ShortcutConfig>, options: DialStorePanelOptions = {}): void {
    const { key, parsed: { controls, controlsByPath, defaultValues, resetKeys, conditional } } = this.parseCached(id, config, shortcuts);
    this.panelConfigKeys.set(id, key);
    if (!this.panelOpenStates.has(id) && options.defaultCollapsed !== undefined) {
      this.panelOpenStates.set(id, !options.defaultCollapsed);
    }
    const existingPanel = this.panels.get(id);
    if (existingPanel && existingPanel.kind !== options.kind) {
      console.warn(
        `[dialkit] Panel id "${id}" cannot be shared by a timeline and a standard panel; ` +
        `the most recent registration controls where it renders.`
      );
    }
    this.configurePanelRetention(id, options);
    this.registrationCounts.set(id, (this.registrationCounts.get(id) ?? 0) + 1);

    const persisted = this.loadPersistedPanel(id);
    const previousValues = this.panels.get(id)?.values ?? this.snapshots.get(id) ?? persisted?.values ?? {};
    const values = this.reconcileValues(defaultValues, previousValues, controlsByPath);

    const previousBaseValues = this.baseValues.get(id) ?? persisted?.baseValues ?? persisted?.values ?? {};
    const baseValues = this.reconcileValues(defaultValues, previousBaseValues, controlsByPath);

    const panel: PanelConfig = {
      id, name, controls, values, shortcuts: shortcuts ?? {}, kind: options.kind,
      presetsEditable: options.presetsEditable, presetsLockable: options.presetsLockable, hint: options.hint,
      folderMode: options.folderMode, onClose: options.onClose, toolbar: options.toolbar,
      group: options.group, groupHeader: options.groupHeader, beside: options.beside,
      versionPrefix: options.versionPrefix,
      presetWord: options.presetWord, saveLabel: options.saveLabel, showBasePreset: options.showBasePreset,
      presetLabel: options.presetLabel, presetBadge: options.presetBadge, onBeforePresetSwitch: options.onBeforePresetSwitch,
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
    if (!this.activePreset.has(id) && persisted?.activePresetId !== undefined) {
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

  updatePanel(id: string, name: string, config: DialConfig, shortcuts?: Record<string, ShortcutConfig>, options: DialStorePanelOptions = {}): void {
    const existing = this.panels.get(id);
    if (!existing) {
      this.registerPanel(id, name, config, shortcuts, options);
      return;
    }

    const { key, parsed: { controls, controlsByPath, defaultValues, resetKeys, conditional } } = this.parseCached(id, config, shortcuts ?? existing.shortcuts);
    const unchanged = key !== undefined &&
      this.panelConfigKeys.get(id) === key &&
      name === existing.name &&
      (options.kind ?? existing.kind) === existing.kind &&
      (options.presetsEditable ?? existing.presetsEditable) === existing.presetsEditable &&
      (options.presetsLockable ?? existing.presetsLockable) === existing.presetsLockable &&
      (options.hint ?? existing.hint) === existing.hint &&
      (options.folderMode ?? existing.folderMode) === existing.folderMode &&
      (options.onClose ?? existing.onClose) === existing.onClose &&
      (options.toolbar ?? existing.toolbar) === existing.toolbar &&
      (options.group ?? existing.group) === existing.group &&
      (options.groupHeader ?? existing.groupHeader) === existing.groupHeader &&
      (options.beside ?? existing.beside) === existing.beside &&
      (options.versionPrefix ?? existing.versionPrefix) === existing.versionPrefix &&
      samePresetWord(options.presetWord ?? existing.presetWord, existing.presetWord) &&
      (options.saveLabel ?? existing.saveLabel) === existing.saveLabel &&
      (options.showBasePreset ?? existing.showBasePreset) === existing.showBasePreset &&
      (options.presetLabel ?? existing.presetLabel) === existing.presetLabel &&
      (options.presetBadge ?? existing.presetBadge) === existing.presetBadge &&
      (options.onBeforePresetSwitch ?? existing.onBeforePresetSwitch) === existing.onBeforePresetSwitch;
    this.configurePanelRetention(id, options);
    if (unchanged) {
      // Same config, same options: nothing the panel draws can differ, so
      // skip the rebuild and the notify (a host re-render would otherwise
      // reach every panel through the global listeners).
      this.persistPanel(id);
      return;
    }
    this.panelConfigKeys.set(id, key);
    const nextValues = this.reconcileValues(defaultValues, existing.values, controlsByPath);

    const nextPanel: PanelConfig = {
      id, name, controls, values: nextValues, shortcuts: shortcuts ?? existing.shortcuts, kind: options.kind ?? existing.kind,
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
      onBeforePresetSwitch: options.onBeforePresetSwitch ?? existing.onBeforePresetSwitch,
    };
    this.panels.set(id, nextPanel);
    this.controlsByPanel.set(nextPanel, controlsByPath);
    this.resetKeysByPanel.set(nextPanel, resetKeys);
    if (conditional) this.setVisibleControls(nextPanel, controls);
    this.snapshots.set(id, { ...nextValues });

    const previousBaseValues = this.baseValues.get(id) ?? {};
    const nextBaseValues = this.reconcileValues(defaultValues, previousBaseValues, controlsByPath);

    for (const [path, value] of Object.entries(nextValues)) {
      if (path.endsWith('.__mode')) {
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

  unregisterPanel(id: string): void {
    const nextCount = (this.registrationCounts.get(id) ?? 1) - 1;
    if (nextCount > 0) {
      this.registrationCounts.set(id, nextCount);
      return;
    }

    this.registrationCounts.delete(id);
    this.panels.delete(id);
    // Keep listener sets: subscribed components can outlive the registration
    // (HMR unregister/re-register of the same id) and must keep receiving
    // notifications. Cleanup happens via unsubscribe closures.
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
  getPanelOpen(panelId: string): boolean | undefined {
    return this.panelOpenStates.get(panelId);
  }

  isPanelOpen(panelId: string): boolean {
    return this.panelOpenStates.get(panelId) ?? true;
  }

  togglePanelOpen(panelId: string): void {
    this.setPanelOpen(panelId, !this.isPanelOpen(panelId));
  }

  /** Whether a nested folder starts open: as it was left, or `fallback`. */
  isFolderOpen(panelId: string, path: string, fallback: boolean): boolean {
    return this.folderOpenStates.get(panelId)?.get(path) ?? fallback;
  }

  /** Keeps a nested folder's state for when the folder shows again. */
  rememberFolder(panelId: string, path: string, open: boolean): void {
    let folders = this.folderOpenStates.get(panelId);
    if (!folders) {
      folders = new Map();
      this.folderOpenStates.set(panelId, folders);
    }
    folders.set(path, open);
  }

  /** Applies a host component's own default; no-op once the panel has state. */
  initPanelOpen(panelId: string, open: boolean): void {
    if (this.panelOpenStates.has(panelId)) return;
    this.panelOpenStates.set(panelId, open);
    this.notify(panelId);
  }

  /** Observe open requests so a containing toolkit can reveal its requested panel. */
  subscribePanelOpen(listener: (panelId: string, open: boolean) => void): () => void {
    this.panelOpenListeners.add(listener);
    return () => { this.panelOpenListeners.delete(listener); };
  }

  setPanelOpen(panelId: string, open: boolean): void {
    if (!this.panels.has(panelId)) return;
    if (this.panelOpenStates.get(panelId) !== open) {
      this.panelOpenStates.set(panelId, open);
      this.notify(panelId);
    }
    // Repeated open requests still reveal a collapsed containing toolkit.
    this.panelOpenListeners.forEach(listener => listener(panelId, open));
  }

  updateValue(panelId: string, path: string, value: DialValue, options?: WriteOptions): void {
    this.updateValues(panelId, { [path]: value }, options);
  }

  /**
   * Writes values into a panel. A user write (`{ source: 'user' }`, what
   * every DialKit control passes) is also saved into the active preset, or
   * the base values, persisted, and heard by `subscribeUserChanges`. A host
   * write, the default, only changes the panel and notifies. A user write
   * leaves a locked control as it is (see `setLocked`).
   */
  updateValues(panelId: string, updates: Record<string, DialValue>, options?: WriteOptions): void {
    const panel = this.panels.get(panelId);
    if (!panel) return;

    const user = options?.source === 'user';
    const validUpdates: Record<string, DialValue> = {};
    const activeId = this.activePreset.get(panelId) ?? null;
    const active = activeId ? this.presets.get(panelId)?.find(preset => preset.id === activeId) : undefined;
    // A locked version keeps its saved values; edits still apply to the panel.
    // A host write saves nowhere.
    const target = !user ? undefined
      : activeId ? (active?.locked ? undefined : active?.values) : this.baseValues.get(panelId);

    for (const [path, value] of Object.entries(updates)) {
      if (!Object.prototype.hasOwnProperty.call(panel.values, path)) {
        continue;
      }

      const control = this.controlsByPanel.get(panel)?.get(path);
      if (control?.type === 'action') {
        continue;
      }
      if (user && this.isLocked(panelId, path)) continue;

      const next = control?.type === 'pad' ? normalizePadValue(value, control.pad)
        : control?.type === 'anchor' ? normalizeAnchorValue(value, control.anchor)
        : control?.type === 'layers' ? normalizeLayersValue(value)
        : control?.type === 'pictures' ? normalizePicturesValue(value)
        // Missing fields keep the current value, so a partial update changes only what it names.
        : control?.type === 'background' ? normalizeBackgroundValue(value, panel.values[path] as BackgroundValue)
        : value;
      if (sameControlValue(panel.values[path], next, control) &&
        (!target || sameControlValue(target[path], next, control))) continue;
      this.trackStart(panelId, path, user);
      panel.values[path] = next;
      validUpdates[path] = next;

      // A transition draws from two keys: its value and the `.__mode` that
      // picks the editor (Easing, Time or Physics). A write that changes the
      // value's type keeps the mode in step, or the old type's editor would
      // draw over the new value.
      if (control?.type === 'transition') {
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

    // Auto-save to active preset or base values (user writes only)
    if (target) Object.assign(target, validUpdates);

    // Create a new snapshot reference so useSyncExternalStore detects the change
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
  subscribeUserChanges(panelId: string, listener: UserChangeListener): () => void {
    let listeners = this.userListeners.get(panelId);
    if (!listeners) {
      listeners = new Set();
      this.userListeners.set(panelId, listeners);
    }
    listeners.add(listener);

    return () => {
      const current = this.userListeners.get(panelId);
      current?.delete(listener);
      if (current?.size === 0) this.userListeners.delete(panelId);
    };
  }

  private notifyUserChange(change: UserChange): void {
    this.userListeners.get(change.panelId)?.forEach(fn => fn(change));
    this.userListeners.get('*')?.forEach(fn => fn(change));
  }

  /**
   * Puts every value back to its default, clears the base values and the
   * active preset. With `{ source: 'user' }` (a reset a person asked for),
   * `subscribeUserChanges` hears the values it changed.
   */
  resetValues(panelId: string, options?: WriteOptions): void {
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
    if (options?.source === 'user') {
      const changes: Record<string, DialValue> = {};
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
  resetFolder(panelId: string, path: string, options?: WriteOptions): void {
    const panel = this.panels.get(panelId);
    const keys = panel && this.resetKeysByPanel.get(panel)?.get(path);
    const targets = this.resetTargets(panelId);
    if (!keys || !targets) return;
    this.notifyReset(panelId, path);
    this.writeResetValues(panelId, keys, targets, options);
  }

  /** True when a value that `resetFolder` restores differs from its reset value, so the reset button shows. */
  isFolderChanged(panelId: string, path: string): boolean {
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
  resetPaths(panelId: string, paths: string[], options: { folder?: string } & WriteOptions = {}): void {
    const targets = this.resetTargets(panelId);
    if (!this.panels.has(panelId) || !targets) return;
    if (options.folder !== undefined) this.notifyReset(panelId, options.folder);
    this.writeResetValues(panelId, paths, targets, options);
  }

  /** True when a value at one of the paths differs from its reset value. */
  hasChanges(panelId: string, paths: string[]): boolean {
    const panel = this.panels.get(panelId);
    const targets = this.resetTargets(panelId);
    if (!panel || !targets) return false;
    return this.differs(panelId, paths, panel.values, targets);
  }

  /** True when a reset would change one of the paths. A locked one stays. */
  private differs(panelId: string, paths: string[], values: Record<string, DialValue>, targets: Record<string, DialValue>): boolean {
    return paths.some((path) => path in targets && !this.isLocked(panelId, path) && !sameValue(values[path], targets[path]));
  }

  /**
   * Locks or unlocks controls. A locked control keeps its value through every
   * edit made in the panel, a reset and the dice. The host's own writes and a
   * version switch still change it. Locks last while the panel is registered.
   */
  setLocked(panelId: string, paths: string[], locked: boolean): void {
    const set = this.lockedPaths.get(panelId) ?? new Set<string>();
    for (const path of paths) {
      if (locked) set.add(path);
      else set.delete(path);
    }
    this.lockedPaths.set(panelId, set);
    this.notify(panelId);
  }

  /** Whether the control at `path` is locked. A transition's mode follows its value. */
  isLocked(panelId: string, path: string): boolean {
    const locked = this.lockedPaths.get(panelId);
    return !!locked?.size && locked.has(path.replace(/\.__mode$/, ''));
  }

  /**
   * The values a reset returns to, by path, when they are not the config's
   * defaults: for example when the host passes saved values as defaults, so
   * a panel opens on them, but a reset goes back to its own defaults. Each
   * call replaces the last. Once set, `resetFolder` and `isFolderChanged`
   * use only these paths: a path left out is one no reset returns to a
   * default. List `<path>.__mode` to reset a transition's mode too.
   */
  setResetValues(panelId: string, values: Record<string, DialValue>): void {
    const previous = this.hostResetValues.get(panelId);
    if (previous && sameValue(previous, values)) return;
    this.hostResetValues.set(panelId, { ...values });
    // Reset buttons show whether their folder changed: draw the panel again.
    const panel = this.panels.get(panelId);
    if (!panel) return;
    this.snapshots.set(panelId, { ...panel.values });
    this.notify(panelId);
  }

  /** The value each path resets to: the values from `setResetValues`, else the defaults. */
  getResetValues(panelId: string): Record<string, DialValue> {
    return this.resetTargets(panelId) ?? EMPTY_VALUES;
  }

  /** The value a reset puts at `path`, or undefined when no reset changes it. */
  getResetValue(panelId: string, path: string): DialValue | undefined {
    return this.resetTargets(panelId)?.[path];
  }

  /**
   * The value a double click on a slider puts back: its reset value. A control
   * with none (see `setResetValues`) goes back to its starting value, the last
   * one that did not come from a person's edit. An app can pass its saved values
   * as the config's defaults, so the default of an edited control is the one
   * from before the edit.
   */
  getStartValue(panelId: string, path: string): DialValue | undefined {
    const host = this.hostResetValues.get(panelId);
    if (host && path in host) return host[path];
    const starts = this.startValues.get(panelId);
    if (starts && path in starts) return starts[path];
    return (host ? this.panels.get(panelId)?.values : this.defaultValues.get(panelId))?.[path];
  }

  /** Called before a write: a person's first edit keeps the start, the app's own write makes a new one. */
  private trackStart(panelId: string, path: string, user: boolean): void {
    const starts = this.startValues.get(panelId) ?? {};
    if (!user) delete starts[path];
    else if (!(path in starts)) {
      const start = this.getStartValue(panelId, path);
      if (start !== undefined) starts[path] = start;
    }
    this.startValues.set(panelId, starts);
  }

  /** A default that changes to anything but the value shown is a new one, not a saved edit. It may leave out a field, as a timeline keeps a curve's length apart. */
  private dropOldStarts(panelId: string, defaults: Record<string, DialValue>, values: Record<string, DialValue>): void {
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
  getResetCount(): number {
    return this.resetCount;
  }

  /** When the last reset ran, in `performance.now()` time. */
  getLastResetAt(): number {
    return this.lastResetAt;
  }

  private resetTargets(panelId: string): Record<string, DialValue> | undefined {
    return this.hostResetValues.get(panelId) ?? this.defaultValues.get(panelId);
  }

  /** Writes the reset value of each listed path that has one, and counts the reset. */
  private writeResetValues(panelId: string, paths: string[], targets: Record<string, DialValue>, options?: WriteOptions): void {
    this.resetCount++;
    this.lastResetAt = now();
    const updates: Record<string, DialValue> = {};
    for (const path of paths) {
      if (path in targets && !this.isLocked(panelId, path)) updates[path] = targets[path];
    }
    this.updateValues(panelId, updates, options?.source ? { source: options.source } : undefined);
  }

  updateSpringMode(panelId: string, path: string, mode: 'simple' | 'advanced'): void {
    this.updateTransitionMode(panelId, path, mode);
  }

  getSpringMode(panelId: string, path: string): 'simple' | 'advanced' {
    const mode = this.getTransitionMode(panelId, path);
    if (mode === 'easing') return 'simple';
    return mode;
  }

  updateTransitionMode(panelId: string, path: string, mode: TransitionMode): void {
    const panel = this.panels.get(panelId);
    if (!panel) return;

    if (panel.values[`${path}.__mode`] === mode) return;
    panel.values[`${path}.__mode`] = mode;
    this.snapshots.set(panelId, { ...panel.values });
    this.persistPanel(panelId);
    this.notify(panelId);
  }

  getTransitionMode(panelId: string, path: string): TransitionMode {
    const panel = this.panels.get(panelId);
    if (!panel) return 'simple';
    return (panel.values[`${path}.__mode`] as TransitionMode) || 'simple';
  }

  getValue(panelId: string, path: string): DialValue | undefined {
    const panel = this.panels.get(panelId);
    return panel?.values[path];
  }

  getValues(panelId: string): Record<string, DialValue> {
    // Return the snapshot for useSyncExternalStore compatibility
    // Use stable EMPTY_VALUES to avoid infinite loop in React 19
    return this.snapshots.get(panelId) ?? EMPTY_VALUES;
  }

  getDefaultValues(panelId: string): Record<string, DialValue> {
    return this.defaultValues.get(panelId) ?? EMPTY_VALUES;
  }

  getPanels(kind?: 'panel' | 'timeline'): PanelConfig[] {
    // Stable reference between global notifications: getSnapshot-style
    // consumers (React useSyncExternalStore, Solid `from`) compare by
    // identity, and a fresh array on every call makes them loop or re-render.
    if (kind === 'panel') return this.standardPanelsSnapshot;
    if (kind === 'timeline') return this.timelinePanelsSnapshot;
    return this.panelsSnapshot;
  }

  getPanel(id: string): PanelConfig | undefined {
    return this.panels.get(id);
  }

  /** Looks up a control by path, including one its visibility rule hides. */
  getControl(panelId: string, path: string): ControlMeta | undefined {
    const panel = this.panels.get(panelId);
    return panel ? this.controlsByPanel.get(panel)?.get(path) : undefined;
  }

  subscribe(panelId: string, listener: Listener): () => void {
    if (!this.listeners.has(panelId)) {
      this.listeners.set(panelId, new Set());
    }
    this.listeners.get(panelId)!.add(listener);

    return () => {
      const listeners = this.listeners.get(panelId);
      listeners?.delete(listener);
      if (listeners?.size === 0 && !this.panels.has(panelId)) {
        this.listeners.delete(panelId);
      }
    };
  }

  subscribeGlobal(listener: Listener): () => void {
    this.globalListeners.add(listener);
    return () => this.globalListeners.delete(listener);
  }

  /**
   * Shows or hides a panel, by name, in a timeline clip popover (`panel` on
   * a clip). DialRoot leaves the panel out while a popover shows it.
   */
  setPanelInPopover(name: string, shown: boolean): void {
    if (this.panelsInPopover.has(name) === shown) return;
    if (shown) this.panelsInPopover.add(name);
    else this.panelsInPopover.delete(name);
    this.notifyGlobal();
  }

  isPanelInPopover(name: string): boolean {
    return this.panelsInPopover.has(name);
  }

  subscribeActions(panelId: string, listener: ActionListener): () => void {
    if (!this.actionListeners.has(panelId)) {
      this.actionListeners.set(panelId, new Set());
    }
    this.actionListeners.get(panelId)!.add(listener);

    return () => {
      const listeners = this.actionListeners.get(panelId);
      listeners?.delete(listener);
      if (listeners?.size === 0 && !this.panels.has(panelId)) {
        this.actionListeners.delete(panelId);
      }
    };
  }

  triggerAction(panelId: string, path: string): void {
    this.actionListeners.get(panelId)?.forEach(fn => fn(path));
  }

  /**
   * Hear each folder reset of a panel, with the path of the folder (or the
   * spring, transition or background) being reset. The listener runs before
   * the reset writes its values, so the values it reads are still the old ones.
   */
  subscribeResets(panelId: string, listener: ResetListener): () => void {
    if (!this.resetListeners.has(panelId)) {
      this.resetListeners.set(panelId, new Set());
    }
    this.resetListeners.get(panelId)!.add(listener);

    return () => {
      const listeners = this.resetListeners.get(panelId);
      listeners?.delete(listener);
      if (listeners?.size === 0 && !this.panels.has(panelId)) {
        this.resetListeners.delete(panelId);
      }
    };
  }

  private notifyReset(panelId: string, folderPath: string): void {
    this.resetListeners.get(panelId)?.forEach(fn => fn(folderPath));
  }

  /**
   * Saves the current values as the next numbered version: "V2", "V3"…, or under its own
   * `prefix` ("Sequence 2" in a timeline), else the panel's `versionPrefix` ("Version 2").
   * Older saves used "Version N"; both count toward the next V.
   */
  saveNewPreset(panelId: string, prefix = this.panels.get(panelId)?.versionPrefix): string {
    const pattern = prefix ? new RegExp(`^${prefix} (\\d+)$`) : /^(?:V|Version )(\d+)$/;
    const highest = this.getPresets(panelId).reduce((max, preset) => {
      const match = pattern.exec(preset.name);
      return match ? Math.max(max, Number(match[1])) : max;
    }, 1);
    return this.savePreset(panelId, prefix ? `${prefix} ${highest + 1}` : `V${highest + 1}`);
  }

  savePreset(panelId: string, name: string): string {
    const panel = this.panels.get(panelId);
    if (!panel) throw new Error(`Panel ${panelId} not found`);

    const id = `preset-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    const preset: Preset = {
      id,
      name,
      values: { ...panel.values },
    };

    const existing = this.presets.get(panelId) ?? [];
    this.presets.set(panelId, [...existing, preset]);
    this.activePreset.set(panelId, id);

    // Force re-render by creating new snapshot reference
    this.snapshots.set(panelId, { ...panel.values });
    this.persistPanel(panelId);
    this.notify(panelId);

    return id;
  }

  loadPreset(panelId: string, presetId: string): void {
    const panel = this.panels.get(panelId);
    if (!panel) return;

    const presets = this.presets.get(panelId) ?? [];
    const preset = presets.find(p => p.id === presetId);
    if (!preset) return;

    // Apply preset values
    if (this.activePreset.get(panelId) !== presetId) this.startValues.delete(panelId);
    panel.values = { ...preset.values };
    this.snapshots.set(panelId, { ...panel.values });
    this.updateVisibility(panel);
    this.activePreset.set(panelId, presetId);
    this.persistPanel(panelId);
    this.notify(panelId);
  }

  deletePreset(panelId: string, presetId: string): void {
    const presets = this.presets.get(panelId) ?? [];
    if (presets.find(p => p.id === presetId)?.locked) return;
    this.presets.set(panelId, presets.filter(p => p.id !== presetId));

    // Clear active if deleted
    if (this.activePreset.get(panelId) === presetId) {
      this.activePreset.set(panelId, null);
    }

    // Force re-render by creating new snapshot reference
    const panel = this.panels.get(panelId);
    if (panel) {
      this.snapshots.set(panelId, { ...panel.values });
    }
    this.persistPanel(panelId);
    this.notify(panelId);
  }

  /** Rename a saved version. A null presetId renames the base version. */
  renamePreset(panelId: string, presetId: string | null, name: string): void {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (presetId === null) {
      this.baseNames.set(panelId, trimmed);
    } else {
      const presets = this.presets.get(panelId) ?? [];
      if (!presets.some(p => p.id === presetId)) return;
      this.presets.set(panelId, presets.map(p => p.id === presetId ? { ...p, name: trimmed } : p));
    }
    const panel = this.panels.get(panelId);
    if (panel) this.snapshots.set(panelId, { ...panel.values });
    this.persistPanel(panelId);
    this.notify(panelId);
  }

  /** Where a panel's saved versions persist, if they do. */
  getPresetStorage(panelId: string): { key: string; storage: 'localStorage' | 'sessionStorage' } | null {
    const config = this.persistConfigs.get(panelId);
    return config?.presets ? { key: config.key, storage: config.storage } : null;
  }

  /** Display name of the base version (the values before any saved preset): "V1", or "<versionPrefix> 1". */
  getBaseName(panelId: string): string {
    const prefix = this.panels.get(panelId)?.versionPrefix;
    return this.baseNames.get(panelId) ?? (prefix ? `${prefix} 1` : 'V1');
  }

  setPresetLocked(panelId: string, presetId: string, locked: boolean): void {
    const presets = this.presets.get(panelId) ?? [];
    const preset = presets.find(p => p.id === presetId);
    if (!preset || !!preset.locked === locked) return;
    this.setPresets(panelId, presets.map(p => (p.id === presetId ? { ...p, locked } : p)));
  }

  reorderPresets(panelId: string, presetIds: string[]): void {
    const presets = this.presets.get(panelId) ?? [];
    const rank = new Map(presetIds.map((id, index) => [id, index]));
    // Versions missing from presetIds keep their relative order after the listed ones.
    const ordered = presets
      .map((preset, index) => ({ preset, rank: rank.get(preset.id) ?? presetIds.length + index }))
      .sort((a, b) => a.rank - b.rank)
      .map(({ preset }) => preset);
    if (ordered.every((preset, index) => preset === presets[index])) return;
    this.setPresets(panelId, ordered);
  }

  getPresets(panelId: string): Preset[] {
    return this.presets.get(panelId) ?? [];
  }

  /** Saved gradients belong to the panel, and persist with it when it opts in. */
  saveGradient(panelId: string, gradient: BackgroundGradient): string {
    const id = `gradient-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    this.gradients.set(panelId, [...this.getSavedGradients(panelId), { id, gradient: cloneGradient(gradient) }]);
    this.persistPanel(panelId);
    this.notify(panelId);
    return id;
  }

  deleteGradient(panelId: string, gradientId: string): void {
    const gradients = this.getSavedGradients(panelId);
    if (!gradients.some(saved => saved.id === gradientId)) return;
    this.gradients.set(panelId, gradients.filter(saved => saved.id !== gradientId));
    this.persistPanel(panelId);
    this.notify(panelId);
  }

  getSavedGradients(panelId: string): SavedGradient[] {
    return this.gradients.get(panelId) ?? [];
  }

  /** Whether the version menu may rename, lock, delete and reorder versions. See `presetsEditable`. */
  isPresetsEditable(panelId: string): boolean {
    return this.panels.get(panelId)?.presetsEditable ?? true;
  }

  /** Whether the version menu shows lock buttons: only on an editable menu. See `presetsLockable`. */
  isPresetsLockable(panelId: string): boolean {
    return this.isPresetsEditable(panelId) && (this.panels.get(panelId)?.presetsLockable ?? true);
  }

  getActivePresetId(panelId: string): string | null {
    return this.activePreset.get(panelId) ?? null;
  }

  /** What the panel's version UI calls a version (`presetWord`), else `fallback`. */
  getPresetWord(panelId: string, fallback: PresetWord = DEFAULT_PRESET_WORD): PresetWord {
    return this.panels.get(panelId)?.presetWord ?? fallback;
  }

  /** The save button's text the panel sets (`saveLabel`), if it sets one. */
  getSaveLabel(panelId: string): string | undefined {
    return this.panels.get(panelId)?.saveLabel;
  }

  /** Whether DialKit lists the base version with the saved ones. See `showBasePreset`. */
  showsBasePreset(panelId: string): boolean {
    return this.panels.get(panelId)?.showBasePreset ?? true;
  }

  /** Whether the panel draws its versions under labels of its own (`presetLabel`). */
  hasPresetLabel(panelId: string): boolean {
    return !!this.panels.get(panelId)?.presetLabel;
  }

  /** The label drawn for a saved version at `index` among the saved ones: its name, unless `presetLabel` gives another. */
  getPresetLabel(panelId: string, preset: Pick<Preset, 'id' | 'name'>, index: number): string {
    const label = this.panels.get(panelId)?.presetLabel;
    return label ? label({ id: preset.id, name: preset.name }, index) : preset.name;
  }

  /** The mark on a version's picture (`presetBadge`), or null. */
  getPresetBadge(panelId: string, presetId: string): string | null {
    return this.panels.get(panelId)?.presetBadge?.(presetId) || null;
  }

  /**
   * Draws the panel's versions again, for a host whose `presetLabel` or
   * `presetBadge` now returns something else. The versions do not change.
   */
  refreshPresetDisplay(panelId: string): void {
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
  confirmPresetSwitch(panelId: string, presetId: string | null): boolean | Promise<boolean> {
    const ask = this.panels.get(panelId)?.onBeforePresetSwitch;
    if (!ask || presetId === this.getActivePresetId(panelId)) return true;
    // "base" is the base version's key (BASE_VERSION in versions/thumbnails).
    return ask(presetId ?? 'base');
  }

  /**
   * Switches to a version (null for the base version) once
   * `confirmPresetSwitch` allows it. Resolves with whether it switched; with
   * no question to ask, it switches before returning.
   */
  switchPresetFromClick(panelId: string, presetId: string | null, load = () => this.selectPreset(panelId, presetId)): boolean | Promise<boolean> {
    const allowed = this.confirmPresetSwitch(panelId, presetId);
    if (allowed === true) { load(); return true; }
    if (allowed === false) return false;
    return allowed.then((ok) => { if (ok) load(); return ok; }, () => false);
  }

  /** Loads a saved version, or the base version for null. */
  selectPreset(panelId: string, presetId: string | null): void {
    if (presetId) this.loadPreset(panelId, presetId);
    else this.clearActivePreset(panelId);
  }

  /**
   * Renames a saved version from a field that showed its label: with a
   * `presetLabel`, a label left as it showed keeps the stored name.
   */
  renamePresetFromLabel(panelId: string, presetId: string, name: string): void {
    const presets = this.getPresets(panelId);
    const index = presets.findIndex((preset) => preset.id === presetId);
    if (index >= 0 && this.hasPresetLabel(panelId) && name.trim() === this.getPresetLabel(panelId, presets[index], index)) return;
    this.renamePreset(panelId, presetId, name);
  }

  clearActivePreset(panelId: string): void {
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
  getTransitionPresets(): TransitionPreset[] {
    return this.transitionPresets;
  }

  /** The built-in curves (Easing) or springs (Time and Physics) for a mode, each with a short description of how it moves. */
  getDefaultTransitionPresets(mode: TransitionMode): TransitionPresetOption[] {
    return defaultTransitionPresets(mode);
  }

  /** Saves a transition for its mode as "Custom N" and returns the new preset's id. */
  saveTransitionPreset(value: TransitionConfig, mode: TransitionMode): string {
    const presets = this.getTransitionPresets();
    const id = `transition-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    this.setTransitionPresets([...presets, { id, name: nextTransitionPresetName(presets, mode), mode, value: copyTransitionValue(value) }]);
    return id;
  }

  deleteTransitionPreset(id: string): void {
    this.setTransitionPresets(this.getTransitionPresets().filter(preset => preset.id !== id));
  }

  setTransitionHost(host: TransitionHost | null): void {
    this.transitionHost = host;
  }

  getTransitionHost(): TransitionHost | null {
    return this.transitionHost;
  }

  /**
   * What the control's save button runs. With a host, the host saves the
   * transition as "Custom N" and the list gains what it returns; a rejection
   * reaches the caller and changes nothing. Without one, it saves locally.
   * Resolves to the saved transition's id.
   */
  async requestSaveTransitionPreset(value: TransitionConfig, mode: TransitionMode): Promise<string> {
    const host = this.transitionHost;
    if (!host) return this.saveTransitionPreset(value, mode);
    const saved = await host.saveTransition({
      name: nextTransitionPresetName(this.getTransitionPresets(), mode),
      mode,
      value: copyTransitionValue(value),
    });
    // The host may have pushed its new list already.
    const presets = this.getTransitionPresets();
    if (isStoredTransitionPreset(saved) && !presets.some(preset => preset.id === saved.id)) {
      this.setTransitionPresets([...presets, { ...saved, value: copyTransitionValue(saved.value) }]);
    }
    return saved.id;
  }

  /** What the control's delete button runs: the host deletes first, then the list drops it. */
  async requestDeleteTransitionPreset(id: string): Promise<void> {
    await this.transitionHost?.deleteTransition(id);
    this.deleteTransitionPreset(id);
  }

  /**
   * Replaces every saved transition, for a host that keeps them elsewhere (a server, an account).
   * Entries without every value their mode edits are dropped. Listeners are notified, and the list
   * is written to every storage a persisted panel uses.
   */
  replaceTransitionPresets(presets: readonly TransitionPreset[]): void {
    this.setTransitionPresets(presets.filter(isStoredTransitionPreset).map(preset => ({ ...preset, value: copyTransitionValue(preset.value) })));
  }

  copyTransition(value: TransitionConfig, mode: TransitionMode): void {
    this.copiedTransition = { value: copyTransitionValue(value), mode };
    this.notifyTransitions();
  }

  /** A copy of the copied transition, so applying it never changes what was copied. */
  getCopiedTransition(): CopiedTransition | null {
    return this.copiedTransition && { value: copyTransitionValue(this.copiedTransition.value), mode: this.copiedTransition.mode };
  }

  clearCopiedTransition(): void {
    if (!this.copiedTransition) return;
    this.copiedTransition = null;
    this.notifyTransitions();
  }

  /** Notifies when saved transitions or the copied transition change. */
  subscribeTransitions(listener: Listener): () => void {
    this.transitionListeners.add(listener);
    return () => this.transitionListeners.delete(listener);
  }

  resolveShortcutTarget(key: string, modifier?: 'alt' | 'shift' | 'meta'): {
    panelId: string;
    path: string;
    control: ControlMeta;
  } | null {
    for (const panel of this.panels.values()) {
      for (const [path, shortcut] of Object.entries(panel.shortcuts)) {
        if (!shortcut.key) continue; // skip keyless shortcuts
        if (shortcut.key.toLowerCase() !== key.toLowerCase()) continue;
        const scMod = shortcut.modifier ?? undefined;
        if (scMod !== modifier) continue;

        const control = this.controlsByPanel.get(panel)?.get(path);
        if (control && this.isShown(panel, path)) {
          return { panelId: panel.id, path, control };
        }
      }
    }
    return null;
  }

  resolveScrollOnlyTargets(): Array<{
    panelId: string;
    path: string;
    control: ControlMeta;
    shortcut: ShortcutConfig;
  }> {
    const results: Array<{ panelId: string; path: string; control: ControlMeta; shortcut: ShortcutConfig }> = [];
    for (const panel of this.panels.values()) {
      for (const [path, shortcut] of Object.entries(panel.shortcuts)) {
        if ((shortcut.interaction ?? 'scroll') !== 'scroll-only') continue;
        const control = this.controlsByPanel.get(panel)?.get(path);
        if (control && this.isShown(panel, path)) {
          results.push({ panelId: panel.id, path, control, shortcut });
        }
      }
    }
    return results;
  }

  private configurePanelRetention(id: string, options: DialStorePanelOptions): void {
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

  private reconcileValues(
    defaultValues: Record<string, DialValue>,
    previousValues: Record<string, DialValue>,
    controlsByPath: Map<string, ControlMeta>
  ): Record<string, DialValue> {
    const nextValues: Record<string, DialValue> = {};

    for (const [path, defaultValue] of Object.entries(defaultValues)) {
      if (path.endsWith('.__mode')) {
        const transitionPath = path.slice(0, -'.__mode'.length);
        const transitionControl = controlsByPath.get(transitionPath);
        const mode = previousValues[path];
        nextValues[path] = transitionControl?.type === 'transition' && (mode === 'easing' || mode === 'simple' || mode === 'advanced')
          ? mode
          : defaultValue;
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

  private setPresets(panelId: string, presets: Preset[]): void {
    this.presets.set(panelId, presets);

    // Force re-render by creating new snapshot reference
    const panel = this.panels.get(panelId);
    if (panel) {
      this.snapshots.set(panelId, { ...panel.values });
    }
    this.persistPanel(panelId);
    this.notify(panelId);
  }

  private reconcilePresets(
    presets: Preset[],
    defaultValues: Record<string, DialValue>,
    controlsByPath: Map<string, ControlMeta>
  ): Preset[] {
    return presets.map((preset) => ({
      ...preset,
      values: this.reconcileValues(defaultValues, preset.values, controlsByPath),
    }));
  }

  private normalizePersistConfig(id: string, persist: DialKitPersistOptions | undefined): PersistConfig | null {
    if (!persist) return null;
    const options = typeof persist === 'object' ? persist : {};
    return {
      key: options.key ?? `dialkit:${id}`,
      storage: options.storage ?? 'localStorage',
      presets: options.presets ?? true,
    };
  }

  private loadPersistedPanel(id: string): PersistedPanelState | null {
    const config = this.persistConfigs.get(id);
    if (!config) return null;

    const storage = this.getStorage(config.storage);
    if (!storage) return null;

    try {
      const raw = storage.getItem(config.key);
      if (!raw) return null;
      const parsed: unknown = JSON.parse(raw);
      if (!isRecord(parsed) || parsed.version !== 1) return null;
      const values = isRecord(parsed.values) ? parsed.values as Record<string, DialValue> : undefined;
      const presets = config.presets && Array.isArray(parsed.presets)
        ? parsed.presets.filter((preset): preset is Preset =>
          isRecord(preset) && typeof preset.id === 'string' && typeof preset.name === 'string' && isRecord(preset.values))
        : [];
      const gradients = Array.isArray(parsed.gradients)
        ? parsed.gradients.filter((saved): saved is SavedGradient => isRecord(saved) && typeof saved.id === 'string' && isRecord(saved.gradient))
          .map(saved => ({ id: saved.id, gradient: normalizeGradient(saved.gradient) }))
        : undefined;
      return {
        version: 1,
        values,
        baseValues: config.presets && isRecord(parsed.baseValues) ? parsed.baseValues as Record<string, DialValue> : values,
        presets,
        activePresetId: presets.some(preset => preset.id === parsed.activePresetId) ? parsed.activePresetId as string : null,
        baseName: config.presets && typeof parsed.baseName === 'string' ? parsed.baseName : undefined,
        gradients,
      };
    } catch {
      return null;
    }
  }

  private persistPanel(id: string): void {
    const config = this.persistConfigs.get(id);
    if (!config) return;

    const storage = this.getStorage(config.storage);
    if (!storage) return;

    const values = this.snapshots.get(id) ?? this.panels.get(id)?.values;
    if (!values) return;

    const state: PersistedPanelState = { version: 1, values };
    if (config.presets) {
      state.baseValues = this.baseValues.get(id) ?? values;
      state.presets = this.presets.get(id) ?? [];
      state.activePresetId = this.activePreset.get(id) ?? null;
      const baseName = this.baseNames.get(id);
      if (baseName) state.baseName = baseName;
    }
    const gradients = this.gradients.get(id);
    if (gradients?.length) state.gradients = gradients;

    try {
      storage.setItem(config.key, JSON.stringify(state));
    } catch {
      // Ignore storage quota/security errors; DialKit should still work in-memory.
    }
  }

  private getStorage(kind: 'localStorage' | 'sessionStorage'): Storage | null {
    if (typeof globalThis === 'undefined' || !('window' in globalThis)) {
      return null;
    }

    try {
      return kind === 'sessionStorage'
        ? globalThis.window?.sessionStorage ?? null
        : globalThis.window?.localStorage ?? null;
    } catch {
      return null;
    }
  }

  private setTransitionPresets(presets: TransitionPreset[]): void {
    this.transitionPresets = presets;
    this.transitionStorageKinds().forEach(kind => this.persistTransitionPresets(kind));
    this.notifyTransitions();
  }

  /** Saved transitions follow panel persistence: they are stored wherever a panel persists its presets. */
  private transitionStorageKinds(): Set<PersistConfig['storage']> {
    const kinds = new Set<PersistConfig['storage']>();
    this.persistConfigs.forEach(config => { if (config.presets) kinds.add(config.storage); });
    return kinds;
  }

  /** Merges the transitions saved in a storage the first time a persisted panel uses it. */
  private loadTransitionPresets(kind: PersistConfig['storage']): void {
    if (this.transitionStorageLoaded.has(kind)) return;
    const storage = this.getStorage(kind);
    if (!storage) return;
    this.transitionStorageLoaded.add(kind);

    let stored: TransitionPreset[] = [];
    try {
      const parsed: unknown = JSON.parse(storage.getItem(TRANSITION_PRESETS_KEY) ?? 'null');
      if (isRecord(parsed) && parsed.version === 1 && Array.isArray(parsed.presets)) {
        stored = parsed.presets.filter(isStoredTransitionPreset);
      }
    } catch {
      // Malformed storage starts from the transitions already in memory.
    }

    const known = new Set(this.transitionPresets.map(preset => preset.id));
    const added: TransitionPreset[] = [];
    let renamed = false;
    stored.forEach(preset => {
      if (known.has(preset.id)) return;
      known.add(preset.id);
      // A name already used for the mode, such as a second "Custom 1", is numbered after the others.
      const presets = [...added, ...this.transitionPresets];
      const taken = presets.some(other => other.mode === preset.mode && other.name === preset.name);
      added.push(taken ? { ...preset, name: nextTransitionPresetName(presets, preset.mode) } : preset);
      renamed ||= taken;
    });
    if (added.length) {
      this.transitionPresets = [...added, ...this.transitionPresets];
      this.notifyTransitions();
    }
    // Transitions saved before this panel registered, and renamed ones, are kept in its storage too.
    if (renamed || added.length < this.transitionPresets.length) this.persistTransitionPresets(kind);
  }

  private persistTransitionPresets(kind: PersistConfig['storage']): void {
    try {
      this.getStorage(kind)?.setItem(TRANSITION_PRESETS_KEY, JSON.stringify({ version: 1, presets: this.transitionPresets }));
    } catch {
      // Ignore storage quota/security errors; saved transitions still work in-memory.
    }
  }

  private notifyTransitions(): void {
    this.transitionListeners.forEach(fn => fn());
  }

  /** Keeps the full tree aside and shows the controls whose rules hold. */
  private setVisibleControls(panel: PanelConfig, controls: ControlMeta[]): void {
    this.allControls.set(panel, controls);
    panel.controls = filterVisibleControls(controls, panel.values);
  }

  /** Re-applies visibility rules after a write. `getPanels()` snapshots are cached, so a changed tree refreshes them too. */
  private updateVisibility(panel: PanelConfig): void {
    const all = this.allControls.get(panel);
    if (!all) return;
    const controls = filterVisibleControls(all, panel.values);
    if (sameControls(controls, panel.controls)) return;
    panel.controls = controls;
    this.notifyGlobal();
  }

  /** Hidden controls ignore shortcuts. */
  private isShown(panel: PanelConfig, path: string): boolean {
    return !this.allControls.has(panel) || hasControlPath(panel.controls, path);
  }

  private notify(panelId: string): void {
    this.listeners.get(panelId)?.forEach(fn => fn());
  }

  private notifyGlobal(): void {
    this.panelsSnapshot = Array.from(this.panels.values());
    this.standardPanelsSnapshot = this.panelsSnapshot.filter((panel) => panel.kind !== 'timeline');
    this.timelinePanelsSnapshot = this.panelsSnapshot.filter((panel) => panel.kind === 'timeline');
    this.globalListeners.forEach(fn => fn());
  }

  /**
   * Parses through the panel's cache. The result is stored only after a
   * parse succeeds, so an invalid config still throws before the store
   * changes.
   */
  private parseCached(id: string, config: DialConfig, shortcuts?: Record<string, ShortcutConfig>): { key: string | undefined; parsed: ParsedConfig } {
    const key = parsedConfigKey(config, shortcuts);
    if (key === undefined) return { key, parsed: this.parseConfig(id, config, shortcuts) };
    let cache = this.parsedConfigs.get(id);
    const hit = cache?.get(key);
    if (cache && hit) {
      // Insert again, so the map's order tracks recency for the drop below.
      cache.delete(key);
      cache.set(key, hit);
      return { key, parsed: hit };
    }
    const parsed = this.parseConfig(id, config, shortcuts);
    if (!cache) {
      cache = new Map();
      this.parsedConfigs.set(id, cache);
    }
    cache.set(key, parsed);
    if (cache.size > PARSED_CONFIG_CACHE_LIMIT) {
      const oldest = cache.keys().next().value;
      if (oldest !== undefined) cache.delete(oldest);
    }
    return { key, parsed };
  }

  /** Compile controls, defaults, and the lookup index in one walk. */
  private parseConfig(panelId: string, config: DialConfig, shortcuts?: Record<string, ShortcutConfig>) {
    const defaultValues: Record<string, DialValue> = {};
    const modes: Record<string, DialValue> = {};
    const controlsByPath = new Map<string, ControlMeta>();
    const rules: [string, VisibleWhen][] = [];
    const visit = (config: DialConfig, prefix: string): ControlMeta[] => {
      const controls: ControlMeta[] = [];
      const hints = config._hints as Record<string, unknown> | undefined;
      // `_labels` names a child in place of its key's own words; the key stays its path.
      const labels = config._labels as Record<string, unknown> | undefined;

      for (const [key, rawValue] of Object.entries(config)) {
        if (isFolderMetaKey(key)) continue;
        const value = unwrapVisibility(rawValue);
        const path = prefix ? `${prefix}.${key}` : key;
        const ownLabel = labels?.[key];
        const label = typeof ownLabel === 'string' && ownLabel ? ownLabel : formatLabel(key);
        const shortcut = shortcuts?.[path];
        let control: ControlMeta | undefined;

        if (Array.isArray(value) && value.length <= 5 && typeof value[0] === 'number') {
          // Range tuple: [default, min, max, step?, unit?]
          control = {
            type: 'slider',
            path,
            label,
            min: value[1],
            max: value[2],
            step: value[3] ?? inferStep(value[1], value[2]),
            unit: value[4],
            shortcut,
          };
        } else if (typeof value === 'number') {
          // Single number - auto-infer range
          const { min, max, step } = this.inferRange(value);
          control = { type: 'slider', path, label, min, max, step, shortcut };
        } else if (typeof value === 'boolean') {
          control = { type: 'toggle', path, label, shortcut };
        } else if (isSpringConfigValue(value) || isEasingConfigValue(value)) {
          control = { type: 'transition', path, label, reset: true };
        } else if (isActionConfigValue(value)) {
          control = { type: 'action', path, label: value.label || label };
        } else if (isSelectConfigValue(value)) {
          control = value.multiple
            ? { type: 'select', path, label, options: value.options, display: value.display, multiple: true }
            : { type: 'select', path, label, options: value.options, display: value.display, hideLabel: value.hideLabel, ...(value.add ? { add: value.add } : {}) };
          if (!value.multiple && value.tilesReversedWhen) {
            control.tilesReversed = { when: value.tilesReversedWhen, options: value.options.map(reverseTiles) };
            rules.push([path, value.tilesReversedWhen]);
          }
        } else if (isColorConfigValue(value)) {
          control = { type: 'color', path, label };
        } else if (isImageConfigValue(value)) {
          control = { type: 'image', path, label, options: value.options };
        } else if (isTextConfigValue(value)) {
          control = { type: 'text', path, label, placeholder: value.placeholder };
        } else if (isPadConfigValue(value)) {
          control = { type: 'pad', path, label, pad: value };
        } else if (isLayersConfigValue(value)) {
          control = { type: 'layers', path, label, layers: { ...value, default: normalizeLayersValue(value.default) } };
        } else if (isPicturesConfigValue(value)) {
          control = { type: 'pictures', path, label, pictures: { ...value, families: normalizePictureFamilies(value.families), default: normalizePicturesValue(value.default) } };
        } else if (isAnchorConfigValue(value)) {
          control = { type: 'anchor', path, label, anchor: value };
        } else if (isBackgroundConfigValue(value)) {
          control = { type: 'background', path, label, background: value, reset: true };
        } else if (typeof value === 'string') {
          // Auto-detect: hex color vs text
          if (parseColor(value) && value !== 'transparent') {
            control = { type: 'color', path, label };
          } else {
            control = { type: 'text', path, label };
          }
        } else if (typeof value === 'object' && value !== null) {
          // Nested object becomes a folder
          const folderConfig = value as DialConfig;
          const defaultOpen = '_collapsed' in folderConfig ? !(folderConfig._collapsed as boolean) : true;
          const children = visit(folderConfig, path);
          control = {
            type: 'folder',
            path,
            label,
            defaultOpen,
            reset: folderConfig._reset === true,
            children,
            ...(folderConfig._dice === false && { dice: false }),
          };
          const padGroup = padGroupConfigOf(folderConfig._pad);
          if (padGroup) {
            if (children.filter(child => child.type === 'slider').length >= 2) {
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
          const trackball: TrackballConfig | undefined = fieldsConfigOf(folderConfig._trackball);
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
        const hint = hints?.[key];
        if (typeof hint === 'string' && hint) control.hint = hint;
        controls.push(control);
        controlsByPath.set(path, control);
        if (control.type === 'folder') continue;
        defaultValues[path] = configDefaultValue(value);
        if (isEasingConfigValue(value)) {
          modes[`${path}.__mode`] = 'easing';
        } else if (isSpringConfigValue(value)) {
          const hasPhysics = value.stiffness !== undefined || value.damping !== undefined || value.mass !== undefined;
          const hasTime = value.visualDuration !== undefined || value.bounce !== undefined;
          modes[`${path}.__mode`] = hasPhysics && !hasTime ? 'advanced' : 'simple';
        }
      }

      return controls;
    };
    const controls = visit(config, '');
    Object.assign(defaultValues, modes);
    // The values each reset button restores: everything inside a `_reset`
    // folder, nested folders included, or a control's own value. Transition
    // modes are included either way.
    const resetKeys = new Map<string, string[]>();
    for (const control of controlsByPath.values()) {
      if (!control.reset) continue;
      const prefix = `${control.path}.`;
      resetKeys.set(control.path, Object.keys(defaultValues).filter((key) => key === control.path || key.startsWith(prefix)));
    }
    // Checked once per registration rather than on every write.
    for (const [path, rule] of rules) {
      if (!(rule.field in defaultValues)) {
        console.warn(`[dialkit] "${path}" in panel "${panelId}" depends on "${rule.field}", which is not a control in that panel.`);
      }
    }
    return { controls, defaultValues, controlsByPath, resetKeys, conditional: rules.length > 0 };
  }

  private inferRange(value: number): { min: number; max: number; step: number } {
    // Infer reasonable range based on value
    if (value >= 0 && value <= 1) {
      return { min: 0, max: 1, step: 0.01 };
    } else if (value >= 0 && value <= 10) {
      return { min: 0, max: value * 3 || 10, step: 0.1 };
    } else if (value >= 0 && value <= 100) {
      return { min: 0, max: value * 3 || 100, step: 1 };
    } else if (value >= 0) {
      return { min: 0, max: value * 3 || 1000, step: 10 };
    } else {
      return { min: value * 3, max: -value * 3, step: 1 };
    }
  }

  private normalizePreservedValue(
    existingValue: DialValue | undefined,
    defaultValue: DialValue,
    control: ControlMeta | undefined
  ): DialValue {
    if (existingValue === undefined || !control) {
      return defaultValue;
    }

    switch (control.type) {
      case 'slider': {
        if (typeof existingValue !== 'number' || !Number.isFinite(existingValue) || typeof defaultValue !== 'number') {
          return defaultValue;
        }

        const min = control.min ?? Number.NEGATIVE_INFINITY;
        const max = control.max ?? Number.POSITIVE_INFINITY;
        const clamped = Math.min(max, Math.max(min, existingValue));

        if (typeof control.step !== 'number' || control.step <= 0) {
          return clamped;
        }

        return roundValue(clamped, control.step, min, max);
      }
      case 'toggle':
        return typeof existingValue === 'boolean' ? existingValue : defaultValue;
      case 'pad':
        return normalizePadValue(existingValue, control.pad);
      case 'anchor':
        return normalizeAnchorValue(existingValue, control.anchor);
      case 'layers':
        // The app owns the rows: a valid stored value is kept, else the default.
        return normalizeLayersValue(existingValue, control.layers?.default);
      case 'pictures': {
        // The app owns the selection: a stored id kept while a tile still has it, and no selection kept as none.
        if (existingValue === null) return null;
        const id = normalizePicturesValue(existingValue);
        return id !== null && control.pictures?.families.some(family => family.items.some(item => item.id === id)) ? id : defaultValue;
      }
      case 'background':
        return normalizeBackgroundValue(existingValue, defaultValue as BackgroundValue);
      case 'select': {
        // The app owns which ids are valid: options may arrive after the
        // value, and dropping ids here would erase a saved choice.
        if (control.multiple) {
          return Array.isArray(existingValue) && existingValue.every(item => typeof item === 'string') ? existingValue : defaultValue;
        }
        if (typeof existingValue !== 'string') {
          return defaultValue;
        }

        const options = control.options ?? [];
        const validValues = new Set(options.map((option) => (typeof option === 'string' ? option : option.value)));
        return validValues.has(existingValue) ? existingValue : defaultValue;
      }
      case 'color':
      case 'image':
      case 'text':
        return typeof existingValue === 'string' ? existingValue : defaultValue;
      case 'transition':
        // Any valid transition is kept, whatever its type. The type is the
        // user's choice: matching the kept value against the default's type
        // would undo every switch to another type on the next registration,
        // and a panel registers again on ordinary renders.
        return isSpringConfigValue(existingValue) || isEasingConfigValue(existingValue)
          ? existingValue
          : defaultValue;
      case 'action':
        return defaultValue;
      default:
        return defaultValue;
    }
  }
}

function now(): number {
  return typeof performance === 'undefined' ? Date.now() : performance.now();
}

function reverseTiles(option: SelectOption): SelectOption {
  return typeof option === 'string' || !option.tiles ? option : { ...option, tiles: option.tiles.map(at => 1 - at) };
}

function isVisible(rule: VisibleWhen | undefined, values: Record<string, DialValue>): boolean {
  if (!rule) return true;
  const value = values[rule.field];
  const matches = (targets: VisibleWhenValue | VisibleWhenValue[]) =>
    (Array.isArray(targets) ? targets : [targets]).some(target => target === value);
  return rule.is !== undefined ? matches(rule.is) : !matches(rule.not);
}

/** Drops controls whose rule fails, and folders left with nothing to show. A select whose `tilesReversed` rule holds shows those options. */
function filterVisibleControls(controls: ControlMeta[], values: Record<string, DialValue>): ControlMeta[] {
  const visible: ControlMeta[] = [];
  for (const control of controls) {
    if (!isVisible(control.visibleWhen, values)) continue;
    const children = control.type === 'folder' ? control.children ?? [] : [];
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

function hasControlPath(controls: ControlMeta[], path: string): boolean {
  return controls.some(control => control.path === path || hasControlPath(control.children ?? [], path));
}

function sameControls(a: ControlMeta[], b: ControlMeta[]): boolean {
  return a.length === b.length && a.every((control, index) =>
    control.path === b[index].path && control.options === b[index].options && sameControls(control.children ?? [], b[index].children ?? []));
}

// Singleton instance
export const DialStore = /* @__PURE__ */ new DialStoreClass();

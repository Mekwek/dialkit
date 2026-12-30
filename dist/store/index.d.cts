/** The same [default, min, max, step?] notation used by sliders. */
type DialPadAxis = [number, number, number, number?];
type DialPadValue = {
    x: number;
    y: number;
};
type DialPadConfig = {
    type: 'pad';
    /** Defaults to [0, -1, 1, 0.01]. */
    x?: DialPadAxis;
    /** Positive Y points upward. Defaults to [0, -1, 1, 0.01]. */
    y?: DialPadAxis;
    labels?: {
        x?: string;
        y?: string;
    };
    /**
     * How a value maps to the square. `'linear'` spreads the range evenly.
     * `'centered'` puts each axis's default in the middle: min to default fills
     * one half, default to max the other. Defaults to `'linear'`.
     */
    mapping?: 'linear' | 'centered';
    /** Hides the label box; the fields fill the row, and the label still names the pad. */
    hideLabel?: boolean;
    /** Drag an axis label left or right to change its value. */
    dragLabels?: boolean;
};

type AnchorValue = {
    x: 'left' | 'center' | 'right';
    y: 'top' | 'center' | 'bottom';
};
type AnchorConfig = {
    type: 'anchor';
    /**
     * Omitted axes default to 'center'. `null` starts with no cell picked: the
     * grid highlights none, and a click on any cell picks it.
     */
    default?: Partial<AnchorValue> | null;
};

/**
 * The layer list control's value: the rows, top first, and the selected row.
 *
 * The app owns the layers. It writes the whole value (labels follow the
 * layers' own text), and the control writes back a new value for the three
 * things a user changes in place: the selection, a row's eye and the order.
 * Adding, duplicating and deleting create or remove layers, so the control
 * sends them as actions instead (`layerAction`), and the app writes the new
 * value.
 */
type LayerItem = {
    /** The layer's id: it stays with the row through reordering. */
    id: string;
    /** The row's name. */
    label: string;
    /** Hidden with its eye: the row shows its eye crossed out, and dims. */
    hidden?: boolean;
    /**
     * Not on the canvas right now for another reason the app knows (outside
     * its timing, for example), given as that reason. The row stays normal:
     * only its eye is less bright than on a row whose layer is on the canvas,
     * and the row's hint gives the reason.
     */
    offCanvas?: string;
};
type LayersValue = {
    items: LayerItem[];
    selected: string | null;
};
type LayersConfig = {
    type: 'layers';
    default?: LayersValue;
    /** The add button's text. Default "+ Add". */
    addLabel?: string;
    /** Turns the add button off; its text should say why. */
    addDisabled?: boolean;
    /** The text shown in place of the list when it has no rows. */
    empty?: string;
};
type LayerActionKind = 'add' | 'duplicate' | 'delete';

/**
 * The pictures control: rows of families that open like an accordion, each
 * showing its child presets as a grid of picture tiles.
 *
 * The app owns the presets. The control's value is the id of the selected
 * tile, and the control never changes it on its own: a click on a tile sends
 * `pictureAction(path, id)`, the app switches to that preset, then writes the
 * new value. The pictures themselves are the app's too: DialKit gives each
 * tile's picture box to the picture host (`setPictureHost`) and draws nothing
 * in it but a placeholder.
 */
type PictureItem = {
    /** The preset's id: the value while this tile is selected. Unique across every family. */
    id: string;
    /** The text under the tile's picture. */
    label: string;
    /** A short sentence about the preset, shown while the hint key is held. */
    hint?: string;
};
/** A button under a family's tiles. A click sends the same action as a tile, with the button's id. */
type PictureButton = {
    /** Unique across every tile and button. */
    id: string;
    label: string;
    /** A short sentence about the button, shown while the hint key is held. */
    hint?: string;
};
type PictureFamily = {
    id: string;
    /** The family row's text. */
    label: string;
    items: PictureItem[];
    /** A short sentence about the family, shown on its row while the hint key is held. */
    hint?: string;
    /** The text shown in place of the tiles while the family has none. */
    empty?: string;
    button?: PictureButton;
};
type PicturesConfig = {
    type: 'pictures';
    families: PictureFamily[];
    /** The selected tile's id before the app writes one. Default `null`, no tile selected. */
    default?: string | null;
};
/** The selected tile's id, or `null` when no tile is selected. */
type PicturesValue = string | null;

/** A named value a transition control can apply in one mode. */
interface TransitionPresetOption {
    name: string;
    /** A short description of how it moves; saved presets have none. */
    description?: string;
    value: TransitionConfig;
}

/**
 * What the angles turn. `view` is a camera that moves around the scene, as
 * {@link TrackballPose} says. `object` is a thing that turns in front of a
 * still camera: `tilt`, `turn` and `roll` are its X, Y and Z rotations,
 * applied in the Euler order XYZ, so `roll` spins it around its own front.
 */
type TrackballTurns = 'view' | 'object';

type BackgroundMode = 'solid' | 'gradient' | 'media';
type GradientShape = 'linear' | 'radial' | 'angular' | 'diamond';
type GradientStop = {
    /** Position along the gradient, 0–100. */
    at: number;
    /** Any CSS color the color control accepts, opacity included. */
    color: string;
};
/** A point as a fraction of the box: x 0 is the left edge, y 0 the top edge. */
type GradientPoint = {
    x: number;
    y: number;
};
/**
 * A linear gradient runs from `start` to `end`. The other shapes are centred
 * on `start`; `end` sets the main radius and its direction, and `width` the
 * radius across it.
 */
type GradientHandles = {
    start: GradientPoint;
    end: GradientPoint;
    width: GradientPoint;
};
type BackgroundGradient = {
    shape: GradientShape;
    handles: GradientHandles;
    /** 2–8 stops, sorted by position. */
    stops: GradientStop[];
};
type BackgroundMedia = {
    /** Any URL the browser can show, including data URLs. */
    src: string;
    kind: 'image' | 'video';
};
type BackgroundMediaFit = 'fill' | 'fit' | 'stretch' | 'tile';
type BackgroundMediaRatio = '16:9' | '4:3' | '1:1' | '4:5' | '3:4' | '9:16' | 'source';
type BackgroundMediaDisplay = {
    /** Fill covers the box, Fit shows all of the media, Stretch ignores its shape, Tile repeats it. */
    fit: BackgroundMediaFit;
    /** The shape the media is cropped to; 'source' keeps its own. */
    ratio: BackgroundMediaRatio;
    /** 1–3. */
    zoom: number;
    /** One tile's height as a share of the box's height, 0.05–1. */
    tileSize: number;
    /** The part of the media that stays in view when it is cropped. */
    position: {
        x: 'left' | 'center' | 'right';
        y: 'top' | 'center' | 'bottom';
    };
};
type BackgroundValue = {
    mode: BackgroundMode;
    color: string;
    gradient: BackgroundGradient;
    media: BackgroundMedia | null;
    /** Kept when the media is replaced or removed. */
    mediaDisplay: BackgroundMediaDisplay;
};
/** A value with any field left out; missing fields keep their current value or the default. */
type BackgroundValueUpdate = {
    mode?: BackgroundMode;
    color?: string;
    gradient?: Partial<BackgroundGradient>;
    media?: BackgroundMedia | null;
    mediaDisplay?: Partial<BackgroundMediaDisplay>;
};
type BackgroundConfig = {
    type: 'background';
    default?: BackgroundValueUpdate;
    /** Stores a dropped or picked file and returns its URL. Without it, files up to 10 MB are read as data URLs. */
    upload?: (file: File) => Promise<string>;
};
type SavedGradient = {
    id: string;
    gradient: BackgroundGradient;
};

type SpringConfig = {
    type: 'spring';
    stiffness?: number;
    damping?: number;
    mass?: number;
    visualDuration?: number;
    bounce?: number;
};
type EasingConfig = {
    type: 'easing';
    duration: number;
    ease: [number, number, number, number];
};
type TransitionConfig = SpringConfig | EasingConfig;
type ActionConfig = {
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
type SelectOption = string | {
    value: string;
    label: string;
    icon?: string | string[];
    iconSize?: 16 | 24;
    tiles?: number[];
    /** Multiple select with `display: 'rows'`: the row the option is listed in. */
    group?: string;
};
type SingleSelectConfig = {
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
type MultiSelectConfig = {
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
type SelectConfig = SingleSelectConfig | MultiSelectConfig;
type SelectAddConfig = {
    label: string;
    hint?: string;
};
type ColorConfig = {
    type: 'color';
    default?: string;
};
type ImageOption = string | {
    value: string;
    label: string;
};
type ImageConfig = {
    type: 'image';
    /** Image URLs, optionally paired with display labels. */
    options?: ImageOption[];
    /** Defaults to the first option, or an empty string for upload-only controls. */
    default?: string;
};
type TextConfig = {
    type: 'text';
    default?: string;
    placeholder?: string;
};
type DialValue = number | boolean | string | string[] | SpringConfig | EasingConfig | ActionConfig | SelectConfig | ColorConfig | ImageConfig | TextConfig | DialPadConfig | DialPadValue | BackgroundConfig | BackgroundValue | AnchorConfig | AnchorValue | LayersConfig | LayersValue | PicturesConfig | null;
/**
 * Folder keys that configure the folder instead of adding a control:
 * `_collapsed`, `_fields`, `_reset`, `_hints` (a sentence per child key),
 * `_labels` (the text a child's row shows in place of its key's own words),
 * `_row` and `_inlineLabels` (see {@link RowConfig}), `_pad` (see
 * {@link PadGroupConfig}), `_trackball` (see {@link TrackballConfig}), and
 * `_dice` (`false` keeps the folder out of the dice, see `Section`).
 */
declare const FOLDER_META_KEYS: readonly ["_collapsed", "_fields", "_reset", "_hints", "_labels", "_row", "_inlineLabels", "_pad", "_trackball", "_dice"];
/**
 * A row: set `_row: true` on a folder with two controls. The folder shows
 * no header; its two controls sit side by side, each with its label above
 * it, like Weight and Size in a type tool. Each value keeps its own path.
 */
type RowConfig = Record<string, never>;
/**
 * The names a row's controls show when its labels sit inside the controls
 * (`--dial-row-label-style: 2`): set `_inlineLabels` on the `_row` folder,
 * from a child key to a shorter name, or `''` to show only the value. The
 * title above each control keeps the full name.
 */
type InlineLabelsConfig = Record<string, string>;
/**
 * A pad group: set `_pad: true` (or these options) on a folder whose first
 * two number children are a pair. The folder shows as one pad: X drives the
 * first value, Y the second, and each value keeps its own path.
 */
type PadGroupConfig = Pick<DialPadConfig, 'labels' | 'mapping' | 'hideLabel' | 'dragLabels'>;
/**
 * A field row: `_fields: true`, or these options. See {@link ControlMeta.fields}.
 */
type FieldsConfig = {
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
type TrackballConfig = FieldsConfig & {
    /**
     * What the angles turn. `view`, the default, is a camera that moves around
     * the scene. `object` is a thing that turns in front of the camera: turn,
     * tilt and roll are its Y, X and Z rotations, in the Euler order XYZ.
     */
    turns?: TrackballTurns;
};
type FolderMetaKey = (typeof FOLDER_META_KEYS)[number];
/**
 * A slider: `[default, min, max, step?, unit?]`. The unit shows after the
 * value: `[12, -180, 180, 1, '°']` shows "12°".
 */
type RangeConfig = [number, number, number, number?, string?];
/** A multiple select's `string[]` is a value, never a config entry. */
type DialConfigValue = Exclude<DialValue, string[]>;
type DialConfig = {
    [key: string]: DialConfigValue | [number, number, number, number?, string?] | DialConfig | ControlWithVisibility;
};
type VisibleWhenValue = string | number | boolean;
/** Shows a control only while another control in the same panel has (`is`) or lacks (`not`) one of the given values. */
type VisibleWhen = {
    /** Path of the watched control, dot-separated inside folders (`'style.outline'`). */
    field: string;
} & ({
    is: VisibleWhenValue | VisibleWhenValue[];
    not?: never;
} | {
    not: VisibleWhenValue | VisibleWhenValue[];
    is?: never;
});
type ControlWithVisibility<T = DialConfigValue | [number, number, number, number?, string?] | DialConfig> = {
    value: T;
    visibleWhen: VisibleWhen;
};
/** Shows `control` (any control or folder) only while `rule` holds. Hidden controls keep their values. */
declare function withVisibility<T extends DialValue | [number, number, number, number?, string?] | DialConfig>(control: T, rule: VisibleWhen): ControlWithVisibility<T>;
/** The control inside a {@link withVisibility} wrapper; any other value as is. */
declare function unwrapVisibility(value: DialConfig[string]): DialConfig[string];
/** An anchor's value: a cell, or `null` (no cell picked) when its default is `null`. */
type AnchorConfigValue<C> = C extends {
    default: null;
} ? AnchorValue | null : AnchorValue;
type ResolvedValues<T extends DialConfig> = {
    [K in keyof T as K extends FolderMetaKey ? never : K]: T[K] extends ControlWithVisibility<infer U extends DialConfig[string]> ? ResolvedValues<{
        value: U;
    }>['value'] : T[K] extends [number, number, number, number?, string?] ? number : T[K] extends SpringConfig ? TransitionConfig : T[K] extends EasingConfig ? TransitionConfig : T[K] extends MultiSelectConfig ? string[] : T[K] extends SelectConfig ? string : T[K] extends ColorConfig | ImageConfig ? string : T[K] extends TextConfig ? string : T[K] extends DialPadConfig ? DialPadValue : T[K] extends BackgroundConfig ? BackgroundValue : T[K] extends AnchorConfig ? AnchorConfigValue<T[K]> : T[K] extends LayersConfig ? LayersValue : T[K] extends PicturesConfig ? PicturesValue : T[K] extends DialConfig ? ResolvedValues<T[K]> : T[K];
};
type DialKitValueUpdates<T extends DialConfig> = {
    [K in keyof T as K extends FolderMetaKey ? never : K]?: T[K] extends ControlWithVisibility<infer U extends DialConfig[string]> ? DialKitValueUpdates<{
        value: U;
    }>['value'] : T[K] extends [number, number, number, number?, string?] ? number : T[K] extends SpringConfig | EasingConfig ? TransitionConfig : T[K] extends ActionConfig ? never : T[K] extends MultiSelectConfig ? string[] : T[K] extends SelectConfig | ColorConfig | ImageConfig | TextConfig ? string : T[K] extends DialPadConfig ? DialPadValue : T[K] extends BackgroundConfig ? BackgroundValueUpdate : T[K] extends AnchorConfig ? AnchorConfigValue<T[K]> : T[K] extends LayersConfig ? LayersValue : T[K] extends PicturesConfig ? PicturesValue : T[K] extends DialConfig ? DialKitValueUpdates<T[K]> : T[K];
};
type ShortcutMode = 'fine' | 'normal' | 'coarse';
type ShortcutInteraction = 'scroll' | 'drag' | 'move' | 'scroll-only';
type ShortcutConfig = {
    key?: string;
    modifier?: 'alt' | 'shift' | 'meta';
    mode?: ShortcutMode;
    interaction?: ShortcutInteraction;
};
type ControlMeta = {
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
    tilesReversed?: {
        when: VisibleWhen;
        options: SelectOption[];
    };
    placeholder?: string;
    pad?: DialPadConfig;
    anchor?: AnchorConfig;
    background?: BackgroundConfig;
    /** Layers only: the config, with its default made valid. Its add, duplicate and delete send `layerAction` paths. */
    layers?: LayersConfig & {
        default: LayersValue;
    };
    /** Pictures only: the config, with its families and default made valid. A tile click sends a `pictureAction` path. */
    pictures?: PicturesConfig & {
        families: PictureFamily[];
        default: PicturesValue;
    };
    shortcut?: ShortcutConfig;
    visibleWhen?: VisibleWhen;
    /** A short sentence about the control, from its folder's `_hints`. */
    hint?: string;
};
/** How a panel's top-level folders open. See `PanelConfig.folderMode`. */
type FolderMode = 'independent' | 'accordion';
/** What a panel's version UI calls a saved version. */
type PresetWord = {
    singular: string;
    plural: string;
};
/** The word DialKit's version UI uses without `presetWord`. */
declare const DEFAULT_PRESET_WORD: PresetWord;
/** How DialKit draws a panel's versions, and what a click on one asks first. */
type PresetOptions = {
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
    presetLabel?: (preset: {
        id: string;
        name: string;
    }, index: number) => string;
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
type PanelConfig = {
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
type WriteSource = 'user' | 'host';
type WriteOptions = {
    /** Defaults to `'host'`: a write that names no source is the app's own. */
    source?: WriteSource;
};
/** One user write, as `subscribeUserChanges` hears it. */
type UserChange = {
    panelId: string;
    /** The values the write changed, by path (a transition's `.__mode` included). */
    changes: Record<string, DialValue>;
    /** The panel's active preset when the write was made: the look the edit
     *  belongs to, even if a listener runs after a switch. Null for the base. */
    activePresetId: string | null;
};
type UserChangeListener = (change: UserChange) => void;
type Preset = {
    id: string;
    name: string;
    values: Record<string, DialValue>;
    locked?: boolean;
};
type TransitionMode = 'easing' | 'simple' | 'advanced';
/** A curve or spring the user saved, shared by every transition control. */
type TransitionPreset = {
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
type TransitionHost = {
    /** Saves a transition and resolves to it as stored, with the host's id. */
    saveTransition: (preset: Omit<TransitionPreset, 'id'>) => Promise<TransitionPreset>;
    deleteTransition: (id: string) => Promise<void>;
};
/** The transition a transition control copied, with the mode it was in. */
type CopiedTransition = {
    value: TransitionConfig;
    mode: TransitionMode;
};
type DialKitPersistOptions = boolean | {
    key?: string;
    storage?: 'localStorage' | 'sessionStorage';
    presets?: boolean;
};
type DialStorePanelOptions = {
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
declare function resolveDialValues<T extends DialConfig>(config: T, flatValues: Record<string, DialValue>): ResolvedValues<T>;
declare function flattenDialValueUpdates<T extends DialConfig>(config: T, updates: DialKitValueUpdates<T>): Record<string, DialValue>;
/** Folder metadata such as `_collapsed` configures the folder and is not a value. */
declare function isFolderMetaKey(key: string): boolean;
declare function isLeafConfigValue(value: unknown): boolean;
declare function isSpringConfigValue(value: unknown): value is SpringConfig;
declare function isEasingConfigValue(value: unknown): value is EasingConfig;
declare function isHexColor(value: string): boolean;
/** camelCase → Title Case, the label rule used everywhere a key becomes UI text. */
declare function formatLabel(key: string): string;
/** Default slider step for a numeric range. */
declare function inferStep(min: number, max: number): number;
declare class DialStoreClass {
    private panelOpenListeners;
    private panelOpenStates;
    /** The nested folders opened or closed by hand, by panel and path. A folder
     *  unmounts when its parent closes, so its state lives here. */
    private folderOpenStates;
    private panels;
    private lockedPaths;
    /** Per panel, what a double click puts back at each path a person edited. See getStartValue. */
    private startValues;
    private controlsByPanel;
    private resetKeysByPanel;
    private allControls;
    private panelsSnapshot;
    private standardPanelsSnapshot;
    private timelinePanelsSnapshot;
    private listeners;
    private globalListeners;
    /** Names of the panels a timeline clip popover shows. See setPanelInPopover. */
    private panelsInPopover;
    private snapshots;
    private actionListeners;
    private resetListeners;
    /** User-write listeners by panel id, and `'*'` for every panel. */
    private userListeners;
    private presets;
    private activePreset;
    private gradients;
    private baseValues;
    private baseNames;
    private defaultValues;
    /** Host values a reset returns to, over the defaults. See setResetValues. */
    private hostResetValues;
    /** How many resets ran: a slider that sees it change springs to its new value instead of jumping. */
    private resetCount;
    private lastResetAt;
    private registrationCounts;
    private retainedPanels;
    private persistConfigs;
    private transitionPresets;
    private transitionHost;
    private transitionStorageLoaded;
    private copiedTransition;
    private transitionListeners;
    /**
     * Parsed configs per panel id, by `parsedConfigKey`. A host that swaps
     * between a few configs (layout presets) registers the same shapes again
     * and again; a parsed tree is never changed after its parse, so it can be
     * shared.
     */
    private parsedConfigs;
    /** The cache key of the config each registered panel holds. */
    private panelConfigKeys;
    registerPanel(id: string, name: string, config: DialConfig, shortcuts?: Record<string, ShortcutConfig>, options?: DialStorePanelOptions): void;
    updatePanel(id: string, name: string, config: DialConfig, shortcuts?: Record<string, ShortcutConfig>, options?: DialStorePanelOptions): void;
    unregisterPanel(id: string): void;
    /** Undefined delegates the initial state to DialRoot.defaultOpen. */
    getPanelOpen(panelId: string): boolean | undefined;
    isPanelOpen(panelId: string): boolean;
    togglePanelOpen(panelId: string): void;
    /** Whether a nested folder starts open: as it was left, or `fallback`. */
    isFolderOpen(panelId: string, path: string, fallback: boolean): boolean;
    /** Keeps a nested folder's state for when the folder shows again. */
    rememberFolder(panelId: string, path: string, open: boolean): void;
    /** Applies a host component's own default; no-op once the panel has state. */
    initPanelOpen(panelId: string, open: boolean): void;
    /** Observe open requests so a containing toolkit can reveal its requested panel. */
    subscribePanelOpen(listener: (panelId: string, open: boolean) => void): () => void;
    setPanelOpen(panelId: string, open: boolean): void;
    updateValue(panelId: string, path: string, value: DialValue, options?: WriteOptions): void;
    /**
     * Writes values into a panel. A user write (`{ source: 'user' }`, what
     * every DialKit control passes) is also saved into the active preset, or
     * the base values, persisted, and heard by `subscribeUserChanges`. A host
     * write, the default, only changes the panel and notifies. A user write
     * leaves a locked control as it is (see `setLocked`).
     */
    updateValues(panelId: string, updates: Record<string, DialValue>, options?: WriteOptions): void;
    /**
     * Hear every user write to a panel, or to any panel with `'*'`: an edit a
     * person made through a control, never the app's own writes. The listener
     * runs after the panel's `subscribe` listeners, with the changed values and
     * the preset that was active when the edit was made.
     */
    subscribeUserChanges(panelId: string, listener: UserChangeListener): () => void;
    private notifyUserChange;
    /**
     * Puts every value back to its default, clears the base values and the
     * active preset. With `{ source: 'user' }` (a reset a person asked for),
     * `subscribeUserChanges` hears the values it changed.
     */
    resetValues(panelId: string, options?: WriteOptions): void;
    /**
     * Restore the defaults behind a folder's reset button: every value inside a
     * `_reset` folder, nested folders included, or a spring, transition or
     * background's own value. Saves like any other edit.
     *
     * Reset listeners (see `subscribeResets`) hear the folder's path first,
     * before any value changes, so a host can start its own motion from the
     * values the reset is about to replace.
     */
    resetFolder(panelId: string, path: string, options?: WriteOptions): void;
    /** True when a value that `resetFolder` restores differs from its reset value, so the reset button shows. */
    isFolderChanged(panelId: string, path: string): boolean;
    /**
     * Put the given paths back to their reset values (see `setResetValues`),
     * for a host that draws rows from several folders or panels. A path with
     * no reset value is left as it is. With `folder`, reset listeners hear
     * that folder's path first, as they do for `resetFolder`.
     */
    resetPaths(panelId: string, paths: string[], options?: {
        folder?: string;
    } & WriteOptions): void;
    /** True when a value at one of the paths differs from its reset value. */
    hasChanges(panelId: string, paths: string[]): boolean;
    /** True when a reset would change one of the paths. A locked one stays. */
    private differs;
    /**
     * Locks or unlocks controls. A locked control keeps its value through every
     * edit made in the panel, a reset and the dice. The host's own writes and a
     * version switch still change it. Locks last while the panel is registered.
     */
    setLocked(panelId: string, paths: string[], locked: boolean): void;
    /** Whether the control at `path` is locked. A transition's mode follows its value. */
    isLocked(panelId: string, path: string): boolean;
    /**
     * The values a reset returns to, by path, when they are not the config's
     * defaults: for example when the host passes saved values as defaults, so
     * a panel opens on them, but a reset goes back to its own defaults. Each
     * call replaces the last. Once set, `resetFolder` and `isFolderChanged`
     * use only these paths: a path left out is one no reset returns to a
     * default. List `<path>.__mode` to reset a transition's mode too.
     */
    setResetValues(panelId: string, values: Record<string, DialValue>): void;
    /** The value each path resets to: the values from `setResetValues`, else the defaults. */
    getResetValues(panelId: string): Record<string, DialValue>;
    /** The value a reset puts at `path`, or undefined when no reset changes it. */
    getResetValue(panelId: string, path: string): DialValue | undefined;
    /**
     * The value a double click on a slider puts back: its reset value. A control
     * with none (see `setResetValues`) goes back to its starting value, the last
     * one that did not come from a person's edit. An app can pass its saved values
     * as the config's defaults, so the default of an edited control is the one
     * from before the edit.
     */
    getStartValue(panelId: string, path: string): DialValue | undefined;
    /** Called before a write: a person's first edit keeps the start, the app's own write makes a new one. */
    private trackStart;
    /** A default that changes to anything but the value shown is a new one, not a saved edit. It may leave out a field, as a timeline keeps a curve's length apart. */
    private dropOldStarts;
    /**
     * Counts the resets so far. A value that changes right after a new count
     * came from a reset, so a control can animate it; other outside changes,
     * like timeline playback, keep following the value at once.
     */
    getResetCount(): number;
    /** When the last reset ran, in `performance.now()` time. */
    getLastResetAt(): number;
    private resetTargets;
    /** Writes the reset value of each listed path that has one, and counts the reset. */
    private writeResetValues;
    updateSpringMode(panelId: string, path: string, mode: 'simple' | 'advanced'): void;
    getSpringMode(panelId: string, path: string): 'simple' | 'advanced';
    updateTransitionMode(panelId: string, path: string, mode: TransitionMode): void;
    getTransitionMode(panelId: string, path: string): TransitionMode;
    getValue(panelId: string, path: string): DialValue | undefined;
    getValues(panelId: string): Record<string, DialValue>;
    getDefaultValues(panelId: string): Record<string, DialValue>;
    getPanels(kind?: 'panel' | 'timeline'): PanelConfig[];
    getPanel(id: string): PanelConfig | undefined;
    /** Looks up a control by path, including one its visibility rule hides. */
    getControl(panelId: string, path: string): ControlMeta | undefined;
    subscribe(panelId: string, listener: Listener): () => void;
    subscribeGlobal(listener: Listener): () => void;
    /**
     * Shows or hides a panel, by name, in a timeline clip popover (`panel` on
     * a clip). DialRoot leaves the panel out while a popover shows it.
     */
    setPanelInPopover(name: string, shown: boolean): void;
    isPanelInPopover(name: string): boolean;
    subscribeActions(panelId: string, listener: ActionListener): () => void;
    triggerAction(panelId: string, path: string): void;
    /**
     * Hear each folder reset of a panel, with the path of the folder (or the
     * spring, transition or background) being reset. The listener runs before
     * the reset writes its values, so the values it reads are still the old ones.
     */
    subscribeResets(panelId: string, listener: ResetListener): () => void;
    private notifyReset;
    /**
     * Saves the current values as the next numbered version: "V2", "V3"…, or under its own
     * `prefix` ("Sequence 2" in a timeline), else the panel's `versionPrefix` ("Version 2").
     * Older saves used "Version N"; both count toward the next V.
     */
    saveNewPreset(panelId: string, prefix?: string | undefined): string;
    savePreset(panelId: string, name: string): string;
    loadPreset(panelId: string, presetId: string): void;
    deletePreset(panelId: string, presetId: string): void;
    /** Rename a saved version. A null presetId renames the base version. */
    renamePreset(panelId: string, presetId: string | null, name: string): void;
    /** Where a panel's saved versions persist, if they do. */
    getPresetStorage(panelId: string): {
        key: string;
        storage: 'localStorage' | 'sessionStorage';
    } | null;
    /** Display name of the base version (the values before any saved preset): "V1", or "<versionPrefix> 1". */
    getBaseName(panelId: string): string;
    setPresetLocked(panelId: string, presetId: string, locked: boolean): void;
    reorderPresets(panelId: string, presetIds: string[]): void;
    getPresets(panelId: string): Preset[];
    /** Saved gradients belong to the panel, and persist with it when it opts in. */
    saveGradient(panelId: string, gradient: BackgroundGradient): string;
    deleteGradient(panelId: string, gradientId: string): void;
    getSavedGradients(panelId: string): SavedGradient[];
    /** Whether the version menu may rename, lock, delete and reorder versions. See `presetsEditable`. */
    isPresetsEditable(panelId: string): boolean;
    /** Whether the version menu shows lock buttons: only on an editable menu. See `presetsLockable`. */
    isPresetsLockable(panelId: string): boolean;
    getActivePresetId(panelId: string): string | null;
    /** What the panel's version UI calls a version (`presetWord`), else `fallback`. */
    getPresetWord(panelId: string, fallback?: PresetWord): PresetWord;
    /** The save button's text the panel sets (`saveLabel`), if it sets one. */
    getSaveLabel(panelId: string): string | undefined;
    /** Whether DialKit lists the base version with the saved ones. See `showBasePreset`. */
    showsBasePreset(panelId: string): boolean;
    /** Whether the panel draws its versions under labels of its own (`presetLabel`). */
    hasPresetLabel(panelId: string): boolean;
    /** The label drawn for a saved version at `index` among the saved ones: its name, unless `presetLabel` gives another. */
    getPresetLabel(panelId: string, preset: Pick<Preset, 'id' | 'name'>, index: number): string;
    /** The mark on a version's picture (`presetBadge`), or null. */
    getPresetBadge(panelId: string, presetId: string): string | null;
    /**
     * Draws the panel's versions again, for a host whose `presetLabel` or
     * `presetBadge` now returns something else. The versions do not change.
     */
    refreshPresetDisplay(panelId: string): void;
    /**
     * Whether a click may switch to a version (a saved one's id, or null for
     * the base version): the answer of `onBeforePresetSwitch`. Without one,
     * or for the version already shown, it is true at once, so the switch
     * happens in the same click.
     */
    confirmPresetSwitch(panelId: string, presetId: string | null): boolean | Promise<boolean>;
    /**
     * Switches to a version (null for the base version) once
     * `confirmPresetSwitch` allows it. Resolves with whether it switched; with
     * no question to ask, it switches before returning.
     */
    switchPresetFromClick(panelId: string, presetId: string | null, load?: () => void): boolean | Promise<boolean>;
    /** Loads a saved version, or the base version for null. */
    selectPreset(panelId: string, presetId: string | null): void;
    /**
     * Renames a saved version from a field that showed its label: with a
     * `presetLabel`, a label left as it showed keeps the stored name.
     */
    renamePresetFromLabel(panelId: string, presetId: string, name: string): void;
    clearActivePreset(panelId: string): void;
    /** Saved curves and springs, shared by every transition control. */
    getTransitionPresets(): TransitionPreset[];
    /** The built-in curves (Easing) or springs (Time and Physics) for a mode, each with a short description of how it moves. */
    getDefaultTransitionPresets(mode: TransitionMode): TransitionPresetOption[];
    /** Saves a transition for its mode as "Custom N" and returns the new preset's id. */
    saveTransitionPreset(value: TransitionConfig, mode: TransitionMode): string;
    deleteTransitionPreset(id: string): void;
    setTransitionHost(host: TransitionHost | null): void;
    getTransitionHost(): TransitionHost | null;
    /**
     * What the control's save button runs. With a host, the host saves the
     * transition as "Custom N" and the list gains what it returns; a rejection
     * reaches the caller and changes nothing. Without one, it saves locally.
     * Resolves to the saved transition's id.
     */
    requestSaveTransitionPreset(value: TransitionConfig, mode: TransitionMode): Promise<string>;
    /** What the control's delete button runs: the host deletes first, then the list drops it. */
    requestDeleteTransitionPreset(id: string): Promise<void>;
    /**
     * Replaces every saved transition, for a host that keeps them elsewhere (a server, an account).
     * Entries without every value their mode edits are dropped. Listeners are notified, and the list
     * is written to every storage a persisted panel uses.
     */
    replaceTransitionPresets(presets: readonly TransitionPreset[]): void;
    copyTransition(value: TransitionConfig, mode: TransitionMode): void;
    /** A copy of the copied transition, so applying it never changes what was copied. */
    getCopiedTransition(): CopiedTransition | null;
    clearCopiedTransition(): void;
    /** Notifies when saved transitions or the copied transition change. */
    subscribeTransitions(listener: Listener): () => void;
    resolveShortcutTarget(key: string, modifier?: 'alt' | 'shift' | 'meta'): {
        panelId: string;
        path: string;
        control: ControlMeta;
    } | null;
    resolveScrollOnlyTargets(): Array<{
        panelId: string;
        path: string;
        control: ControlMeta;
        shortcut: ShortcutConfig;
    }>;
    private configurePanelRetention;
    private reconcileValues;
    private setPresets;
    private reconcilePresets;
    private normalizePersistConfig;
    private loadPersistedPanel;
    private persistPanel;
    private getStorage;
    private setTransitionPresets;
    /** Saved transitions follow panel persistence: they are stored wherever a panel persists its presets. */
    private transitionStorageKinds;
    /** Merges the transitions saved in a storage the first time a persisted panel uses it. */
    private loadTransitionPresets;
    private persistTransitionPresets;
    private notifyTransitions;
    /** Keeps the full tree aside and shows the controls whose rules hold. */
    private setVisibleControls;
    /** Re-applies visibility rules after a write. `getPanels()` snapshots are cached, so a changed tree refreshes them too. */
    private updateVisibility;
    /** Hidden controls ignore shortcuts. */
    private isShown;
    private notify;
    private notifyGlobal;
    /**
     * Parses through the panel's cache. The result is stored only after a
     * parse succeeds, so an invalid config still throws before the store
     * changes.
     */
    private parseCached;
    /** Compile controls, defaults, and the lookup index in one walk. */
    private parseConfig;
    private inferRange;
    private normalizePreservedValue;
}
declare const DialStore: DialStoreClass;

export { type ActionConfig, type AnchorConfig, type AnchorValue, type BackgroundConfig, type BackgroundGradient, type BackgroundMedia, type BackgroundMediaDisplay, type BackgroundMediaFit, type BackgroundMediaRatio, type BackgroundMode, type BackgroundValue, type BackgroundValueUpdate, type ColorConfig, type ControlMeta, type ControlWithVisibility, type CopiedTransition, DEFAULT_PRESET_WORD, type DialConfig, type DialKitPersistOptions, type DialKitValueUpdates, type DialPadAxis, type DialPadConfig, type DialPadValue, DialStore, type DialStorePanelOptions, type DialValue, type EasingConfig, type FieldsConfig, type FolderMode, type GradientHandles, type GradientPoint, type GradientShape, type GradientStop, type ImageConfig, type ImageOption, type InlineLabelsConfig, type LayerActionKind, type LayerItem, type LayersConfig, type LayersValue, type MultiSelectConfig, type PadGroupConfig, type PanelConfig, type PictureButton, type PictureFamily, type PictureItem, type PicturesConfig, type PicturesValue, type Preset, type PresetOptions, type PresetWord, type RangeConfig, type ResolvedValues, type RowConfig, type SavedGradient, type SelectAddConfig, type SelectConfig, type SelectOption, type ShortcutConfig, type ShortcutInteraction, type ShortcutMode, type SingleSelectConfig, type SpringConfig, type TextConfig, type TrackballConfig, type TransitionConfig, type TransitionHost, type TransitionMode, type TransitionPreset, type UserChange, type UserChangeListener, type VisibleWhen, type VisibleWhenValue, type WriteOptions, type WriteSource, flattenDialValueUpdates, formatLabel, inferStep, isEasingConfigValue, isFolderMetaKey, isHexColor, isLeafConfigValue, isSpringConfigValue, resolveDialValues, unwrapVisibility, withVisibility };

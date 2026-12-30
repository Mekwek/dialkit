import { DialPadConfig, DialPadValue } from './dial-pad.js';
import { AnchorConfig, AnchorValue } from './anchor.js';
import { PicturesConfig, PictureFamily, PicturesValue } from './pictures.js';
import { BackgroundConfig, BackgroundValue } from './background.js';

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

/**
 * What the angles turn. `view` is a camera that moves around the scene, as
 * {@link TrackballPose} says. `object` is a thing that turns in front of a
 * still camera: `tilt`, `turn` and `roll` are its X, Y and Z rotations,
 * applied in the Euler order XYZ, so `roll` spins it around its own front.
 */
type TrackballTurns = 'view' | 'object';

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
type TransitionMode = 'easing' | 'simple' | 'advanced';
/** A curve or spring the user saved, shared by every transition control. */
type TransitionPreset = {
    id: string;
    name: string;
    mode: TransitionMode;
    value: TransitionConfig;
};
/** The transition a transition control copied, with the mode it was in. */
type CopiedTransition = {
    value: TransitionConfig;
    mode: TransitionMode;
};

export type { ControlMeta as C, DialValue as D, EasingConfig as E, ImageOption as I, PanelConfig as P, SpringConfig as S, TransitionConfig as T, TransitionMode as a, TransitionPreset as b, CopiedTransition as c, ShortcutConfig as d, PresetWord as e };

import { C as ControlMeta } from './DialStore-EUJG-DdE.js';
import './dial-pad.js';
import './anchor.js';
import './pictures.js';
import './background.js';

/**
 * Rows to render while controls come and go: the current controls in order,
 * with each control that left kept after the row it followed, so it can
 * slide out where it was.
 */
declare function mergeControls(rendered: ControlMeta[], controls: ControlMeta[]): ControlMeta[];
/**
 * What a control's wrapper holds, for its `data-holds`: a folder, or fields
 * under their own caption. The stylesheet reads it to end a run of rows and
 * to share the space between two folders.
 */
declare function heldBy(control: ControlMeta): 'folder' | 'fields' | undefined;

export { heldBy, mergeControls };

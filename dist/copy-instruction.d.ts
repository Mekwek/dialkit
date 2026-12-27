import { D as DialValue } from './DialStore-Bf1-XuXm.js';
import './dial-pad.js';
import './anchor.js';
import './pictures.js';
import './background.js';

declare function buildCopyInstruction(hookName: string, panelName: string, values: Record<string, DialValue>): string;

export { buildCopyInstruction };

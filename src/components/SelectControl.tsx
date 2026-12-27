import { observeDropdownKeyboard } from '../dropdown-keyboard';
import { openDropdownOnKey } from '../control-keyboard';
import { useState, useRef, useEffect, useCallback, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { getDialKitPortalRoot, getDropdownPosition, observeDropdownPosition, type DropdownPosition } from '../dropdown-position';
import { ICON_CHECK, ICON_CHEVRON, ICON_PLUS } from '../icons';
import { useHints } from '../hooks/useHints';
import type { MultiSelectConfig, SelectOption, SingleSelectConfig } from '../store/DialStore';
import { SegmentedControl } from './SegmentedControl';
import { usePresenceResync } from '../hooks/usePresenceResync';

interface SingleSelectControlProps {
  label: string;
  multiple?: false;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  display?: SingleSelectConfig['display'];
  hideLabel?: boolean;
  hint?: string;
  /** Dropdown only: the first row of the dropdown, which adds an option. See `SelectConfig.add`. */
  add?: { label: string; hint?: string; onClick: () => void };
}

/** A multiple select: the value is every ticked option value. See `MultiSelectConfig`. */
interface MultiSelectControlProps {
  label: string;
  multiple: true;
  value: string[];
  options: SelectOption[];
  onChange: (value: string[]) => void;
  display?: MultiSelectConfig['display'];
  hint?: string;
}

type SelectControlProps = SingleSelectControlProps | MultiSelectControlProps;

interface NormalizedOption { value: string; label: string }

/** One dropdown row of a multiple select: its trigger label and the options it lists. */
export interface SelectRow { key: string; label: string; options: NormalizedOption[] }

function toTitleCase(s: string): string {
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

function normalizeOptions(options: SelectOption[]): Exclude<SelectOption, string>[] {
  return options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: toTitleCase(opt) } : opt
  );
}

/**
 * The rows a multiple select draws. With `byGroup`, one row per option group in
 * the order groups first appear; options without a group share a row named
 * `label`. Labels show exactly as given.
 */
export function selectRows(options: SelectOption[], label: string, byGroup: boolean): SelectRow[] {
  const rows = new Map<string, SelectRow>();
  for (const option of options) {
    const { value, label: optionLabel, group } = typeof option === 'string' ? { value: option, label: option, group: undefined } : option;
    const key = byGroup && group !== undefined ? `group:${group}` : '';
    let row = rows.get(key);
    if (!row) rows.set(key, row = { key, label: key ? group! : label, options: [] });
    row.options.push({ value, label: optionLabel });
  }
  return rows.size ? [...rows.values()] : [{ key: '', label, options: [] }];
}

export function toggleSelectValue(value: string[], option: string): string[] {
  return value.includes(option) ? value.filter((item) => item !== option) : [...value, option];
}

/** "All": removes the row's options from the value and keeps every other value. */
export function clearSelectRow(value: string[], row: SelectRow): string[] {
  const own = new Set(row.options.map((option) => option.value));
  return value.filter((item) => !own.has(item));
}

/** A closed row's text: "All", one or two labels, or the first two and "+N". */
export function selectRowText(value: string[], row: SelectRow): string {
  const ticked = row.options.filter((option) => value.includes(option.value)).map((option) => option.label);
  if (!ticked.length) return 'All';
  return ticked.length <= 2 ? ticked.join(', ') : `${ticked.slice(0, 2).join(', ')} +${ticked.length - 2}`;
}

export function SelectControl(props: SelectControlProps) {
  useHints(!!props.hint || (!props.multiple && !!props.add?.hint));
  if (props.multiple) return <MultiSelect {...props} />;
  return props.display === 'segmented' ? <SegmentedSelect {...props} /> : <SelectDropdown {...props} />;
}

function SegmentedSelect({ label, value, options, onChange, hideLabel, hint }: SingleSelectControlProps) {
  return (
    <div className="dialkit-labeled-control" data-hide-label={hideLabel ? 'true' : undefined} data-hint={hint}>
      {!hideLabel && <span className="dialkit-labeled-control-label">{label}</span>}
      <SegmentedControl
        options={normalizeOptions(options)}
        value={value}
        onChange={onChange}
        label={label}
      />
    </div>
  );
}

/** An option's `tiles`. The stylesheet draws and plays them from `--dial-tile-at`. */
function OptionTiles({ tiles }: { tiles?: number[] }) {
  if (!tiles) return null;
  return (
    <span className="dialkit-select-tiles" style={{ '--dial-tile-columns': Math.sqrt(tiles.length) } as CSSProperties} aria-hidden="true">
      {tiles.map((at, i) => <i key={i} style={{ '--dial-tile-at': at } as CSSProperties} />)}
    </span>
  );
}

function SelectDropdown({ label, value, options, onChange, hint, add }: SingleSelectControlProps) {
  const [isOpen, setIsOpen] = useState(false);
  const normalized = normalizeOptions(options);
  const selectedOption = normalized.find((o) => o.value === value);

  return (
    <DropdownRow
      label={label}
      valueText={selectedOption?.label ?? value}
      valueTiles={selectedOption?.tiles}
      open={isOpen}
      onOpenChange={setIsOpen}
      rows={normalized.length + (add ? 1 : 0)}
      disabled={!options.length && !add}
      hint={hint}
    >
      {add && (
        <button
          type="button"
          className="dialkit-select-option dialkit-select-add-option"
          data-hint={add.hint}
          onClick={() => {
            setIsOpen(false);
            add.onClick();
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {ICON_PLUS.map((d) => <path key={d} d={d} />)}
          </svg>
          {add.label}
        </button>
      )}
      {normalized.map((option) => (
        <button
          key={option.value}
          className="dialkit-select-option"
          data-selected={String(option.value === value)}
          onClick={() => {
            onChange(option.value);
            setIsOpen(false);
          }}
        >
          <OptionTiles tiles={option.tiles} />
          {option.label}
        </button>
      ))}
    </DropdownRow>
  );
}

function MultiSelect({ label, value, options, onChange, display, hint }: MultiSelectControlProps) {
  // One dropdown open at a time across the rows.
  const [openRow, setOpenRow] = useState<string | null>(null);
  const ticked = Array.isArray(value) ? value : [];
  const byGroup = display === 'rows';
  const rows = selectRows(options, label, byGroup).map((row) => (
    <DropdownRow
      key={row.key}
      label={row.label}
      valueText={selectRowText(ticked, row)}
      open={openRow === row.key}
      onOpenChange={(open) => setOpenRow((current) => (open ? row.key : current === row.key ? null : current))}
      rows={row.options.length + 1}
      disabled={!row.options.length}
      hint={byGroup ? undefined : hint}
      multiple
    >
      <CheckOption label="All" selected={!row.options.some((option) => ticked.includes(option.value))} onClick={() => onChange(clearSelectRow(ticked, row))} />
      {row.options.map((option) => (
        <CheckOption
          key={option.value}
          label={option.label}
          selected={ticked.includes(option.value)}
          onClick={() => onChange(toggleSelectValue(ticked, option.value))}
        />
      ))}
    </DropdownRow>
  ));
  return byGroup ? <div className="dialkit-select-rows" data-hint={hint}>{rows}</div> : rows[0];
}

function CheckOption({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button type="button" className="dialkit-select-option dialkit-select-check-option" data-selected={String(selected)} onClick={onClick}>
      {label}
      {selected && (
        <svg className="dialkit-select-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={ICON_CHECK} />
        </svg>
      )}
    </button>
  );
}

interface DropdownRowProps {
  label: string;
  valueText: string;
  valueTiles?: number[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Rows the dropdown lists, for its height before it first renders. */
  rows: number;
  disabled: boolean;
  hint?: string;
  /** The dropdown stays open on a pick. */
  multiple?: boolean;
  children: ReactNode;
}

function DropdownRow({ label, valueText, valueTiles, open: isOpen, onOpenChange: setIsOpen, rows, disabled, hint, multiple, children }: DropdownRowProps) {
  const resyncPresence = usePresenceResync();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);
  const [pos, setPos] = useState<DropdownPosition | null>(null);

  const updatePos = useCallback(() => {
    const el = triggerRef.current;
    if (!el || !portalTarget) return;
    // Estimate dropdown height: 8px padding + 36px per option
    const dropdownHeight = dropdownRef.current ? dropdownRef.current.scrollHeight + 2 : 10 + rows * 36;
    setPos(getDropdownPosition(el, portalTarget, { dropdownHeight, fixed: true }));
  }, [rows, portalTarget]);

  // Resolve portal target (closest .dialkit-root)
  useEffect(() => {
    setPortalTarget(getDialKitPortalRoot(triggerRef.current) ?? document.body);
  }, []);

  // Position dropdown when opening
  useEffect(() => {
    if (!isOpen) return;
    if (!triggerRef.current) return;
    const stopPosition = observeDropdownPosition(triggerRef.current, updatePos, () => dropdownRef.current);
    const stopKeyboard = observeDropdownKeyboard(triggerRef.current, () => dropdownRef.current, () => setIsOpen(false));
    return () => { stopKeyboard(); stopPosition(); };
  }, [isOpen, updatePos]);

  // Close on click outside
  useEffect(() => {
    if (!isOpen) return;

    const handleClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current && !triggerRef.current.contains(target) &&
        dropdownRef.current && !dropdownRef.current.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [isOpen]);

  return (
    <div className="dialkit-select-row" data-hint={hint}>
      <button
        ref={triggerRef}
        className="dialkit-select-trigger"
        onClick={() => setIsOpen(!isOpen)}
        data-open={String(isOpen)}
        type="button" aria-haspopup="listbox" aria-expanded={isOpen} disabled={disabled}
        onKeyDown={(e) => openDropdownOnKey(e, () => setIsOpen(true))}
      >
        <span className="dialkit-select-label">{label}</span>
        <div className="dialkit-select-right">
          <OptionTiles tiles={valueTiles} />
          <span className="dialkit-select-value">{valueText}</span>
          <motion.svg
            className="dialkit-select-chevron"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ type: 'spring', visualDuration: 0.2, bounce: 0.15 }}
          >
            <path d={ICON_CHEVRON} />
          </motion.svg>
        </div>
      </button>

      {portalTarget && createPortal(
        <AnimatePresence onExitComplete={resyncPresence}>
          {isOpen && pos && (
            <motion.div
              ref={dropdownRef}
              className="dialkit-select-dropdown"
              aria-multiselectable={multiple ? 'true' : undefined}
              initial={{ opacity: 0, y: pos.above ? 8 : -8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: pos.above ? 8 : -8, scale: 0.95 }}
              transition={{ type: 'spring', visualDuration: 0.15, bounce: 0 }}
              style={{
                position: 'fixed',
                left: pos.left,
                top: pos.top,
                width: pos.width,
                maxHeight: pos.maxHeight,
                transformOrigin: pos.above ? 'bottom' : 'top',
              }}
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>,
        portalTarget
      )}
    </div>
  );
}

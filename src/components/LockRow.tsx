import { useEffect, useRef, type ReactNode, type RefObject } from 'react';
import { useLocked } from '../hooks/usePanelValues';
import { mountLock, type LockProps } from '../lock';
import { DialStore } from '../store/DialStore';

/** The controls one lock protects: a row's own, or every number of a group. */
export interface LockTarget {
  panelId: string;
  paths: string[];
  label: string;
}

/**
 * The lock beside the label of `host`. `content` names the part it guards,
 * the whole host by default. The button is added at the end of the host.
 */
export function LockButton({ target, host, content = host }: { target: LockTarget; host: RefObject<HTMLElement | null>; content?: RefObject<HTMLElement | null> }) {
  const { panelId, paths, label } = target;
  const locked = useLocked(panelId, paths);
  const control = useRef<ReturnType<typeof mountLock>>();
  const props: LockProps = { label, locked, onToggle: (next) => DialStore.setLocked(panelId, paths, next) };
  const latest = useRef(props);
  latest.current = props;

  // The host's ref is set after this component's layout effects, so the lock waits for an effect.
  useEffect(() => {
    if (!host.current) return;
    const lock = mountLock(host.current, latest.current, content.current);
    control.current = lock;
    return () => {
      lock.destroy();
      control.current = undefined;
    };
  }, [host, content]);
  useEffect(() => { control.current?.update(latest.current); });

  return null;
}

/** A row with the lock beside its label. */
export function LockRow({ target, className = '', children }: { target: LockTarget; className?: string; children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  return (
    <div ref={host} className={`dialkit-lock-row ${className}`}>
      {children}
      <LockButton target={target} host={host} />
    </div>
  );
}

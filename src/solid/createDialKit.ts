import { onMount, onCleanup, createUniqueId, type Accessor } from 'solid-js';
import { isServer } from 'solid-js/web';
import { createStore, reconcile } from 'solid-js/store';
import { DialStore, flattenDialValueUpdates, resolveDialValues } from '../store/DialStore';
import type { WriteOptions } from '../store/DialStore';
import type {
  DialConfig,
  DialKitPersistOptions,
  DialKitValueUpdates,
  DialValue,
  ResolvedValues,
  ShortcutConfig,
} from '../store/DialStore';

export interface CreateDialOptions {
  id?: string;
  defaultCollapsed?: boolean;
  persist?: DialKitPersistOptions;
  onAction?: (action: string) => void;
  shortcuts?: Record<string, ShortcutConfig>;
}

export interface DialKitController<T extends DialConfig> {
  values: Accessor<ResolvedValues<T>>;
  setValue: (path: string, value: DialValue, options?: WriteOptions) => void;
  setValues: (values: DialKitValueUpdates<T>, options?: WriteOptions) => void;
  resetValues: (options?: WriteOptions) => void;
  setOpen: (open: boolean) => void;
  getOpen: () => boolean | undefined;
  getValues: () => ResolvedValues<T>;
}

export function createDialKit<T extends DialConfig>(
  name: string,
  config: T,
  options?: CreateDialOptions
): Accessor<ResolvedValues<T>> {
  return createDialKitController(name, config, options).values;
}

export function createDialKitController<T extends DialConfig>(
  name: string,
  config: T,
  options?: CreateDialOptions
): DialKitController<T> {
  const id = createUniqueId();
  const hasStableId = options?.id !== undefined;
  const panelId = options?.id ?? `${name}-${id}`;

  // Resolved values live in a store so consumers reading `values().someKey`
  // subscribe to that key alone; reconcile diffs each snapshot from the
  // external DialStore instead of replacing the whole object. The store
  // writes into the objects it holds, so it gets copies: otherwise an edited
  // spring or easing would overwrite the DialStore default it started from.
  const resolveValues = () => structuredClone(resolveDialValues(config, DialStore.getValues(panelId)));
  const [values, setValues] = createStore(resolveValues());

  if (!isServer) {
    // Subscribe at setup so the notify fired by registerPanel (in onMount)
    // syncs persisted/preset values into the store without a manual copy.
    const unsubValues = DialStore.subscribe(panelId, () => {
      setValues(reconcile(resolveValues()));
    });
    onCleanup(unsubValues);
  }

  onMount(() => {
    DialStore.registerPanel(panelId, name, config, options?.shortcuts, {
      retainOnUnmount: hasStableId,
      persist: options?.persist,
      defaultCollapsed: options?.defaultCollapsed,
    });

    const unsubActions = options?.onAction
      ? DialStore.subscribeActions(panelId, options.onAction)
      : undefined;

    onCleanup(() => {
      unsubActions?.();
      DialStore.unregisterPanel(panelId);
    });
  });

  return {
    values: () => values,
    setOpen(open) { DialStore.setPanelOpen(panelId, open); },
    getOpen() { return DialStore.getPanelOpen(panelId); },
    setValue(path, value, options) {
      DialStore.updateValue(panelId, path, value, options);
    },
    setValues(nextValues, options) {
      DialStore.updateValues(panelId, flattenDialValueUpdates(config, nextValues), options);
    },
    resetValues(options) {
      DialStore.resetValues(panelId, options);
    },
    getValues() {
      return resolveDialValues(config, DialStore.getValues(panelId));
    },
  };
}

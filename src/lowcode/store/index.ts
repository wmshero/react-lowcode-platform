import { create } from 'zustand';
import type { ComponentSchema, PageSchema } from '../types';

type State = {
  page: PageSchema;
  selectedId?: string;
  past: PageSchema[];
  future: PageSchema[];
  getComponentById: (id: string) => ComponentSchema | undefined;
  select: (id?: string) => void;
  updateProps: (id: string, patch: Record<string, any>) => void;
  addComponent: (comp: ComponentSchema) => void;
  moveComponent: (id: string, toIndex: number) => void;
  undo: () => void;
  redo: () => void;
  pushSnapshot: () => void;
};

const initialPage: PageSchema = {
  id: 'page_1',
  components: [],
};

function deepClonePage(p: PageSchema) {
  return JSON.parse(JSON.stringify(p)) as PageSchema;
}

function arrayMove<T>(arr: T[], from: number, to: number) {
  const copy = arr.slice();
  const val = copy.splice(from, 1)[0];
  copy.splice(to, 0, val);
  return copy;
}

export const useLowcodeStore = create<State>((set, get) => ({
  page: initialPage,
  selectedId: undefined,
  past: [],
  future: [],
  getComponentById(id: string) {
    const search = (list: ComponentSchema[]): ComponentSchema | undefined => {
      for (const c of list) {
        if (c.id === id) return c;
        if (c.children) {
          const r = search(c.children);
          if (r) return r;
        }
      }
      return undefined;
    };
    return search(get().page.components);
  },
  select(id?: string) {
    set({ selectedId: id });
  },
  // helper: push current page into past and clear future
  pushSnapshot() {
    const current = deepClonePage(get().page);
    set((state) => ({ past: [...state.past, current], future: [] }));
  },
  updateProps(id: string, patch: Record<string, any>) {
    get().pushSnapshot();
    const clone = deepClonePage(get().page);
    const update = (list: ComponentSchema[]) => {
      for (const c of list) {
        if (c.id === id) {
          c.props = { ...c.props, ...patch };
          return true;
        }
        if (c.children && update(c.children)) return true;
      }
      return false;
    };
    update(clone.components);
    set({ page: clone });
  },
  addComponent(comp: ComponentSchema) {
    // prevent adding duplicate IDs
    const exists = get().page.components.some((c) => c.id === comp.id);
    if (exists) return;
    get().pushSnapshot();
    set((state) => ({
      page: { ...state.page, components: [...state.page.components, comp] },
    }));
  },
  moveComponent(id: string, toIndex: number) {
    const page = deepClonePage(get().page);
    const idx = page.components.findIndex((c) => c.id === id);
    if (idx === -1) return;
    if (idx === toIndex) return;
    get().pushSnapshot();
    const newList = arrayMove(page.components, idx, toIndex);
    set({ page: { ...page, components: newList } });
  },
  undo() {
    const { past, future, page } = get();
    if (past.length === 0) return;
    const prev = past[past.length - 1];
    const newPast = past.slice(0, past.length - 1);
    const curClone = deepClonePage(page);
    set({
      page: deepClonePage(prev),
      past: newPast,
      future: [...future, curClone],
    });
  },
  redo() {
    const { past, future, page } = get();
    if (future.length === 0) return;
    const next = future[future.length - 1];
    const newFuture = future.slice(0, future.length - 1);
    const curClone = deepClonePage(page);
    set({
      page: deepClonePage(next),
      past: [...past, curClone],
      future: newFuture,
    });
  },
}));

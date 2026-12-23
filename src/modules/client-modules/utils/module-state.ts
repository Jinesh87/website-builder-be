import type { ModuleChange, ModuleState, ModuleView, SubmoduleView } from "../types/client-modules.types.js";
import { MODULES, type FeatureColumn, type ModuleDef, type SubmoduleDef } from "./module-registry.js";

/** Add to a Prisma `client: { select: … }` before calling {@link moduleActive}. */
export const moduleStateSelect = { installedModules: true, blockedModules: true, grantedModules: true } as const;

export const moduleKeys = (): string[] => MODULES.flatMap((module) => [module.key, ...module.submodules.map((sub) => sub.key)]);

/** The module a key belongs to, and the submodule when the key names one. */
export function findModule(key: string): { module: ModuleDef; submodule: SubmoduleDef | null } | null {
  for (const module of MODULES) {
    if (module.key === key) return { module, submodule: null };
    const submodule = module.submodules.find((sub) => sub.key === key);
    if (submodule) return { module, submodule };
  }
  return null;
}

/** Whether the Super Admin lets this client use it: not blocked, and allowed when the module is "Super Admin only". */
export function moduleAllowed(state: ModuleState, key: string): boolean {
  const found = findModule(key);
  if (!found || state.blockedModules.includes(key)) return false;
  return !found.module.adminOnly || (state.grantedModules ?? []).includes(found.module.key);
}

/** Whether a module or submodule is on for this client. A submodule is on only while its module is. */
export function moduleActive(state: ModuleState, key: string): boolean {
  const found = findModule(key);
  if (!found) return false;
  const on = (item: string) => state.installedModules.includes(item) && moduleAllowed(state, item);
  return on(found.module.key) && on(key);
}

export const activeModules = (state: ModuleState): string[] => moduleKeys().filter((key) => moduleActive(state, key));

/** The Client columns that follow from the state. */
export function featureColumns(state: ModuleState): Record<FeatureColumn, boolean> {
  const columns: Partial<Record<FeatureColumn, boolean>> = {};
  for (const module of MODULES) {
    for (const item of [module, ...module.submodules]) if (item.column) columns[item.column] = moduleActive(state, item.key);
  }
  return columns as Record<FeatureColumn, boolean>;
}

/** Applies a change. The first install of a module also turns on its usual submodules; later ones keep the client's choices. */
export function changeModule(state: ModuleState, key: string, change: ModuleChange): ModuleState {
  const found = findModule(key);
  if (!found) return state;
  const installed = new Set(state.installedModules);
  const blocked = new Set(state.blockedModules);
  const granted = new Set(state.grantedModules ?? []);
  if (found.module.adminOnly && !found.submodule) {
    // A "Super Admin only" module is allowed by its grant alone.
    if (change.allowed === true) granted.add(key);
    if (change.allowed === false) granted.delete(key);
    blocked.delete(key);
  } else {
    if (change.allowed === true) blocked.delete(key);
    if (change.allowed === false) blocked.add(key);
  }
  if (change.installed === false) installed.delete(key);
  if (change.installed === true) {
    installed.add(key);
    const { module, submodule } = found;
    if (!submodule && !module.submodules.some((sub) => installed.has(sub.key))) {
      for (const sub of module.submodules) if (sub.onByDefault) installed.add(sub.key);
    }
  }
  return { installedModules: [...installed], blockedModules: [...blocked], grantedModules: [...granted] };
}

export function moduleViews(state: ModuleState): ModuleView[] {
  const status = ({ key, name, summary }: Pick<SubmoduleView, "key" | "name" | "summary">): SubmoduleView => ({
    key,
    name,
    summary,
    installed: state.installedModules.includes(key),
    allowed: moduleAllowed(state, key),
    active: moduleActive(state, key),
  });
  return MODULES.map((module) => ({
    ...status(module),
    adminOnly: Boolean(module.adminOnly),
    category: module.category,
    installNote: module.installNote,
    removeNote: module.removeNote,
    submodules: module.submodules.map(status),
  }));
}

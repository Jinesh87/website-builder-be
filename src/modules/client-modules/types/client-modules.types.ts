/** What Prisma has to select on a client to know which modules are on. */
export type ModuleState = { installedModules: string[]; blockedModules: string[]; grantedModules: string[] };

/** What the client may do with a module, and whether it is on. */
type ModuleStatus = {
  /** Chosen by the client (or the Super Admin for them). Kept while blocked, so allowing it brings it back. */
  installed: boolean;
  /** False once the Super Admin blocked it for this client, or until they allowed a "Super Admin only" module. */
  allowed: boolean;
  /** Installed and allowed; a submodule also needs its module. */
  active: boolean;
};

export type SubmoduleView = ModuleStatus & { key: string; name: string; summary: string };

export type ModuleView = SubmoduleView & {
  /** Hidden from the client until the Super Admin allows it. */
  adminOnly: boolean;
  category: "business" | "marketing" | "ai";
  /** Worth knowing before installing, e.g. what it costs. Null = nothing. */
  installNote: string | null;
  /** What stops when it is removed. */
  removeNote: string;
  submodules: SubmoduleView[];
};

export type ModuleChange = { installed?: boolean; allowed?: boolean };

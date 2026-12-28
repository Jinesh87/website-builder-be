/** What a scanned label opens: our simple installer page, or the extension's own 3D viewer. */
export const RELEASE_PAGES = ["installer", "viewer"] as const;
export type ReleasePage = (typeof RELEASE_PAGES)[number];

/** A panel as our installer page shows it, from assembly.json. */
export type ReleasePanel = {
  id: string;
  name: string;
  cabinet: string;
  cabinetId: string;
  /** Modelled size in mm, [length, width, thickness]. */
  sizeMm: [number, number, number] | null;
  material: string | null;
  rawCut: string | null;
  edgeBand: string | null;
  /** e.g. "REVIEW REQUIRED". */
  status: string | null;
};

/** One file of a release, as stored. `path` is relative to the release folder, e.g. "index.html". */
export type ReleaseFile = { path: string; size: number; type: string };

export type ProductionReleaseView = {
  id: string;
  revision: string;
  note: string | null;
  /** Folder kept in the link, e.g. "QR_Test-R04". */
  folder: string;
  panelCount: number;
  sizeBytes: number;
  live: boolean;
  /** What its labels open. */
  page: ReleasePage;
  /** Path on the website's own address, e.g. "/production/<secret>/QR_Test-R04/index.html". */
  path: string;
  uploadedBy: string | null;
  createdAt: string;
};

export type ProductionJobView = {
  id: string;
  /** From the SketchUp release, e.g. "QR_Test". */
  project: string;
  /** The owner's own name for it. Null = show the project name. */
  label: string | null;
  /** Newest revision first. */
  releases: ProductionReleaseView[];
  updatedAt: string;
};

export type UploadInput = { label?: string | null; note?: string | null; page?: ReleasePage };
export type JobInput = { label: string | null };
export type ReleaseInput = { note?: string | null; live?: boolean; page?: ReleasePage };

/** A connect code for the SketchUp extension, as the dashboard lists it (the code itself is never shown again). */
export type ConnectKeyView = { id: string; name: string; hint: string; lastUsedAt: string | null; createdAt: string };

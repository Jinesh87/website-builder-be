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

export type UploadInput = { label?: string | null; note?: string | null };
export type JobInput = { label: string | null };
export type ReleaseInput = { note?: string | null; live?: boolean };

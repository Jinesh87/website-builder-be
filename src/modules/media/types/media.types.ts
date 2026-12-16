import type { MediaKind } from "../../../common/constants/media.js";

export type MediaFileView = {
  id: string;
  clientId: string;
  clientName: string;
  websiteId: string | null;
  folderId: string | null;
  kind: MediaKind;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  width: number | null;
  height: number | null;
  altText: string | null;
  /** Stable public URL; this is what website content stores. */
  url: string;
  createdAt: Date;
  updatedAt: Date;
  /** Whether any page, site, template or saved section uses it; only when the list asks for it. */
  inUse?: boolean;
};

export type MediaFolderView = {
  id: string;
  clientId: string;
  name: string;
  fileCount: number;
  createdAt: Date;
};

export type MediaUsageKind = "PAGE" | "HEADER" | "FOOTER" | "LOGO" | "LIVE_SITE" | "TEMPLATE" | "SAVED_SECTION";

/** One place that still references a file. `label` is the page, template or saved section name. */
export type MediaUsage = {
  kind: MediaUsageKind;
  websiteId: string | null;
  websiteName: string | null;
  label: string | null;
};

export type StorageUsage = { usedBytes: number; limitBytes: number };

/** List filter for web fonts: documents whose MIME type is font/*. */
export const MEDIA_FONT_FILTER = "FONT";

export type MediaListQuery = {
  clientId?: string;
  websiteId?: string;
  /** A folder id, or "none" for files outside any folder. */
  folderId?: string;
  /** A media kind, or "FONT" for web fonts. */
  kind?: MediaKind | typeof MEDIA_FONT_FILTER;
  excludeFonts?: boolean;
  search?: string;
  /** Mark each file with `inUse` (one client's library only). */
  withUsage?: boolean;
  /** Only files that are used somewhere, or only ones that aren't. */
  usage?: "used" | "unused";
  page: number;
  pageSize: number;
};

export type MediaListResult = {
  files: MediaFileView[];
  total: number;
  page: number;
  pageSize: number;
  /** Only when the list is limited to one client. */
  usage: StorageUsage | null;
};

export type UploadMediaInput = {
  clientId?: string;
  websiteId?: string;
  folderId?: string;
  altText?: string;
};

export type GenerateVariationsInput = {
  clientId?: string;
  websiteId?: string;
  count: number;
  instructions?: string;
};

/** A generated image that has not been saved; `data` is base64. */
export type ImageSample = {
  mimeType: string;
  data: string;
};

export type UploadedFile = {
  buffer: Buffer;
  originalName: string;
  size: number;
};

/** A library upload waiting in a temp file (big uploads are not kept in memory). */
export type DiskUpload = {
  path: string;
  originalName: string;
  size: number;
};

export type UpdateMediaInput = {
  fileName?: string;
  altText?: string | null;
  folderId?: string | null;
};

export type FolderListQuery = { clientId?: string };
export type CreateFolderInput = { name: string; clientId?: string };
export type UpdateFolderInput = { name: string };

export type MediaClientQuery = { id?: string; search?: string; page?: number };

/** A client as the Super Admin media page lists it. */
export type MediaClientSummary = {
  id: string;
  name: string;
  /** The platform's own Template Studio workspace. */
  internal: boolean;
  files: number;
  usedBytes: number;
  limitBytes: number;
};

export type MediaClientList = { clients: MediaClientSummary[]; page: number; pageSize: number; total: number };

/** Result of deleting several files at once; files still in use are kept. */
export type MediaBulkDeleteResult = {
  deleted: number;
  freedBytes: number;
  kept: { id: string; fileName: string }[];
};

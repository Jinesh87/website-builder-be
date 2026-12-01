import { AppError } from "../../../common/errors/AppError.js";
import { prisma } from "../../../config/prisma.js";
import { MediaKind } from "../../../generated/prisma/enums.js";
import { mediaUrl } from "../../media/services/media.service.js";
import type { ShopCategoryInput, ShopCategoryView } from "../types/shop.types.js";

type CategoryRow = {
  id: string;
  name: string;
  slug: string;
  group: string | null;
  note: string | null;
  imageMediaId: string | null;
  sortOrder: number;
  visible: boolean;
  _count?: { products: number };
};

/** Admin view of a category, with how it shows on the site. */
export function toCategoryView(category: CategoryRow, productCount = category._count?.products ?? 0): ShopCategoryView {
  return {
    id: category.id,
    name: category.name,
    slug: category.slug,
    productCount,
    group: category.group,
    note: category.note,
    sortOrder: category.sortOrder,
    imageMediaId: category.imageMediaId,
    imageUrl: category.imageMediaId ? mediaUrl(category.imageMediaId) : null,
    visible: category.visible,
  };
}

const emptyToNull = (value: string | null | undefined) => {
  const trimmed = value?.trim() ?? "";
  return trimmed ? trimmed : null;
};

type CategoryDisplayData = {
  group?: string | null;
  note?: string | null;
  sortOrder?: number;
  imageMediaId?: string | null;
  visible?: boolean;
};

/**
 * The site-display fields from a create/update request. Only fields present in the input are returned,
 * so an update that only renames keeps the rest. The tile photo must be one of this client's images.
 */
export async function categoryDisplayData(
  input: ShopCategoryInput,
  clientId: string,
): Promise<CategoryDisplayData> {
  const data: CategoryDisplayData = {};
  if (input.visible !== undefined) data.visible = input.visible;
  if (input.group !== undefined) data.group = emptyToNull(input.group);
  if (input.note !== undefined) data.note = emptyToNull(input.note);
  if (input.sortOrder !== undefined) data.sortOrder = input.sortOrder;
  if (input.imageMediaId !== undefined) {
    if (input.imageMediaId) {
      const image = await prisma.mediaFile.findFirst({
        where: { id: input.imageMediaId, clientId, kind: MediaKind.IMAGE },
        select: { id: true },
      });
      if (!image) throw new AppError(400, "That photo is no longer available. Upload it again.", "IMAGE_NOT_FOUND");
    }
    data.imageMediaId = input.imageMediaId || null;
  }
  return data;
}

/** Categories in site order: by sortOrder, then name. */
export const CATEGORY_SITE_ORDER = [{ sortOrder: "asc" as const }, { name: "asc" as const }];

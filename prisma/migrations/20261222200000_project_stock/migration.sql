-- Stock taken from inventory for a project.
-- CreateTable
CREATE TABLE "project_stock_items" (
    "id" UUID NOT NULL,
    "projectId" UUID NOT NULL,
    "stageId" UUID,
    "productId" UUID,
    "variantId" UUID,
    "productName" VARCHAR(160) NOT NULL,
    "variantName" VARCHAR(160) NOT NULL,
    "unit" VARCHAR(20),
    "quantity" INTEGER NOT NULL,
    "costPaise" INTEGER,
    "note" VARCHAR(300),
    "createdById" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "project_stock_items_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "project_stock_items_projectId_idx" ON "project_stock_items"("projectId");

-- CreateIndex
CREATE INDEX "project_stock_items_variantId_idx" ON "project_stock_items"("variantId");

-- AddForeignKey
ALTER TABLE "project_stock_items" ADD CONSTRAINT "project_stock_items_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_stock_items" ADD CONSTRAINT "project_stock_items_stageId_fkey" FOREIGN KEY ("stageId") REFERENCES "project_stages"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_stock_items" ADD CONSTRAINT "project_stock_items_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "product_variants"("id") ON DELETE SET NULL ON UPDATE CASCADE;


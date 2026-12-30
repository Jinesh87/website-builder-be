-- Projects linked to Accounts: started from a quotation, its bills and purchases; WIP, claim sheets and reminders.

ALTER TABLE "project_stages" ADD COLUMN     "claimLines" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "progressPercent" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "remindedOn" DATE;

ALTER TABLE "projects" ADD COLUMN     "partyId" UUID,
ADD COLUMN     "quotationId" UUID;

-- CreateTable
CREATE TABLE "project_invoices" (
    "id" UUID NOT NULL,
    "projectId" UUID NOT NULL,
    "stageId" UUID,
    "invoiceId" UUID NOT NULL,
    "kind" VARCHAR(10) NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "project_invoices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_purchases" (
    "id" UUID NOT NULL,
    "projectId" UUID NOT NULL,
    "purchaseId" UUID NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "project_purchases_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "project_invoices_invoiceId_key" ON "project_invoices"("invoiceId");

-- CreateIndex
CREATE INDEX "project_invoices_projectId_idx" ON "project_invoices"("projectId");

-- CreateIndex
CREATE UNIQUE INDEX "project_purchases_purchaseId_key" ON "project_purchases"("purchaseId");

-- CreateIndex
CREATE INDEX "project_purchases_projectId_idx" ON "project_purchases"("projectId");

-- CreateIndex
CREATE UNIQUE INDEX "projects_quotationId_key" ON "projects"("quotationId");

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_quotationId_fkey" FOREIGN KEY ("quotationId") REFERENCES "accounts_quotations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_partyId_fkey" FOREIGN KEY ("partyId") REFERENCES "accounts_parties"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_invoices" ADD CONSTRAINT "project_invoices_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_invoices" ADD CONSTRAINT "project_invoices_stageId_fkey" FOREIGN KEY ("stageId") REFERENCES "project_stages"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_invoices" ADD CONSTRAINT "project_invoices_invoiceId_fkey" FOREIGN KEY ("invoiceId") REFERENCES "shop_orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_purchases" ADD CONSTRAINT "project_purchases_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_purchases" ADD CONSTRAINT "project_purchases_purchaseId_fkey" FOREIGN KEY ("purchaseId") REFERENCES "purchases"("id") ON DELETE CASCADE ON UPDATE CASCADE;


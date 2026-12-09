-- CreateTable
CREATE TABLE "template_image_overrides" (
    "id" UUID NOT NULL,
    "templateId" UUID NOT NULL,
    "originalHash" CHAR(64) NOT NULL,
    "originalUrl" TEXT NOT NULL,
    "url" VARCHAR(2048) NOT NULL,
    "updatedById" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "template_image_overrides_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "template_image_overrides_templateId_originalHash_key" ON "template_image_overrides"("templateId", "originalHash");

-- AddForeignKey
ALTER TABLE "template_image_overrides" ADD CONSTRAINT "template_image_overrides_templateId_fkey" FOREIGN KEY ("templateId") REFERENCES "website_templates"("id") ON DELETE CASCADE ON UPDATE CASCADE;

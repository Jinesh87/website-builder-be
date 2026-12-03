-- CreateTable
CREATE TABLE "whatsapp_template_versions" (
    "id" UUID NOT NULL,
    "kind" VARCHAR(40) NOT NULL,
    "version" INTEGER NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "body" TEXT NOT NULL,
    "retiredAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "whatsapp_template_versions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "whatsapp_template_versions_name_key" ON "whatsapp_template_versions"("name");

-- CreateIndex
CREATE UNIQUE INDEX "whatsapp_template_versions_kind_version_key" ON "whatsapp_template_versions"("kind", "version");

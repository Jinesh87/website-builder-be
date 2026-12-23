-- AlterTable
ALTER TABLE "clients" ADD COLUMN     "grantedModules" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- CreateTable
CREATE TABLE "production_jobs" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "project" VARCHAR(160) NOT NULL,
    "label" VARCHAR(160),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "production_jobs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "production_releases" (
    "id" UUID NOT NULL,
    "jobId" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "revision" VARCHAR(40) NOT NULL,
    "note" VARCHAR(300),
    "token" VARCHAR(64) NOT NULL,
    "folder" VARCHAR(120) NOT NULL,
    "panelCount" INTEGER NOT NULL,
    "files" JSONB NOT NULL,
    "sizeBytes" INTEGER NOT NULL,
    "live" BOOLEAN NOT NULL DEFAULT true,
    "uploadedById" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "production_releases_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "production_jobs_websiteId_project_key" ON "production_jobs"("websiteId", "project");

-- CreateIndex
CREATE UNIQUE INDEX "production_releases_token_key" ON "production_releases"("token");

-- CreateIndex
CREATE INDEX "production_releases_websiteId_idx" ON "production_releases"("websiteId");

-- CreateIndex
CREATE UNIQUE INDEX "production_releases_jobId_revision_key" ON "production_releases"("jobId", "revision");

-- AddForeignKey
ALTER TABLE "production_jobs" ADD CONSTRAINT "production_jobs_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "production_releases" ADD CONSTRAINT "production_releases_jobId_fkey" FOREIGN KEY ("jobId") REFERENCES "production_jobs"("id") ON DELETE CASCADE ON UPDATE CASCADE;


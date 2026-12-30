-- Projects: one job run step by step, with its own copy of a workflow's stages.

-- CreateEnum
CREATE TYPE "ProjectStatus" AS ENUM ('ACTIVE', 'ON_HOLD', 'COMPLETED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "ProjectStageStatus" AS ENUM ('WAITING', 'IN_PROGRESS', 'AWAITING_APPROVAL', 'DONE');

-- CreateTable
CREATE TABLE "projects" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "number" INTEGER NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "customerName" VARCHAR(120),
    "customerPhone" VARCHAR(32),
    "customerEmail" VARCHAR(255),
    "scope" VARCHAR(2000),
    "valuePaise" INTEGER,
    "workflowId" UUID,
    "workflowName" VARCHAR(80) NOT NULL,
    "status" "ProjectStatus" NOT NULL DEFAULT 'ACTIVE',
    "startDate" DATE NOT NULL,
    "completedAt" TIMESTAMPTZ(6),
    "createdById" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "project_stages" (
    "id" UUID NOT NULL,
    "projectId" UUID NOT NULL,
    "position" INTEGER NOT NULL,
    "name" VARCHAR(60) NOT NULL,
    "days" INTEGER,
    "ownerUserId" UUID,
    "ownerTeam" VARCHAR(60),
    "approval" VARCHAR(10) NOT NULL,
    "waitsForPrevious" BOOLEAN NOT NULL DEFAULT true,
    "files" VARCHAR(10) NOT NULL,
    "billing" VARCHAR(10) NOT NULL,
    "billPercent" INTEGER NOT NULL DEFAULT 0,
    "remindBeforeDays" INTEGER,
    "remindOverdue" BOOLEAN NOT NULL DEFAULT true,
    "tasks" JSONB NOT NULL,
    "attachments" JSONB NOT NULL DEFAULT '[]',
    "status" "ProjectStageStatus" NOT NULL DEFAULT 'WAITING',
    "startedAt" TIMESTAMPTZ(6),
    "dueOn" DATE,
    "doneAt" TIMESTAMPTZ(6),
    "approvedBy" VARCHAR(160),
    "note" VARCHAR(1000),

    CONSTRAINT "project_stages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "projects_websiteId_status_idx" ON "projects"("websiteId", "status");

-- CreateIndex
CREATE INDEX "projects_clientId_idx" ON "projects"("clientId");

-- CreateIndex
CREATE UNIQUE INDEX "projects_websiteId_number_key" ON "projects"("websiteId", "number");

-- CreateIndex
CREATE INDEX "project_stages_projectId_position_idx" ON "project_stages"("projectId", "position");

-- CreateIndex
CREATE INDEX "project_stages_ownerUserId_idx" ON "project_stages"("ownerUserId");

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_workflowId_fkey" FOREIGN KEY ("workflowId") REFERENCES "project_workflows"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "projects" ADD CONSTRAINT "projects_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_stages" ADD CONSTRAINT "project_stages_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "project_stages" ADD CONSTRAINT "project_stages_ownerUserId_fkey" FOREIGN KEY ("ownerUserId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;


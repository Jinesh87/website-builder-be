-- Projects app: on/off column, and the client's own workflow templates.
ALTER TABLE "clients" ADD COLUMN "projectsFeatureEnabled" BOOLEAN NOT NULL DEFAULT false;

CREATE TABLE "project_workflows" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "name" VARCHAR(80) NOT NULL,
    "description" VARCHAR(300),
    "stages" JSONB NOT NULL,
    "createdById" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "project_workflows_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "project_workflows_clientId_idx" ON "project_workflows"("clientId");
CREATE UNIQUE INDEX "project_workflows_websiteId_name_key" ON "project_workflows"("websiteId", "name");

ALTER TABLE "project_workflows" ADD CONSTRAINT "project_workflows_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "project_workflows" ADD CONSTRAINT "project_workflows_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

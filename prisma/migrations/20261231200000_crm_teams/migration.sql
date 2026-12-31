-- AlterTable
ALTER TABLE "website_enquiries" ADD COLUMN     "teamId" UUID;

-- CreateTable
CREATE TABLE "crm_teams" (
    "id" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "name" VARCHAR(80) NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "crm_teams_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "crm_team_members" (
    "teamId" UUID NOT NULL,
    "userId" UUID NOT NULL,

    CONSTRAINT "crm_team_members_pkey" PRIMARY KEY ("teamId","userId")
);

-- CreateIndex
CREATE UNIQUE INDEX "crm_teams_clientId_name_key" ON "crm_teams"("clientId", "name");

-- CreateIndex
CREATE INDEX "crm_team_members_userId_idx" ON "crm_team_members"("userId");

-- CreateIndex
CREATE INDEX "website_enquiries_teamId_idx" ON "website_enquiries"("teamId");

-- AddForeignKey
ALTER TABLE "crm_teams" ADD CONSTRAINT "crm_teams_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "clients"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "crm_team_members" ADD CONSTRAINT "crm_team_members_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "crm_teams"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "crm_team_members" ADD CONSTRAINT "crm_team_members_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "website_enquiries" ADD CONSTRAINT "website_enquiries_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "crm_teams"("id") ON DELETE SET NULL ON UPDATE CASCADE;


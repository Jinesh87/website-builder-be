-- CreateTable
CREATE TABLE "website_enquiries" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "clientId" UUID NOT NULL,
    "enquiryNumber" INTEGER NOT NULL,
    "name" VARCHAR(120) NOT NULL,
    "email" VARCHAR(255),
    "phone" VARCHAR(50),
    "subject" VARCHAR(200) NOT NULL,
    "message" VARCHAR(10000) NOT NULL,
    "fields" JSONB NOT NULL DEFAULT '[]',
    "status" "ContactInquiryStatus" NOT NULL DEFAULT 'NEW',
    "emailStatus" "InquiryEmailStatus" NOT NULL DEFAULT 'PENDING',
    "emailError" VARCHAR(300),
    "readAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "website_enquiries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "website_enquiry_activity" (
    "id" UUID NOT NULL,
    "enquiryId" UUID NOT NULL,
    "kind" "ContactInquiryActivityKind" NOT NULL,
    "body" VARCHAR(5000),
    "actorId" UUID,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "website_enquiry_activity_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "website_enquiries_websiteId_status_createdAt_idx" ON "website_enquiries"("websiteId", "status", "createdAt");

-- CreateIndex
CREATE INDEX "website_enquiries_websiteId_createdAt_idx" ON "website_enquiries"("websiteId", "createdAt");

-- CreateIndex
CREATE INDEX "website_enquiries_clientId_idx" ON "website_enquiries"("clientId");

-- CreateIndex
CREATE UNIQUE INDEX "website_enquiries_websiteId_enquiryNumber_key" ON "website_enquiries"("websiteId", "enquiryNumber");

-- CreateIndex
CREATE INDEX "website_enquiry_activity_enquiryId_createdAt_idx" ON "website_enquiry_activity"("enquiryId", "createdAt");

-- AddForeignKey
ALTER TABLE "website_enquiries" ADD CONSTRAINT "website_enquiries_websiteId_clientId_fkey" FOREIGN KEY ("websiteId", "clientId") REFERENCES "websites"("id", "clientId") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "website_enquiry_activity" ADD CONSTRAINT "website_enquiry_activity_enquiryId_fkey" FOREIGN KEY ("enquiryId") REFERENCES "website_enquiries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "website_enquiry_activity" ADD CONSTRAINT "website_enquiry_activity_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;


-- Files visitors send with website forms (material lists, BOQ, photos).
CREATE TABLE "website_enquiry_attachments" (
    "id" UUID NOT NULL,
    "enquiryId" UUID NOT NULL,
    "label" VARCHAR(120) NOT NULL,
    "fileName" VARCHAR(255) NOT NULL,
    "mimeType" VARCHAR(120) NOT NULL,
    "sizeBytes" INTEGER NOT NULL,
    "storageKey" VARCHAR(400) NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "website_enquiry_attachments_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "website_enquiry_attachments_enquiryId_idx" ON "website_enquiry_attachments"("enquiryId");

-- AddForeignKey
ALTER TABLE "website_enquiry_attachments" ADD CONSTRAINT "website_enquiry_attachments_enquiryId_fkey" FOREIGN KEY ("enquiryId") REFERENCES "website_enquiries"("id") ON DELETE CASCADE ON UPDATE CASCADE;

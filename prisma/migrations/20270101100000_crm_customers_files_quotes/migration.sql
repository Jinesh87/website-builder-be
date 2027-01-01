-- CRM phase 3: a lead becomes an Accounts customer, staff add files to leads, quotations remember their lead.


ALTER TYPE "ContactInquiryActivityKind" ADD VALUE 'CONVERTED';
ALTER TYPE "ContactInquiryActivityKind" ADD VALUE 'FILE_ADDED';
ALTER TYPE "ContactInquiryActivityKind" ADD VALUE 'FILE_REMOVED';
ALTER TYPE "ContactInquiryActivityKind" ADD VALUE 'QUOTATION_ADDED';

-- AlterTable
ALTER TABLE "accounts_quotations" ADD COLUMN     "leadId" UUID;

-- AlterTable
ALTER TABLE "website_enquiries" ADD COLUMN     "partyId" UUID;

-- AlterTable
ALTER TABLE "website_enquiry_attachments" ADD COLUMN     "uploadedById" UUID;

-- CreateIndex
CREATE INDEX "accounts_quotations_leadId_idx" ON "accounts_quotations"("leadId");

-- CreateIndex
CREATE INDEX "website_enquiries_partyId_idx" ON "website_enquiries"("partyId");

-- AddForeignKey
ALTER TABLE "accounts_quotations" ADD CONSTRAINT "accounts_quotations_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "website_enquiries"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "website_enquiries" ADD CONSTRAINT "website_enquiries_partyId_fkey" FOREIGN KEY ("partyId") REFERENCES "accounts_parties"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "website_enquiry_attachments" ADD CONSTRAINT "website_enquiry_attachments_uploadedById_fkey" FOREIGN KEY ("uploadedById") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;


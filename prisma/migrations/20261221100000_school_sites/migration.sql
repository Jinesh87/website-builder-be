-- School template sites: content managed in Shop, and the stage of each admission application / campus visit.
ALTER TABLE "websites" ADD COLUMN "schoolContent" JSONB;

CREATE TABLE "school_records" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "enquiryId" UUID NOT NULL,
    "kind" VARCHAR(12) NOT NULL,
    "stage" VARCHAR(12) NOT NULL,
    "className" VARCHAR(80),
    "documents" JSONB NOT NULL DEFAULT '{}',
    "visitDate" VARCHAR(10),
    "visitTime" VARCHAR(20),
    "admissionNumber" VARCHAR(40),
    "confirmedAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "school_records_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "school_messages" (
    "id" UUID NOT NULL,
    "recordId" UUID NOT NULL,
    "fromSchool" BOOLEAN NOT NULL,
    "kind" VARCHAR(10) NOT NULL DEFAULT 'MESSAGE',
    "body" VARCHAR(2000) NOT NULL,
    "readAt" TIMESTAMPTZ(6),
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "school_messages_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "school_records_enquiryId_key" ON "school_records"("enquiryId");
CREATE INDEX "school_records_websiteId_kind_stage_idx" ON "school_records"("websiteId", "kind", "stage");
CREATE INDEX "school_messages_recordId_createdAt_idx" ON "school_messages"("recordId", "createdAt");

ALTER TABLE "school_records" ADD CONSTRAINT "school_records_websiteId_fkey" FOREIGN KEY ("websiteId") REFERENCES "websites"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "school_records" ADD CONSTRAINT "school_records_enquiryId_fkey" FOREIGN KEY ("enquiryId") REFERENCES "website_enquiries"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "school_messages" ADD CONSTRAINT "school_messages_recordId_fkey" FOREIGN KEY ("recordId") REFERENCES "school_records"("id") ON DELETE CASCADE ON UPDATE CASCADE;

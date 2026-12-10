-- Products nobody delivers (course fees, workshop seats): a cart of only these needs no address.
ALTER TABLE "products" ADD COLUMN IF NOT EXISTS "needsDelivery" BOOLEAN NOT NULL DEFAULT true;

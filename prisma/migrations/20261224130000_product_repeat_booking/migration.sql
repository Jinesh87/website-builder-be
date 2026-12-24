-- Temple booking forms: products that may be booked every month / every year.
ALTER TABLE "products" ADD COLUMN "repeatBooking" BOOLEAN NOT NULL DEFAULT false;

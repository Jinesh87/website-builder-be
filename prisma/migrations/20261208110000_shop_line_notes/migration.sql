-- Buyer's note on cart and order lines (e.g. pooja booking: devotee name, birth star, date).
ALTER TABLE "shop_cart_items" ADD COLUMN "note" VARCHAR(500);
ALTER TABLE "shop_order_items" ADD COLUMN "note" VARCHAR(500);

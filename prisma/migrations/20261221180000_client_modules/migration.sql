-- AlterTable
ALTER TABLE "clients" ADD COLUMN "installedModules" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN "blockedModules" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- What each client has today stays on.
UPDATE "clients" SET "installedModules" = array_remove(ARRAY[
  CASE WHEN "shopFeatureEnabled" THEN 'shop' END,
  CASE WHEN "shopFeatureEnabled" THEN 'shop.pos' END,
  CASE WHEN "shopFeatureEnabled" THEN 'shop.cod' END,
  CASE WHEN "shopFeatureEnabled" AND "loyaltyFeatureEnabled" THEN 'shop.loyalty' END,
  CASE WHEN "shopFeatureEnabled" AND "giftCardFeatureEnabled" THEN 'shop.gift-cards' END,
  CASE WHEN "accountsFeatureEnabled" THEN 'accounts' END,
  CASE WHEN "accountsFeatureEnabled" THEN 'accounts.quotations' END,
  CASE WHEN "accountsFeatureEnabled" THEN 'accounts.purchases' END,
  CASE WHEN "accountsFeatureEnabled" THEN 'accounts.stock' END,
  CASE WHEN "accountsFeatureEnabled" THEN 'accounts.expenses' END,
  CASE WHEN "accountsFeatureEnabled" THEN 'accounts.reports' END,
  CASE WHEN "appointmentsFeatureEnabled" THEN 'appointments' END,
  CASE WHEN "supportTicketsFeatureEnabled" THEN 'support' END,
  CASE WHEN "newsletterFeatureEnabled" THEN 'newsletter' END,
  CASE WHEN "chatbotFeatureEnabled" THEN 'chatbot' END,
  CASE WHEN "languagesFeatureEnabled" THEN 'languages' END
]::TEXT[], NULL);

-- Loyalty points and gift cards never worked without the shop.
UPDATE "clients" SET "loyaltyFeatureEnabled" = false, "giftCardFeatureEnabled" = false WHERE NOT "shopFeatureEnabled";

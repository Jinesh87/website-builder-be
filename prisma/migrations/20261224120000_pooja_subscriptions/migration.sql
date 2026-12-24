-- CreateTable
CREATE TABLE "pooja_subscriptions" (
    "id" UUID NOT NULL,
    "websiteId" UUID NOT NULL,
    "orderId" UUID NOT NULL,
    "orderNumber" INTEGER NOT NULL,
    "orderItemId" UUID NOT NULL,
    "segment" INTEGER NOT NULL,
    "productName" VARCHAR(160) NOT NULL,
    "star" VARCHAR(160) NOT NULL,
    "details" VARCHAR(500) NOT NULL,
    "buyerName" VARCHAR(160) NOT NULL,
    "buyerEmail" VARCHAR(254),
    "buyerPhone" VARCHAR(40),
    "every" VARCHAR(8) NOT NULL DEFAULT 'MONTH',
    "months" INTEGER NOT NULL,
    "perMonth" INTEGER NOT NULL,
    "unitPricePaise" INTEGER NOT NULL,
    "payMonthly" BOOLEAN NOT NULL,
    "status" VARCHAR(16) NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "pooja_subscriptions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pooja_subscription_months" (
    "id" UUID NOT NULL,
    "subscriptionId" UUID NOT NULL,
    "monthIndex" INTEGER NOT NULL,
    "poojaOn" DATE NOT NULL,
    "amountPaise" INTEGER NOT NULL,
    "paid" BOOLEAN NOT NULL DEFAULT false,
    "paidVia" VARCHAR(16),
    "paidAt" TIMESTAMPTZ(6),
    "remindedAt" TIMESTAMPTZ(6),
    "paymentLinkId" VARCHAR(64),
    "paymentLinkUrl" VARCHAR(300),

    CONSTRAINT "pooja_subscription_months_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "pooja_subscriptions_orderItemId_segment_key" ON "pooja_subscriptions"("orderItemId", "segment");
CREATE INDEX "pooja_subscriptions_websiteId_createdAt_idx" ON "pooja_subscriptions"("websiteId", "createdAt");
CREATE INDEX "pooja_subscriptions_orderId_idx" ON "pooja_subscriptions"("orderId");
CREATE UNIQUE INDEX "pooja_subscription_months_subscriptionId_monthIndex_key" ON "pooja_subscription_months"("subscriptionId", "monthIndex");
CREATE INDEX "pooja_subscription_months_paid_poojaOn_idx" ON "pooja_subscription_months"("paid", "poojaOn");

-- AddForeignKey
ALTER TABLE "pooja_subscription_months" ADD CONSTRAINT "pooja_subscription_months_subscriptionId_fkey" FOREIGN KEY ("subscriptionId") REFERENCES "pooja_subscriptions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

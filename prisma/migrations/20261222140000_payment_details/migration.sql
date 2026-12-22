-- AlterTable
ALTER TABLE "accounts_settings" ADD COLUMN     "payAccountName" VARCHAR(120),
ADD COLUMN     "payAccountNumber" VARCHAR(20),
ADD COLUMN     "payBankName" VARCHAR(120),
ADD COLUMN     "payBranch" VARCHAR(120),
ADD COLUMN     "payIfsc" VARCHAR(11),
ADD COLUMN     "payUpiId" VARCHAR(100);


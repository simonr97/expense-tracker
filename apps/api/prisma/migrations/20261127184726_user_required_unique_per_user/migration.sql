/*
  Warnings:

  - A unique constraint covering the columns `[userId,name]` on the table `Account` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[userId,name]` on the table `Category` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[userId,name]` on the table `Merchant` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[userId,name]` on the table `PaymentMethod` will be added. If there are existing duplicate values, this will fail.
  - Made the column `userId` on table `Account` required. This step will fail if there are existing NULL values in that column.
  - Made the column `userId` on table `Category` required. This step will fail if there are existing NULL values in that column.
  - Made the column `userId` on table `Expense` required. This step will fail if there are existing NULL values in that column.
  - Made the column `userId` on table `Income` required. This step will fail if there are existing NULL values in that column.
  - Made the column `userId` on table `Merchant` required. This step will fail if there are existing NULL values in that column.
  - Made the column `userId` on table `PaymentMethod` required. This step will fail if there are existing NULL values in that column.

*/
-- DropIndex
DROP INDEX "Account_name_key";

-- DropIndex
DROP INDEX "Category_name_key";

-- DropIndex
DROP INDEX "Merchant_name_key";

-- DropIndex
DROP INDEX "PaymentMethod_name_key";

-- Fresh database only (shadow DB or a new environment built from migrations):
-- earlier migrations seed 'Santander' and 'Cash' with no owner. With no users and no
-- expenses/incomes yet, those ownerless seed rows are removed. In a real environment the
-- owner backfill (scripts/backfill-owner.ts) must run first; if it didn't, nothing is
-- deleted here and SET NOT NULL below fails, which is the safe outcome.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM "User")
     AND NOT EXISTS (SELECT 1 FROM "Expense")
     AND NOT EXISTS (SELECT 1 FROM "Income") THEN
    DELETE FROM "Account"       WHERE "userId" IS NULL;
    DELETE FROM "Category"      WHERE "userId" IS NULL;
    DELETE FROM "Merchant"      WHERE "userId" IS NULL;
    DELETE FROM "PaymentMethod" WHERE "userId" IS NULL;
  END IF;
END $$;

-- AlterTable
ALTER TABLE "Account" ALTER COLUMN "userId" SET NOT NULL;

-- AlterTable
ALTER TABLE "Category" ALTER COLUMN "userId" SET NOT NULL;

-- AlterTable
ALTER TABLE "Expense" ALTER COLUMN "userId" SET NOT NULL;

-- AlterTable
ALTER TABLE "Income" ALTER COLUMN "userId" SET NOT NULL;

-- AlterTable
ALTER TABLE "Merchant" ALTER COLUMN "userId" SET NOT NULL;

-- AlterTable
ALTER TABLE "PaymentMethod" ALTER COLUMN "userId" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Account_userId_name_key" ON "Account"("userId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "Category_userId_name_key" ON "Category"("userId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "Merchant_userId_name_key" ON "Merchant"("userId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "PaymentMethod_userId_name_key" ON "PaymentMethod"("userId", "name");

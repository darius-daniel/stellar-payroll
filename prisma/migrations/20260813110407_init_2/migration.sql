/*
  Warnings:

  - You are about to drop the column `owner_id` on the `companies` table. All the data in the column will be lost.
  - You are about to alter the column `salary` on the `employees` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Decimal(18,7)`.
  - You are about to alter the column `amount` on the `payroll_payments` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Decimal(18,7)`.
  - The `status` column on the `payroll_payments` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `status` column on the `payroll_runs` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - A unique constraint covering the columns `[company_id,email]` on the table `employees` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "PayrollRunStatus" AS ENUM ('DRAFT', 'PROCESSING', 'COMPLETED', 'FAILED');

-- CreateEnum
CREATE TYPE "PayrollPaymentStatus" AS ENUM ('PROCESSING', 'SUCCESS', 'FAILED');

-- DropForeignKey
ALTER TABLE "companies" DROP CONSTRAINT "companies_owner_id_fkey";

-- DropIndex
DROP INDEX "employees_email_key";

-- AlterTable
ALTER TABLE "companies" DROP COLUMN "owner_id";

-- AlterTable
ALTER TABLE "employees" ALTER COLUMN "salary" SET DATA TYPE DECIMAL(18,7);

-- AlterTable
ALTER TABLE "payroll_payments" ALTER COLUMN "amount" SET DATA TYPE DECIMAL(18,7),
DROP COLUMN "status",
ADD COLUMN     "status" "PayrollPaymentStatus" NOT NULL DEFAULT 'PROCESSING',
ALTER COLUMN "stellarTxHash" DROP NOT NULL;

-- AlterTable
ALTER TABLE "payroll_runs" DROP COLUMN "status",
ADD COLUMN     "status" "PayrollRunStatus" NOT NULL DEFAULT 'PROCESSING';

-- AlterTable
ALTER TABLE "user" ADD COLUMN     "companyId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "employees_company_id_email_key" ON "employees"("company_id", "email");

-- AddForeignKey
ALTER TABLE "user" ADD CONSTRAINT "user_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "companies"("id") ON DELETE SET NULL ON UPDATE CASCADE;

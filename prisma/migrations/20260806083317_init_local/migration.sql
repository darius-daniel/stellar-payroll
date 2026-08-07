/*
  Warnings:

  - You are about to drop the column `payrollRunId` on the `payroll_payments` table. All the data in the column will be lost.
  - Added the required column `employee_id` to the `payroll_payments` table without a default value. This is not possible if the table is not empty.
  - Added the required column `payroll_run_id` to the `payroll_payments` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "payroll_payments" DROP CONSTRAINT "payroll_payments_payrollRunId_fkey";

-- AlterTable
ALTER TABLE "payroll_payments" DROP COLUMN "payrollRunId",
ADD COLUMN     "employee_id" TEXT NOT NULL,
ADD COLUMN     "payroll_run_id" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "payroll_payments" ADD CONSTRAINT "payroll_payments_payroll_run_id_fkey" FOREIGN KEY ("payroll_run_id") REFERENCES "payroll_runs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payroll_payments" ADD CONSTRAINT "payroll_payments_employee_id_fkey" FOREIGN KEY ("employee_id") REFERENCES "employees"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

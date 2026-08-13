"use server";

import { verifySession } from "@/lib/dal";
import { prisma } from "@/lib/prisma";

async function getEmployeeCount(companyId: string) {
  return prisma.employee.count({
    where: {
      companyId,
    },
  });
}

async function getMonthlyPayrollVolume(companyId: string) {
  return await prisma.payrollPayment.aggregate({
    _sum: {
      amount: true,
    },
    where: {
      payrollRun: {
        companyId,
        createdAt: {
          gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
          lt: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1),
        },
      },
    },
  });
}

async function getLastPayrollRun(companyId: string) {
  return await prisma.payrollRun.findFirst({
    where: {
      companyId: companyId,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

async function getTotalPaymentCount(userId: string) {
  return await prisma.payrollPayment.count({
    where: {
      payrollRun: {
        company: { users: { some: { id: userId } } },
      },
    },
  });
}

async function getSuccessfulPaymentCount(userId: string) {
  return await prisma.payrollPayment.count({
    where: {
      payrollRun: { company: { users: { some: { id: userId } } } },
      status: "SUCCESS",
    },
  });
}

export async function getDashboardStats() {
  const { userId } = await verifySession();
  const totalPaymentCount = await getTotalPaymentCount(userId);
  const successfulPaymentCount = await getSuccessfulPaymentCount(userId);

  const successRate = totalPaymentCount
    ? (successfulPaymentCount / totalPaymentCount) * 100
    : 0;

  try {
    const company = await prisma.company.findFirstOrThrow({
      where: {
        users: {
          some: {
            id: userId,
          },
        },
      },
    });
    return {
      employeesCount: await getEmployeeCount(company.id),
      monthlyPayrollVolume: await getMonthlyPayrollVolume(company.id),
      lastPayrollRun: await getLastPayrollRun(company.id),
      paymentSuccessRate: successRate,
    };
  } catch (error) {
    throw new Error("Failed to fetch dashboard stats");
  }
}

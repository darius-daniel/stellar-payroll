"use client";

import { getDashboardStats } from "@/actions/dashboard/getDashboardStats";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { authClient } from "@/lib/auth-client";
import { TrendingUpIcon, TrendingDownIcon } from "lucide-react";
import { useEffect, useState } from "react";

export function SectionCards() {
  const [dashboardStats, setDashboardStats] = useState<Awaited<
    ReturnType<typeof getDashboardStats>
  > | null>(null);
  const [session, setSession] = useState<Awaited<
    ReturnType<typeof authClient.getSession>
  > | null>(null);

  useEffect(() => {
    (async () => {
      const sessionData = await authClient.getSession();
      setSession(sessionData);
    })();
  }, []);

  useEffect(() => {
    if (!session || !session.data?.user.id) return;
    (async () => {
      const stats = await getDashboardStats();
      setDashboardStats(stats);
    })();
  }, []);

  return (
    <div className="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Total Employees</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {dashboardStats?.employeesCount ?? 0}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingUpIcon />
              +8.2%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            On track for this cycle <TrendingUpIcon className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Active employees (including contractors)
          </div>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Monthly Payroll Total</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            ${" "}
            {dashboardStats?.monthlyPayrollVolume._sum.amount
              ? Number(
                  dashboardStats.monthlyPayrollVolume._sum.amount.toString(),
                ).toFixed(2)
              : "0.00"}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingUpIcon />
              +3.1%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Payroll volume this month <TrendingUpIcon className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Total disbursed across employees
          </div>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Last Payroll Run</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {dashboardStats?.lastPayrollRun
              ? new Date(
                  dashboardStats.lastPayrollRun.createdAt,
                ).toLocaleDateString()
              : "N/A"}
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingUpIcon />
              On time
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Reliable payout cadence <TrendingUpIcon className="size-4" />
          </div>
          <div className="text-muted-foreground">
            All payroll items processed
          </div>
        </CardFooter>
      </Card>

      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Payment Success Rate</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {dashboardStats?.paymentSuccessRate.toFixed(2) ?? "N/A"}%
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <TrendingDownIcon />
              -12.5%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Success rate decreased <TrendingDownIcon className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Investigate failed transactions
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}

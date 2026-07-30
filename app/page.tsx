'use client'

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Building2,
  Users,
  Coins,
  Zap,
  Shield,
  Globe,
} from "lucide-react";
import Link from "next/link";
import { Toggle } from "@/components/ui/toggle";
import { ThemeToggle } from "@/components/theme-toggle";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Stellar Payroll
            </span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-muted-foreground">
            <Link
              href="#features"
              className="hover:text-primary transition-colors"
            >
              Features
            </Link>
            <Link
              href="#architecture"
              className="hover:text-primary transition-colors"
            >
              Architecture
            </Link>
            <Link
              href="https://github.com/darius-daniel/stellar-payroll"
              target="_blank"
              className="hover:text-primary transition-colors"
            >
              GitHub
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="hidden sm:inline-flex">
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started</Button>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-24 md:py-32 lg:py-40">
          <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-background to-background -z-10" />
          <div className="container mx-auto px-4 text-center">
            <Badge
              variant="secondary"
              className="mb-6 px-4 py-1.5 text-sm font-medium shadow-sm"
            >
              <span className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Powered by the Stellar Network
              </span>
            </Badge>
            <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl bg-clip-text text-transparent bg-linear-to-r from-foreground to-foreground/70">
              Payroll, settled on-chain
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl leading-relaxed">
              Stellar Payroll is an open-source platform for running payroll and
              paying employees in seconds, with every transaction verifiable on
              the Stellar network
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="h-14 px-8 text-base shadow-lg w-full sm:w-auto"
              >
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 text-base w-full sm:w-auto bg-background/50 backdrop-blur"
              >
                View Documentation
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Everything you need to manage teams
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Modular, open-source boundaries built for scale.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <Card className="border-border/50 bg-background/50 backdrop-blur transition-all hover:shadow-md hover:border-primary/20">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">Company Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground">
                    Easily manage company details, settings, and Stellar wallet
                    configurations across multiple entities.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="border-border/50 bg-background/50 backdrop-blur transition-all hover:shadow-md hover:border-primary/20">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Users className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">Employee Directory</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground">
                    Maintain records of all your employees, including their base
                    salaries and public Stellar wallet addresses.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="border-border/50 bg-background/50 backdrop-blur transition-all hover:shadow-md hover:border-primary/20">
                <CardHeader>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Coins className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">
                    Automated Payroll Runs
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground">
                    Batch process thousands of employee payments securely into a
                    single transaction via the Stellar network.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-12 lg:grid-cols-2 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
                  Why blockchain payroll?
                </h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Zap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">
                        Near-Instant Settlement
                      </h3>
                      <p className="mt-2 text-muted-foreground">
                        Transactions on the Stellar network settle in seconds,
                        allowing your team to get paid immediately rather than
                        waiting days for ACH transfers.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Globe className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">
                        Borderless Payments
                      </h3>
                      <p className="mt-2 text-muted-foreground">
                        Pay contractors in Tokyo, engineers in Berlin, and
                        executives in New York simultaneously without worrying
                        about international wiring fees.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Shield className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">
                        Immutable Transparency
                      </h3>
                      <p className="mt-2 text-muted-foreground">
                        All payments are recorded on the public ledger. You
                        maintain perfect cryptographic proof that payments were
                        executed on time.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 rounded-xl bg-linear-to-r from-primary to-primary/50 opacity-20 blur-2xl" />
                <Card className="relative border-border/50 bg-background/80 shadow-2xl backdrop-blur">
                  <CardHeader>
                    <CardTitle>Recent Payroll Run</CardTitle>
                    <CardDescription>
                      Batch #8492 • Executed today at 09:00 AM
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        {
                          name: "Alice Johnson",
                          role: "Engineering",
                          amount: "5,200 USDC",
                        },
                        {
                          name: "Bob Smith",
                          role: "Design",
                          amount: "4,800 USDC",
                        },
                        {
                          name: "Carol Williams",
                          role: "Marketing",
                          amount: "4,100 USDC",
                        },
                      ].map((employee, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between rounded-lg border p-3 bg-card"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                              {employee.name.charAt(0)}
                            </div>
                            <div>
                              <p className="text-sm font-medium">
                                {employee.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {employee.role}
                              </p>
                            </div>
                          </div>
                          <Badge variant="secondary" className="font-mono">
                            {employee.amount}
                          </Badge>
                        </div>
                      ))}
                      <div className="pt-4 flex justify-between items-center border-t">
                        <span className="text-sm font-medium text-muted-foreground">
                          Status
                        </span>
                        <Badge className="bg-emerald-500 hover:bg-emerald-600">
                          Settled
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/20 py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            <span className="text-lg font-semibold">Stellar Payroll</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Open-source and built for the future of work.
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-foreground">
              Terms
            </Link>
            <Link href="#" className="hover:text-foreground">
              Privacy
            </Link>
            <Link
              href="https://github.com/your-org/stellar-payroll"
              className="hover:text-foreground"
            >
              GitHub
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

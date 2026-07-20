import { Zap } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export default function AuthHeader() {
  return (
    <div className="flex justify-between items-center">
      <Link href="#" className="flex items-center gap-2 font-medium">
        <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <Zap className="size-4" />
        </div>
        Stellar Payroll
      </Link>

      <ThemeToggle />
    </div>
  );
}

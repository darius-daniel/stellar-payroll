import { Zap } from "lucide-react";

export default function Logo() {
  return <span className="flex items-center gap-2 font-bold text-xs w-fit">
    <Zap className="bg-primary fill-accent dark:bg-accent-foreground dark:fill-primary-foreground" /> Stellar Payroll
  </span>
}
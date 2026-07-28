"use client";

import { SunMoon } from "lucide-react";
import { useTheme } from "next-themes";
import { Toggle } from "./ui/toggle";

export function ThemeToggle() {
  const { setTheme } = useTheme();

  return (
    <Toggle
      onClick={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
    >
      <SunMoon />
    </Toggle>
  );
}

"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMounted } from "@/hooks/use-mounted";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();

  if (!mounted) {
    return <Button variant="ghost" size="icon" className="size-9" disabled />;
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label="테마 변경"
    >
      {theme === "dark" ? (
        <Sun className="size-4 rotate-0 scale-100 transition-all" />
      ) : (
        <Moon className="size-4 -rotate-90 scale-0 transition-all" />
      )}
    </Button>
  );
}

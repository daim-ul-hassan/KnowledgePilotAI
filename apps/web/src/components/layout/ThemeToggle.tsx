"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";

export function ThemeToggle() {
  const [darkMode] = useState(true);

  return (
    <Button variant="secondary" aria-label="Toggle theme">
      {darkMode ? "Dark" : "Light"}
    </Button>
  );
}


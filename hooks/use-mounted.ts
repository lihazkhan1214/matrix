"use client";

import { useEffect, useState } from "react";

/**
 * Avoids hydration mismatches for values that differ between server and client renders.
 */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

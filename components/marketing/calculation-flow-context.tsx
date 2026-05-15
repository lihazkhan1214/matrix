"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { HeroTabKey } from "@/lib/constants/hero-tab-media";
import type { CalculationPreviewSuccess } from "@/types/calculation";

type SubmitPreviewResult = { success: true } | { success: false; error: string };

type FlowValue = {
  submitPreview: (mode: HeroTabKey, body: Record<string, unknown>) => Promise<SubmitPreviewResult>;
  loading: boolean;
  error: string | null;
  result: CalculationPreviewSuccess["data"] | null;
  clear: () => void;
  resultsRef: React.RefObject<HTMLDivElement | null>;
};

const CalculationFlowContext = createContext<FlowValue | null>(null);

export function useCalculationFlow() {
  const ctx = useContext(CalculationFlowContext);
  if (!ctx) {
    throw new Error("useCalculationFlow must be used within CalculationFlowProvider");
  }
  return ctx;
}

export function CalculationFlowProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CalculationPreviewSuccess["data"] | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const clear = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  const submitPreview = useCallback(async (mode: HeroTabKey, body: Record<string, unknown>) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, ...body }),
      });
      const json = (await res.json()) as CalculationPreviewSuccess | { ok: false; error?: string };

      if (!res.ok || !json.ok) {
        const err = "error" in json && json.error ? json.error : "Preview failed";
        setError(err);
        setResult(null);
        return { success: false as const, error: err };
      }

      setResult(json.data);
      requestAnimationFrame(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return { success: true as const };
    } catch {
      const err = "Network error — try again.";
      setError(err);
      setResult(null);
      return { success: false as const, error: err };
    } finally {
      setLoading(false);
    }
  }, []);

  const value = useMemo(
    () => ({ submitPreview, loading, error, result, clear, resultsRef }),
    [submitPreview, loading, error, result, clear],
  );

  return <CalculationFlowContext.Provider value={value}>{children}</CalculationFlowContext.Provider>;
}

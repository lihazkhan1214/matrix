"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { matrixDobSchema, type MatrixDobInput } from "@/lib/validations/matrix";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type HistoryItem = {
  id: string;
  dateOfBirth: string;
  createdAt: string;
  label: string;
};

const dummyHistory: HistoryItem[] = [
  {
    id: "local-1",
    dateOfBirth: "1992-03-18",
    createdAt: new Date().toISOString(),
    label: "Morning reading",
  },
  {
    id: "local-2",
    dateOfBirth: "1987-11-02",
    createdAt: new Date().toISOString(),
    label: "Follow-up snapshot",
  },
];

function apiErrorMessage(data: unknown, fallback: string) {
  if (!data || typeof data !== "object") return fallback;
  const err = (data as { error?: unknown }).error;
  if (typeof err === "string") return err;
  if (err && typeof err === "object" && "message" in err && typeof (err as { message: unknown }).message === "string") {
    return (err as { message: string }).message;
  }
  return fallback;
}

export function MatrixWorkbench() {
  const [resultLoading, setResultLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [historyError, setHistoryError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>(dummyHistory);
  const [placeholderResult, setPlaceholderResult] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const form = useForm<MatrixDobInput>({
    resolver: zodResolver(matrixDobSchema),
    defaultValues: { dateOfBirth: "" },
  });

  useEffect(() => {
    let cancelled = false;
    async function loadHistory() {
      setHistoryLoading(true);
      setHistoryError(null);
      try {
        const res = await fetch("/api/history");
        const data = await res.json();
        if (!res.ok) {
          throw new Error(apiErrorMessage(data, "Could not load history"));
        }
        const rawItems = (data as { data?: { items?: unknown } }).data?.items;
        const items = Array.isArray(rawItems) ? rawItems : [];
        if (!cancelled && items.length) {
          setHistory(
            items.map((item: Record<string, unknown>, index: number) => {
              const dob = typeof item.dateOfBirth === "string" ? item.dateOfBirth : "";
              const result = item.result as { note?: string } | undefined;
              const label =
                typeof result?.note === "string" ? result.note : "Matrix reading";
              return {
                id: String(item.id ?? `history-${index}`),
                dateOfBirth: dob.includes("T") ? dob.slice(0, 10) : dob,
                createdAt: typeof item.createdAt === "string" ? item.createdAt : new Date().toISOString(),
                label,
              };
            })
          );
        }
      } catch (e) {
        if (!cancelled) {
          setHistoryError(e instanceof Error ? e.message : "History request failed");
        }
      } finally {
        if (!cancelled) setHistoryLoading(false);
      }
    }
    void loadHistory();
    return () => {
      cancelled = true;
    };
  }, []);

  const formattedHistory = useMemo(
    () =>
      history.map((item) => ({
        ...item,
        createdLabel: new Date(item.createdAt).toLocaleString(),
      })),
    [history]
  );

  function onSubmit(values: MatrixDobInput) {
    startTransition(async () => {
      setResultLoading(true);
      setPlaceholderResult(null);
      try {
        const res = await fetch("/api/calculate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ dateOfBirth: values.dateOfBirth }),
        });
        const data = (await res.json()) as {
          message?: string;
          data?: { placeholderResult?: { summary?: string } };
        };
        if (!res.ok) throw new Error(apiErrorMessage(data, "Calculation failed"));
        const summary = data.data?.placeholderResult?.summary;
        const text =
          typeof summary === "string"
            ? summary
            : typeof data.message === "string"
              ? data.message
              : "Placeholder response received.";
        setPlaceholderResult(text);
        toast.success("Calculation request completed (placeholder).");
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Something went wrong");
      } finally {
        setResultLoading(false);
      }
    });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Matrix</h1>
        <p className="mt-1 text-muted-foreground">
          UI-only flow with API placeholders—drop in real calculations when you are ready.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Date of birth</CardTitle>
            <CardDescription>This form only validates input; no matrix math yet.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
              <div className="space-y-2">
                <Label htmlFor="dob">Date</Label>
                <Input id="dob" type="date" disabled={pending} {...form.register("dateOfBirth")} />
                {form.formState.errors.dateOfBirth ? (
                  <p className="text-sm text-destructive">
                    {form.formState.errors.dateOfBirth.message}
                  </p>
                ) : null}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button type="submit" disabled={pending}>
                  {pending ? (
                    <>
                      <Loader2 className="animate-spin" />
                      Running…
                    </>
                  ) : (
                    "Run placeholder calculation"
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={pending}
                  onClick={() => {
                    startTransition(async () => {
                      try {
                        const res = await fetch("/api/save", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ note: "placeholder" }),
                        });
                        const data = await res.json();
                        if (!res.ok) throw new Error(apiErrorMessage(data, "Save failed"));
                        toast.success("Save endpoint acknowledged (placeholder).");
                      } catch (e) {
                        toast.error(e instanceof Error ? e.message : "Save failed");
                      }
                    });
                  }}
                >
                  Test save API
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Result preview</CardTitle>
            <CardDescription>Static layout until real results stream in.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {resultLoading ? (
              <div className="flex items-center gap-2 rounded-lg border border-dashed border-border px-3 py-6 text-sm text-muted-foreground">
                <Loader2 className="size-4 animate-spin" />
                Waiting for placeholder response…
              </div>
            ) : placeholderResult ? (
              <div className="rounded-lg border border-border bg-muted/40 p-4 text-sm leading-relaxed">
                {placeholderResult}
              </div>
            ) : (
              <div className="rounded-lg border border-dashed border-border px-3 py-6 text-sm text-muted-foreground">
                Submit the form to see a dummy JSON message from{" "}
                <span className="font-mono text-xs">/api/calculate</span>.
              </div>
            )}
            <div className="grid grid-cols-3 gap-2 text-center text-xs text-muted-foreground">
              {["Core", "Soul", "Output"].map((label) => (
                <div key={label} className="rounded-md border border-border/70 bg-card px-2 py-3">
                  <p className="font-semibold text-foreground">—</p>
                  <p>{label}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle>History</CardTitle>
            <CardDescription>Loads dummy data from the API, with graceful UI states.</CardDescription>
          </div>
          {historyLoading ? (
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              <Loader2 className="size-3 animate-spin" />
              Loading
            </span>
          ) : null}
        </CardHeader>
        <CardContent className="space-y-3">
          {historyError ? (
            <p
              role="alert"
              className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
            >
              {historyError}
            </p>
          ) : null}
          <ul className="divide-y divide-border rounded-lg border border-border">
            {formattedHistory.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground">DOB {item.dateOfBirth}</p>
                </div>
                <p className="text-xs text-muted-foreground">{item.createdLabel}</p>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  );
}

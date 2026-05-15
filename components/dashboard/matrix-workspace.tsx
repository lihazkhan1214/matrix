"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { matrixDobSchema, type MatrixDobInput } from "@/lib/validations/matrix";
import { DUMMY_MATRIX_HISTORY } from "@/lib/constants/matrix-history";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormField } from "@/components/forms/form-field";
import { Skeleton } from "@/components/ui/skeleton";

export function MatrixWorkspace() {
  const [previewLoading, setPreviewLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [previewJson, setPreviewJson] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useForm<MatrixDobInput>({
    resolver: zodResolver(matrixDobSchema),
    defaultValues: { dateOfBirth: "" },
  });

  async function handlePreview(values: MatrixDobInput) {
    setPreviewLoading(true);
    setErrorMessage(null);
    setPreviewJson(null);
    try {
      const res = await fetch("/api/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "Personal",
          name: "Dashboard preview",
          dateOfBirth: values.dateOfBirth,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMessage(json?.error ?? "Preview failed.");
        toast.error("Could not preview (placeholder).");
        return;
      }
      setPreviewJson(JSON.stringify(json, null, 2));
      toast.message("Preview ready", { description: "This response is a structured placeholder." });
    } catch {
      setErrorMessage("Network error while previewing.");
      toast.error("Network error.");
    } finally {
      setPreviewLoading(false);
    }
  }

  async function handleSave(values: MatrixDobInput) {
    setSaveLoading(true);
    setErrorMessage(null);
    try {
      const res = await fetch("/api/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dateOfBirth: values.dateOfBirth }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMessage(json?.error ?? "Save failed.");
        toast.error("Could not save (placeholder).");
        return;
      }
      toast.success("Save acknowledged (placeholder).");
    } catch {
      setErrorMessage("Network error while saving.");
      toast.error("Network error.");
    } finally {
      setSaveLoading(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
      <motion.div layout className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Date of birth</CardTitle>
            <CardDescription>UI-only scaffold — domain calculations plug in later.</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              className="space-y-6"
              onSubmit={form.handleSubmit(async (values) => {
                await handlePreview(values);
              })}
            >
              <FormField id="dateOfBirth" label="Date of birth" error={form.formState.errors.dateOfBirth?.message}>
                <Input id="dateOfBirth" type="date" disabled={previewLoading || saveLoading} {...form.register("dateOfBirth")} />
              </FormField>

              {errorMessage ? (
                <div
                  role="alert"
                  className="rounded-lg border border-destructive/40 bg-destructive/5 px-3 py-2 text-sm text-destructive"
                >
                  {errorMessage}
                </div>
              ) : null}

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button type="submit" disabled={previewLoading || saveLoading}>
                  {previewLoading ? "Previewing…" : "Preview calculation"}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  disabled={previewLoading || saveLoading}
                  onClick={form.handleSubmit(async (values) => {
                    await handleSave(values);
                  })}
                >
                  {saveLoading ? "Saving…" : "Save placeholder"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent readings</CardTitle>
            <CardDescription>Static list for layout — swap for live history.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {DUMMY_MATRIX_HISTORY.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="rounded-lg border bg-background px-4 py-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium">{item.label}</p>
                  <span className="text-xs text-muted-foreground">{item.dateOfBirth}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{item.snippet}</p>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      <Card className="lg:sticky lg:top-24">
        <CardHeader>
          <CardTitle>Matrix preview</CardTitle>
          <CardDescription>Structured JSON placeholder from /api/calculate.</CardDescription>
        </CardHeader>
        <CardContent>
          {previewLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-28 w-full" />
            </div>
          ) : previewJson ? (
            <pre className="max-h-[420px] overflow-auto rounded-lg bg-muted/60 p-4 text-xs leading-relaxed">
              {previewJson}
            </pre>
          ) : (
            <div className="rounded-lg border border-dashed bg-muted/30 p-6 text-sm text-muted-foreground">
              Run a preview to see the API response shape. No calculation logic is executed yet.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

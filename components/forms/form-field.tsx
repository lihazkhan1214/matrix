import type { ReactNode } from "react";
import { Label } from "@/components/ui/label";
import { FieldError } from "@/components/forms/field-error";
import { cn } from "@/lib/utils";

type FormFieldProps = {
  id: string;
  label: string;
  description?: string;
  error?: string;
  children: ReactNode;
  className?: string;
};

export function FormField({ id, label, description, error, children, className }: FormFieldProps) {
  return (
    <div className={cn("grid gap-2", className)}>
      <div className="grid gap-1.5">
        <Label htmlFor={id}>{label}</Label>
        {description ? <p className="text-xs text-muted-foreground">{description}</p> : null}
      </div>
      {children}
      <FieldError message={error} />
    </div>
  );
}

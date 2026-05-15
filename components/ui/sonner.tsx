"use client";

import type { ComponentProps } from "react";
import { Toaster as SonnerToaster } from "sonner";

type SonnerProps = ComponentProps<typeof SonnerToaster>;

export function Toaster(props: SonnerProps) {
  return <SonnerToaster {...props} />;
}

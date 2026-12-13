import type { ReactNode } from "react";

type FormFieldProps = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
};

export function FormField({ id, label, hint, error, required = false, children }: FormFieldProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-base font-medium text-foreground">
        {label}{required && <><span aria-hidden="true" className="ml-1 text-accent">*</span><span className="sr-only"> required</span></>}
      </label>
      {children}
      {hint && <p id={`${id}-hint`} className="text-sm leading-6 text-muted">{hint}</p>}
      {error && <p id={`${id}-error`} role="alert" className="text-sm font-medium text-accent">{error}</p>}
    </div>
  );
}

export function controlDescriptionId(id: string, error?: string, hint?: string) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

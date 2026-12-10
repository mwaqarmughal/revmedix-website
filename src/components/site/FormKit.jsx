import React from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { Label } from '@/components/ui/label';

export function Field({ id, label, required, error, hint, className = '', children }) {
  return (
    <div className={`grid gap-2 ${className}`}>
      <Label htmlFor={id}>{label}{required ? ' *' : ''}</Label>
      {children}
      {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
      {error && (
        <p id={`${id}-err`} role="alert" className="flex items-center gap-1.5 text-xs font-medium text-destructive">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export const invalidCls = (err) => (err ? 'border-destructive focus-visible:ring-destructive' : '');

/* Hidden anti-spam field. Real visitors never see or fill it. */
export function Honeypot() {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
      <label>Leave this empty<input type="text" name="company_website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}

export function ErrorBanner({ message }) {
  if (!message) return null;
  return (
    <div role="alert" className="mt-5 flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.2} />
      <span>{message}</span>
    </div>
  );
}

export function SubmitButton({ submitting, children }) {
  return (
    <button
      type="submit"
      disabled={submitting}
      className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-foreground shadow-sm transition-all hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
    >
      {submitting ? (<><Loader2 className="h-4 w-4 animate-spin" />Sending…</>) : (<><Send className="h-4 w-4" strokeWidth={2.2} />{children}</>)}
    </button>
  );
}

export function SuccessPanel({ title, text, again, onReset }) {
  return (
    <div role="status" className="flex min-h-[22rem] flex-col items-center justify-center rounded-2xl border border-border bg-card p-10 text-center shadow-sm">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
        <CheckCircle2 className="h-7 w-7 text-primary" strokeWidth={2} />
      </span>
      <h3 className="mt-5 font-display text-2xl font-semibold text-foreground">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{text}</p>
      <button type="button" onClick={onReset} className="mt-6 text-sm font-semibold text-primary underline-offset-4 hover:underline">{again}</button>
    </div>
  );
}

export const PHI_NOTE = 'Please do not include patient names or other protected health information in this form.';

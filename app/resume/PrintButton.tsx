"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      data-testid="resume-print"
      className="inline-flex min-h-[44px] items-center rounded-lg border border-edge px-4 font-mono text-sm text-cream transition-colors hover:border-accent hover:text-accent"
    >
      Save as PDF / Print
    </button>
  );
}

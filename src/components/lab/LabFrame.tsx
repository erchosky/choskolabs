import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Marco visual para los laboratorios ficticios. Da un aspecto "de web real"
 * (claro, con marca propia) distinto del portal oscuro, e incluye una barra
 * discreta que recuerda que es un entorno de ChoskoLabs.
 */
export function LabFrame({
  brand,
  accent = "#2563eb",
  backHref,
  children,
  nav,
}: {
  brand: string;
  accent?: string;
  backHref: string;
  children: ReactNode;
  nav?: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800" style={{ ["--brand" as string]: `color-mix(in srgb, ${accent} 78%, black)` }}>
      <div className="bg-slate-900 px-4 py-1.5 text-center text-xs text-slate-300">
        Entorno de laboratorio ChoskoLabs · datos ficticios ·{" "}
        <Link href={backHref} className="underline hover:text-white">
          volver al nivel
        </Link>
      </div>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <span className="text-lg font-bold" style={{ color: "var(--brand)" }}>
            {brand}
          </span>
          {nav}
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-8">{children}</main>
    </div>
  );
}


import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "404 | Julio Bastidas" };

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6">
      <div className="max-w-xl">
        <p className="font-mono text-sm text-muted">julio@portfolio:~$ <span className="text-accent">cd /esta-pagina</span></p>
        <p className="mt-2 font-mono text-sm text-muted">bash: cd: /esta-pagina: No such file or directory</p>
        <h1 className="mt-8 text-7xl font-semibold tracking-[-0.04em] md:text-9xl">404</h1>
        <p className="mt-4 text-xl">Esta página no existe o se ha movido.</p>
        <p className="text-muted">This page does not exist or has moved.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="rounded-full bg-accent px-6 py-2.5 font-medium text-onaccent transition-opacity hover:opacity-90">Volver al inicio</Link>
          <Link href="/en" className="chip px-6 py-2.5 font-medium">Back to home</Link>
        </div>
      </div>
    </main>
  );
}

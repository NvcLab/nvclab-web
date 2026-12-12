import { Activity, ArrowUpRight, Terminal } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-emerald-500 focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-zinc-950 focus:outline-none"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          translate="no"
        >
          <span className="flex size-8 items-center justify-center rounded-lg border border-border bg-card transition-colors group-hover:border-emerald-500/50">
            <svg
              viewBox="0 0 64 64"
              width="20"
              height="20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M14 48V16L36 48V16"
                stroke="currentColor"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M50 16V39C50 43.9706 45.9706 48 41 48"
                stroke="#10B981"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <circle cx="50" cy="16" r="4" fill="#10B981" />
            </svg>
          </span>
          <span className="text-base font-semibold tracking-tight text-foreground">
            NvcLab
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          <a
            href="#products"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Products
          </a>
          <a
            href="#architecture"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Architecture
          </a>
          <a
            href="#open-source"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Open Source
          </a>
          <a
            href="https://status.nvclab.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-emerald-400 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Activity className="size-3.5 text-emerald-400" aria-hidden="true" />
            Status
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/NVCLab"
            target="_blank"
            rel="noreferrer"
            className={cn(
              buttonVariants({ variant: 'outline', size: 'sm' }),
              'border-border/80 bg-card/60 hover:bg-accent',
            )}
          >
            <Terminal className="size-3.5" aria-hidden="true" />
            <span translate="no">GitHub</span>
            <ArrowUpRight className="size-3.5 opacity-70" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}

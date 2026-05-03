import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface DialogPatternProps {
  children?: ReactNode;
  className?: string;
  description?: ReactNode;
  footer?: ReactNode;
  title: ReactNode;
}

export function DialogPattern({
  children,
  className,
  description,
  footer,
  title,
}: DialogPatternProps) {
  return (
    <section
      className={cn(
        "rounded-3xl border border-surface-border bg-elevated/95 p-6 text-copy-primary shadow-2xl shadow-base backdrop-blur",
        className,
      )}
    >
      <div>
        <h2 className="text-lg font-semibold leading-7">{title}</h2>
        {description ? (
          <p className="mt-2 text-sm leading-6 text-copy-secondary">
            {description}
          </p>
        ) : null}
      </div>

      {children ? <div className="mt-6">{children}</div> : null}

      {footer ? (
        <footer className="mt-6 flex items-center justify-end gap-3">
          {footer}
        </footer>
      ) : null}
    </section>
  );
}

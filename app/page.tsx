import { EditorLayout } from "@/components/editor/editor-layout";
import { NODE_COLORS } from "@/types/canvas";

export default function Home() {
  const canvasNodes = [
    {
      className: "absolute left-4 top-8",
      color: NODE_COLORS[0],
      eyebrow: "edge",
      label: "Web app",
      shape: "rounded-2xl",
    },
    {
      className: "absolute left-64 top-24",
      color: NODE_COLORS[1],
      label: "API gateway",
      shape: "rounded-full",
    },
    {
      className: "absolute left-32 top-64",
      color: NODE_COLORS[2],
      label: "Order service",
      shape: "rounded-2xl",
    },
    {
      className: "absolute right-10 top-56",
      color: NODE_COLORS[7],
      label: "Event stream",
      shape: "rounded-2xl",
    },
    {
      className: "absolute bottom-12 left-80",
      color: NODE_COLORS[3],
      label: "Postgres",
      shape: "rounded-2xl",
    },
  ];

  return (
    <EditorLayout>
      <section className="grid min-h-[calc(100vh-3.5rem)] grid-cols-1 lg:grid-cols-[1fr_22rem]">
        <div className="relative min-h-[32rem] overflow-hidden bg-base">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border-default)_1px,transparent_1px),linear-gradient(to_bottom,var(--border-default)_1px,transparent_1px)] bg-[size:48px_48px] opacity-30" />
          <div className="absolute left-1/2 top-1/2 h-[32rem] w-[44rem] -translate-x-1/2 -translate-y-1/2">
            {canvasNodes.map((node) => (
              <div
                className={`${node.className} ${node.shape} border border-surface-border px-5 py-4 shadow-2xl shadow-base`}
                key={node.label}
                style={{
                  backgroundColor: node.color.fill,
                  color: node.color.text,
                }}
              >
                {node.eyebrow ? (
                  <p className="font-mono text-xs text-brand">
                    {node.eyebrow}
                  </p>
                ) : null}
                <p className="text-sm font-semibold">{node.label}</p>
              </div>
            ))}

            <svg
              aria-hidden="true"
              className="absolute inset-0 h-full w-full text-copy-primary"
              fill="none"
              viewBox="0 0 704 512"
            >
              <path
                d="M126 79 C220 79 225 128 296 143"
                stroke="currentColor"
                strokeOpacity="0.72"
              />
              <path
                d="M356 165 C334 225 255 225 212 273"
                stroke="currentColor"
                strokeOpacity="0.72"
              />
              <path
                d="M398 176 C465 205 485 244 553 272"
                stroke="currentColor"
                strokeOpacity="0.72"
              />
              <path
                d="M234 322 C288 363 329 383 389 418"
                stroke="currentColor"
                strokeOpacity="0.72"
              />
            </svg>
          </div>
        </div>

        <aside className="border-t border-surface-border bg-surface/80 p-4 lg:border-l lg:border-t-0">
          <div className="rounded-2xl border border-surface-border bg-elevated p-4">
            <p className="text-sm font-medium text-ai-text">AI prompt</p>
            <div className="mt-3 rounded-2xl border border-surface-border bg-subtle p-3">
              <p className="text-sm leading-6 text-copy-secondary">
                Add fraud checks, async payment capture, and a generated spec
                outline for the checkout flow.
              </p>
            </div>
            <button
              className="mt-4 w-full rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-brand-contrast transition hover:opacity-90"
              type="button"
            >
              Generate architecture
            </button>
          </div>
        </aside>
      </section>
    </EditorLayout>
  );
}

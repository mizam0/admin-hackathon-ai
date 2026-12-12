import { ArrowClockwise, CheckCircle, WarningCircle } from "@phosphor-icons/react/dist/ssr";
import type { ReactNode } from "react";

export function EmptyState({ title, hint }: { title: string; hint?: string }) {
    return (
        <div className="card flex flex-col items-center gap-3 px-6 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10 text-accent">
                <CheckCircle size={28} />
            </span>
            <p className="text-lg font-medium">{title}</p>
            {hint && <p className="max-w-sm text-sm text-muted">{hint}</p>}
        </div>
    );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
    return (
        <div className="card flex flex-col items-center gap-3 border-danger/30 px-6 py-12 text-center">
            <WarningCircle size={32} className="text-danger" />
            <p className="text-sm text-white/80">{message}</p>
            {onRetry && (
                <button onClick={onRetry} className="btn-outline">
                    <ArrowClockwise size={16} />
                    Повторить
                </button>
            )}
        </div>
    );
}

export function Section({
    title,
    action,
    children,
}: {
    title: string;
    action?: ReactNode;
    children: ReactNode;
}) {
    return (
        <section className="card p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-sm font-semibold tracking-wide text-white/60 uppercase">{title}</h2>
                {action}
            </div>
            {children}
        </section>
    );
}

export function Fact({ label, value }: { label: string; value: ReactNode }) {
    return (
        <div className="min-w-0">
            <dt className="text-xs text-white/40">{label}</dt>
            <dd className="mt-1 text-sm break-words">{value ?? "—"}</dd>
        </div>
    );
}

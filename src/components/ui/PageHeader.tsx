import type { ReactNode } from "react";

type Props = { eyebrow?: string; title: string; description?: string; actions?: ReactNode };

export default function PageHeader({ eyebrow, title, description, actions }: Props) {
    return (
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
                {eyebrow && <p className="eyebrow">{eyebrow}</p>}
                <h1 className="mt-1 text-3xl font-semibold tracking-tight">{title}</h1>
                {description && <p className="mt-2 max-w-2xl text-sm text-muted">{description}</p>}
            </div>
            {actions && <div className="flex items-center gap-3">{actions}</div>}
        </div>
    );
}

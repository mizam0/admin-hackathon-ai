import { TONE_CLASS, type StatusMeta } from "@/lib/status";

export default function StatusPill({ meta }: { meta: StatusMeta }) {
    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium whitespace-nowrap ${TONE_CLASS[meta.tone]}`}
        >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {meta.label}
        </span>
    );
}

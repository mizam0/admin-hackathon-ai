"use client";

import { Check, X } from "@phosphor-icons/react";
import { useState } from "react";

import { appealsApi } from "@/api/queues";
import NoteDialog from "@/components/ui/NoteDialog";
import StatusPill from "@/components/ui/StatusPill";
import { useAction } from "@/hooks/useAction";
import { formatDateTime, formatPercent, timeAgo } from "@/lib/format";
import { DISCIPLINE } from "@/lib/status";
import type { Appeal } from "@/types/queues";

type Props = { appeal: Appeal; onResolved: () => void };

export default function AppealCard({ appeal: a, onResolved }: Props) {
    const [approve, setApprove] = useState<boolean | null>(null);
    const { pending, run } = useAction({
        success: approve ? "Бан снят" : "Апелляция отклонена",
    });

    return (
        <article className="card p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                    <h2 className="text-lg font-semibold">{a.specialist.displayName ?? "Без имени"}</h2>
                    <p className="mt-1 text-xs text-white/40">
                        {a.specialist.user.email} · коэффициент {formatPercent(a.specialist.coefficient)} · подана{" "}
                        {timeAgo(a.createdAt)}
                    </p>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => setApprove(false)} className="btn-danger">
                        <X size={16} weight="bold" />
                        Отклонить
                    </button>
                    <button onClick={() => setApprove(true)} className="btn">
                        <Check size={16} weight="bold" />
                        Снять бан
                    </button>
                </div>
            </div>

            <div className="mt-5 rounded-xl border border-white/8 bg-white/3 p-4">
                <p className="text-xs text-white/40">Текст апелляции</p>
                <p className="mt-1 text-sm leading-6 whitespace-pre-wrap text-white/80">{a.text}</p>
            </div>

            {a.specialist.disciplines.length > 0 && (
                <div className="mt-5">
                    <p className="mb-3 text-sm text-white/60">История нарушений</p>
                    <ul className="space-y-2">
                        {a.specialist.disciplines.map((d) => (
                            <li key={d.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                                <StatusPill meta={DISCIPLINE[d.type]} />
                                <span className="text-xs text-white/35">{formatDateTime(d.createdAt)}</span>
                                {d.note && <span className="min-w-0 text-white/60">{d.note}</span>}
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <NoteDialog
                open={approve !== null}
                onClose={() => setApprove(null)}
                title={approve ? "Снять бан" : "Отклонить апелляцию"}
                label="Комментарий для исполнителя"
                submitLabel={approve ? "Снять бан" : "Отклонить"}
                danger={!approve}
                pending={pending}
                onSubmit={async (note) => {
                    if (approve === null) return;
                    if (await run(() => appealsApi.resolve(a.id, approve, note))) {
                        setApprove(null);
                        onResolved();
                    }
                }}
            >
                <p className="text-sm text-white/60">
                    {approve
                        ? "Бан будет снят, а предупреждения обнулены."
                        : "Исполнитель останется заблокированным и сможет подать новую апелляцию через 30 дней."}
                </p>
            </NoteDialog>
        </article>
    );
}

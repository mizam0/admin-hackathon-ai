"use client";

import { CheckCircle, Eye, Play } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";

import { trainingApi } from "@/api/queues";
import StatusPill from "@/components/ui/StatusPill";
import { useAction } from "@/hooks/useAction";
import { formatDateTime, timeAgo } from "@/lib/format";
import { TRAINING_STATUS } from "@/lib/status";
import type { TrainingItem } from "@/types/queues";
import TrainingDialog from "./TrainingDialog";

type Props = { item: TrainingItem; onChanged: () => void };

export default function TrainingCard({ item, onChanged }: Props) {
    const [open, setOpen] = useState(false);
    const start = useAction({ success: "Обучение взято в работу" });

    const onStart = async () => {
        if (await start.run(() => trainingApi.start(item.id))) onChanged();
    };

    return (
        <article className="card p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                    <StatusPill meta={TRAINING_STATUS[item.status]} />
                    <Link
                        href={`/orders/${item.order.id}`}
                        className="mt-3 block text-lg font-semibold transition hover:text-accent"
                    >
                        {item.order.title ?? "Заказ без названия"}
                    </Link>
                    <p className="mt-1 text-sm text-white/60">
                        {item.traineeName} · {item.traineePhone}
                    </p>
                    <p className="mt-1 text-xs text-white/35">
                        Заявка {formatDateTime(item.createdAt)} ({timeAgo(item.createdAt)})
                        {item.completedAt && ` · проведено ${formatDateTime(item.completedAt)}`}
                    </p>
                </div>

                <div className="flex gap-3">
                    <button onClick={() => setOpen(true)} className="btn-outline">
                        {item.status === "DONE" ? <Eye size={16} /> : <CheckCircle size={16} />}
                        {item.status === "DONE" ? "Подробнее" : "Карточка"}
                    </button>
                    {item.status === "PENDING" && (
                        <button onClick={onStart} disabled={start.pending} className="btn">
                            <Play size={16} weight="fill" />
                            Взять в работу
                        </button>
                    )}
                </div>
            </div>

            {item.adminNote && (
                <p className="mt-4 rounded-xl border border-white/8 bg-white/3 p-3 text-sm text-white/70">
                    {item.adminNote}
                </p>
            )}

            <TrainingDialog item={item} open={open} onClose={() => setOpen(false)} onChanged={onChanged} />
        </article>
    );
}

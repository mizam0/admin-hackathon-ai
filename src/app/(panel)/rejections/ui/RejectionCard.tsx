"use client";

import { ArrowUUpLeft, CheckCircle, DownloadSimple } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";

import { ordersApi } from "@/api/orders";
import { rejectionsApi } from "@/api/queues";
import NoteDialog from "@/components/ui/NoteDialog";
import StatusPill from "@/components/ui/StatusPill";
import { useAction } from "@/hooks/useAction";
import { DELIVERY_STATUS } from "@/lib/status";
import type { Rejection } from "@/types/queues";

type Props = { rejection: Rejection; onResolved: () => void };

export default function RejectionCard({ rejection: r, onResolved }: Props) {
    const [justified, setJustified] = useState<boolean | null>(null);
    const resolve = useAction({
        success: justified ? "Работа возвращена на доработку" : "Заказ закрыт как выполненный",
    });
    const download = useAction();

    const open = (id: string) =>
        download.run(async () => {
            const { url } = await ordersApi.download(id);
            window.open(url, "_blank", "noopener,noreferrer");
        });

    return (
        <article className="card p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                    <Link href={`/orders/${r.id}`} className="text-lg font-semibold transition hover:text-accent">
                        {r.title ?? "Заказ без названия"}
                    </Link>
                    <p className="mt-1 text-xs text-white/40">Отклонений бизнесом: {r.businessRejectCount}</p>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => setJustified(false)} className="btn-outline">
                        <CheckCircle size={16} />
                        Работа выполнена
                    </button>
                    <button onClick={() => setJustified(true)} className="btn">
                        <ArrowUUpLeft size={16} weight="bold" />
                        Вернуть на доработку
                    </button>
                </div>
            </div>

            {r.technicalSpec && (
                <details className="mt-4">
                    <summary className="cursor-pointer text-sm text-white/50 transition hover:text-white">
                        Техническое задание
                    </summary>
                    <p className="mt-3 text-sm leading-6 whitespace-pre-wrap text-white/65">{r.technicalSpec}</p>
                </details>
            )}

            <ul className="mt-5 space-y-3">
                {r.deliveries.map((d) => (
                    <li key={d.id} className="rounded-xl border border-white/8 bg-white/3 p-4 text-sm">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <StatusPill meta={DELIVERY_STATUS[d.status]} />
                            <button
                                onClick={() => open(d.id)}
                                disabled={download.pending}
                                className="btn-outline px-3! py-2!"
                            >
                                <DownloadSimple size={16} />
                                Скачать
                            </button>
                        </div>
                        {d.comment && (
                            <p className="mt-3 text-white/70">
                                <span className="text-white/40">Исполнитель: </span>
                                {d.comment}
                            </p>
                        )}
                        {d.rejectReason && (
                            <p className="mt-2 text-danger">
                                <span className="text-white/40">Замечания бизнеса: </span>
                                {d.rejectReason}
                            </p>
                        )}
                        {d.aiNotes != null && (
                            <pre className="mt-2 font-mono text-xs break-words whitespace-pre-wrap text-white/50">
                                {typeof d.aiNotes === "string" ? d.aiNotes : JSON.stringify(d.aiNotes, null, 2)}
                            </pre>
                        )}
                    </li>
                ))}
            </ul>

            <NoteDialog
                open={justified !== null}
                onClose={() => setJustified(null)}
                title={justified ? "Вернуть на доработку" : "Признать работу выполненной"}
                label="Комментарий к решению"
                submitLabel="Подтвердить"
                pending={resolve.pending}
                onSubmit={async (note) => {
                    if (justified === null) return;
                    const ok = await resolve.run(() => rejectionsApi.resolve(r.id, justified, note));
                    if (ok) {
                        setJustified(null);
                        onResolved();
                    }
                }}
            >
                <p className="text-sm text-white/60">
                    {justified
                        ? "Замечания бизнеса обоснованы: исполнитель получит заказ на доработку."
                        : "Замечания необоснованны: заказ считается выполненным, исполнителю уйдёт выплата."}
                </p>
            </NoteDialog>
        </article>
    );
}

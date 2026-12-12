"use client";

import { DownloadSimple, FileZip } from "@phosphor-icons/react";

import { ordersApi } from "@/api/orders";
import { Section } from "@/components/ui/States";
import StatusPill from "@/components/ui/StatusPill";
import { useAction } from "@/hooks/useAction";
import { formatBytes, formatDateTime } from "@/lib/format";
import { DELIVERY_STATUS } from "@/lib/status";
import type { OrderDelivery } from "@/types/order";

export default function OrderDeliveries({ deliveries }: { deliveries: OrderDelivery[] }) {
    return (
        <Section title={`Сдачи работы · ${deliveries.length}`}>
            {deliveries.length === 0 ? (
                <p className="text-sm text-muted">Исполнитель ещё ничего не сдавал.</p>
            ) : (
                <ul className="space-y-3">
                    {deliveries.map((d) => (
                        <DeliveryRow key={d.id} delivery={d} />
                    ))}
                </ul>
            )}
        </Section>
    );
}

function DeliveryRow({ delivery: d }: { delivery: OrderDelivery }) {
    const { pending, run } = useAction();

    const download = () =>
        run(async () => {
            const { url } = await ordersApi.download(d.id);
            window.open(url, "_blank", "noopener,noreferrer");
        });

    const aiNotes = typeof d.aiNotes === "string" ? d.aiNotes : d.aiNotes ? JSON.stringify(d.aiNotes, null, 2) : null;

    return (
        <li className="rounded-xl border border-white/8 bg-white/3 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                    <FileZip size={24} className="shrink-0 text-accent" />
                    <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{d.fileName}</p>
                        <p className="text-xs text-white/40">
                            Попытка {d.attempt} · {formatBytes(d.sizeBytes)} · {formatDateTime(d.createdAt)}
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <StatusPill meta={DELIVERY_STATUS[d.status]} />
                    <button onClick={download} disabled={pending} className="btn-outline px-3! py-2!" aria-label="Скачать архив">
                        <DownloadSimple size={16} />
                        Скачать
                    </button>
                </div>
            </div>

            {(d.comment || d.rejectReason || d.scanResult || aiNotes) && (
                <dl className="mt-4 space-y-3 border-t border-white/8 pt-4 text-sm">
                    {d.comment && <Note label="Комментарий исполнителя" text={d.comment} />}
                    {d.rejectReason && <Note label="Причина отклонения" text={d.rejectReason} tone="danger" />}
                    {d.scanResult && <Note label="Антивирус" text={d.scanResult} />}
                    {aiNotes && <Note label={`ИИ-проверка${d.aiVerdict ? ` · ${d.aiVerdict}` : ""}`} text={aiNotes} mono />}
                </dl>
            )}
        </li>
    );
}

function Note({ label, text, tone, mono }: { label: string; text: string; tone?: "danger"; mono?: boolean }) {
    return (
        <div>
            <dt className="text-xs text-white/40">{label}</dt>
            <dd
                className={`mt-1 break-words whitespace-pre-wrap ${tone === "danger" ? "text-danger" : "text-white/75"} ${
                    mono ? "font-mono text-xs" : ""
                }`}
            >
                {text}
            </dd>
        </div>
    );
}

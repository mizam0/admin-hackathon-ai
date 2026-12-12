"use client";

import { DownloadSimple } from "@phosphor-icons/react";
import { useState } from "react";

import { trainingApi } from "@/api/queues";
import Modal from "@/components/ui/Modal";
import Spinner from "@/components/ui/Spinner";
import { ErrorState, Fact } from "@/components/ui/States";
import { useAction } from "@/hooks/useAction";
import { useLoad } from "@/hooks/useLoad";
import type { TrainingItem } from "@/types/queues";

type Props = { item: TrainingItem; open: boolean; onClose: () => void; onChanged: () => void };

export default function TrainingDialog({ item, open, onClose, onChanged }: Props) {
    return (
        <Modal open={open} onClose={onClose} title="Заявка на обучение" wide>
            {open && <TrainingDetails item={item} onClose={onClose} onChanged={onChanged} />}
        </Modal>
    );
}

// Материалы приходят по временным ссылкам, поэтому грузим карточку только при открытии
function TrainingDetails({ item, onClose, onChanged }: Omit<Props, "open">) {
    const { data, loading, error, reload } = useLoad(() => trainingApi.get(item.id), [item.id]);
    const [note, setNote] = useState("");
    const { pending, run } = useAction({ success: "Обучение проведено, заказ завершён" });

    if (loading && !data) return <Spinner />;
    if (!data) return <ErrorState message={error} onRetry={reload} />;

    const { business, materials } = data.order;

    const complete = async () => {
        if (await run(() => trainingApi.complete(item.id, note.trim() || undefined))) {
            onClose();
            onChanged();
        }
    };

    return (
        <div className="space-y-6">
            <dl className="grid gap-4 sm:grid-cols-2">
                <Fact label="Сотрудник" value={data.traineeName} />
                <Fact label="Телефон сотрудника" value={data.traineePhone} />
                <Fact label="Компания" value={business.companyName} />
                <Fact label="Контактное лицо" value={business.user.name} />
                <Fact label="Email" value={business.user.email} />
                <Fact label="Телефон" value={business.user.phone} />
            </dl>

            {data.order.technicalSpec && (
                <div>
                    <p className="mb-2 text-sm text-white/60">Техническое задание</p>
                    <p className="max-h-48 overflow-y-auto rounded-xl border border-white/8 bg-white/3 p-4 text-sm leading-6 whitespace-pre-wrap text-white/75">
                        {data.order.technicalSpec}
                    </p>
                </div>
            )}

            <div>
                <p className="mb-2 text-sm text-white/60">Материалы (ссылки действуют ограниченное время)</p>
                {materials.length === 0 ? (
                    <p className="text-sm text-muted">Принятой сдачи нет.</p>
                ) : (
                    <ul className="space-y-2">
                        {materials.map((m) => (
                            <li key={m.url}>
                                <a
                                    href={m.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/3 px-4 py-3 text-sm transition hover:border-accent/40"
                                >
                                    <DownloadSimple size={18} className="shrink-0 text-accent" />
                                    <span className="min-w-0 truncate">{m.fileName}</span>
                                </a>
                                {m.comment && <p className="mt-1 px-1 text-xs text-white/40">{m.comment}</p>}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {data.status !== "DONE" ? (
                <div className="border-t border-white/8 pt-6">
                    <label className="block">
                        <span className="mb-2 block text-sm text-white/60">Заметка о проведённом обучении</span>
                        <textarea
                            rows={3}
                            maxLength={2000}
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            className="field resize-none"
                        />
                    </label>
                    <div className="mt-4 flex justify-end gap-3">
                        <button onClick={onClose} className="btn-outline">
                            Закрыть
                        </button>
                        <button onClick={complete} disabled={pending} className="btn">
                            Обучение проведено
                        </button>
                    </div>
                </div>
            ) : (
                data.adminNote && <Fact label="Заметка" value={data.adminNote} />
            )}
        </div>
    );
}

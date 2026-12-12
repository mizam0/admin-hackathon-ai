"use client";

import { FloppyDisk } from "@phosphor-icons/react";
import { useState } from "react";

import { ordersApi } from "@/api/orders";
import { Fact, Section } from "@/components/ui/States";
import { useAction } from "@/hooks/useAction";
import { daysWord, formatDateTime } from "@/lib/format";
import type { OrderDetail } from "@/types/order";

type Props = { order: OrderDetail; onChanged: () => void };

export default function OrderOverview({ order, onChanged }: Props) {
    return (
        <Section title="Задание">
            <p className="text-sm leading-6 whitespace-pre-wrap text-white/80">
                {order.technicalSpec ?? "Техническое задание ещё не сформировано."}
            </p>

            {order.skillSlugs.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                    {order.skillSlugs.map((s) => (
                        <span key={s} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                            {s}
                        </span>
                    ))}
                </div>
            )}

            <dl className="mt-6 grid gap-5 border-t border-white/8 pt-6 sm:grid-cols-3">
                <Fact
                    label="Срок"
                    value={order.deadlineDays ? `${order.deadlineDays} ${daysWord(order.deadlineDays)}` : "—"}
                />
                <Fact label="Дедлайн" value={formatDateTime(order.deadlineAt)} />
                <Fact label="Сложность" value={order.difficulty ?? "—"} />
                <Fact label="Создан" value={formatDateTime(order.createdAt)} />
                <Fact label="Оплачен" value={formatDateTime(order.paidAt)} />
                <Fact label="Сдан" value={formatDateTime(order.deliveredAt)} />
                <Fact label="Попыток подбора" value={order.searchAttempts} />
                <Fact label="Отказов ИИ-проверки" value={order.aiFailCount} />
                <Fact label="Отклонений бизнесом" value={order.businessRejectCount} />
                <Fact label="Обучение" value={order.needTraining ? "Да" : "Нет"} />
                <Fact
                    label="Удержание за просрочку"
                    value={order.latePenaltyPercent ? `${order.latePenaltyPercent}%` : "—"}
                />
                <Fact label="Эскалация" value={formatDateTime(order.escalatedAt)} />
            </dl>

            <AdminNote key={order.updatedAt} orderId={order.id} initial={order.adminNote ?? ""} onSaved={onChanged} />
        </Section>
    );
}

function AdminNote({ orderId, initial, onSaved }: { orderId: string; initial: string; onSaved: () => void }) {
    const [note, setNote] = useState(initial);
    const { pending, run } = useAction({ success: "Заметка сохранена" });
    const changed = note !== initial;

    const save = async () => {
        if (await run(() => ordersApi.setNote(orderId, note.trim()))) onSaved();
    };

    return (
        <div className="mt-6 border-t border-white/8 pt-6">
            <label className="block">
                <span className="mb-2 block text-sm text-white/60">Заметка администратора</span>
                <textarea
                    rows={3}
                    maxLength={2000}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Видна только администраторам"
                    className="field resize-none"
                />
            </label>
            <div className="mt-3 flex justify-end">
                <button onClick={save} disabled={!changed || pending} className="btn-outline">
                    <FloppyDisk size={16} />
                    Сохранить заметку
                </button>
            </div>
        </div>
    );
}

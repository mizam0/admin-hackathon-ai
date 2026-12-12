"use client";

import { ArrowRight, Check, X } from "@phosphor-icons/react";
import Link from "next/link";
import { useState } from "react";

import { disputesApi } from "@/api/queues";
import Modal from "@/components/ui/Modal";
import { useAction } from "@/hooks/useAction";
import { daysWord, formatDateTime, formatMoney, timeAgo } from "@/lib/format";
import type { PriceDispute } from "@/types/queues";

type Props = { dispute: PriceDispute; onResolved: () => void };

export default function DisputeCard({ dispute: d, onResolved }: Props) {
    const [mode, setMode] = useState<"ADJUST" | "REJECT" | null>(null);

    return (
        <article className="card p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                    <Link
                        href={`/orders/${d.order.id}`}
                        className="text-lg font-semibold transition hover:text-accent"
                    >
                        {d.order.title ?? "Заказ без названия"}
                    </Link>
                    <p className="mt-1 text-xs text-white/40">
                        {formatDateTime(d.createdAt)} · {timeAgo(d.createdAt)}
                    </p>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => setMode("REJECT")} className="btn-outline">
                        <X size={16} />
                        Оставить прежние
                    </button>
                    <button onClick={() => setMode("ADJUST")} className="btn">
                        <Check size={16} weight="bold" />
                        Изменить условия
                    </button>
                </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Terms
                    label="Текущие условия"
                    price={formatMoney(d.assignment.price)}
                    days={d.assignment.deadlineDays}
                />
                <Terms
                    label="Просит исполнитель"
                    price={d.proposedPrice ? formatMoney(d.proposedPrice) : "цена без изменений"}
                    days={d.proposedDays}
                    highlight
                />
            </div>

            <div className="mt-5 rounded-xl border border-white/8 bg-white/3 p-4">
                <p className="text-xs text-white/40">Обоснование исполнителя</p>
                <p className="mt-1 text-sm leading-6 whitespace-pre-wrap text-white/80">{d.reason}</p>
            </div>

            {d.order.technicalSpec && (
                <details className="group mt-4">
                    <summary className="cursor-pointer text-sm text-white/50 transition hover:text-white">
                        Техническое задание
                    </summary>
                    <p className="mt-3 text-sm leading-6 whitespace-pre-wrap text-white/65">
                        {d.order.technicalSpec}
                    </p>
                </details>
            )}

            <ResolveModal dispute={d} mode={mode} onClose={() => setMode(null)} onResolved={onResolved} />
        </article>
    );
}

function Terms({
    label,
    price,
    days,
    highlight,
}: {
    label: string;
    price: string;
    days: number | null;
    highlight?: boolean;
}) {
    return (
        <div
            className={`rounded-xl border p-4 ${
                highlight ? "border-accent/25 bg-accent/5" : "border-white/8 bg-white/3"
            }`}
        >
            <p className="text-xs text-white/40">{label}</p>
            <p className="mt-2 text-lg font-semibold">{price}</p>
            <p className="mt-0.5 text-sm text-white/60">
                {days ? `${days} ${daysWord(days)}` : "срок без изменений"}
            </p>
        </div>
    );
}

type ModalProps = {
    dispute: PriceDispute;
    mode: "ADJUST" | "REJECT" | null;
    onClose: () => void;
    onResolved: () => void;
};

function ResolveModal({ dispute, mode, onClose, onResolved }: ModalProps) {
    return (
        <Modal
            open={mode !== null}
            onClose={onClose}
            title={mode === "ADJUST" ? "Изменить условия заказа" : "Оставить прежние условия"}
        >
            {mode && <ResolveForm key={mode} dispute={dispute} mode={mode} onClose={onClose} onResolved={onResolved} />}
        </Modal>
    );
}

function ResolveForm({
    dispute: d,
    mode,
    onClose,
    onResolved,
}: Omit<ModalProps, "mode"> & { mode: "ADJUST" | "REJECT" }) {
    const adjust = mode === "ADJUST";
    const [price, setPrice] = useState(String(Number(d.proposedPrice ?? d.assignment.price)));
    const [days, setDays] = useState(String(d.proposedDays ?? d.assignment.deadlineDays));
    const [note, setNote] = useState("");
    const { pending, run } = useAction({
        success: adjust ? "Условия изменены, бизнес получил запрос на подтверждение" : "Исполнителю возвращены прежние условия",
    });

    const priceValue = Number(price);
    const daysValue = Number(days);
    const valid =
        note.trim().length >= 3 &&
        (!adjust || (priceValue >= 1 && Number.isInteger(daysValue) && daysValue >= 1 && daysValue <= 365));

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!valid) return;
        const ok = await run(() =>
            disputesApi.resolve(d.id, {
                action: mode,
                note: note.trim(),
                ...(adjust ? { finalPrice: priceValue, finalDays: daysValue } : {}),
            }),
        );
        if (ok) {
            onClose();
            onResolved();
        }
    };

    return (
        <form onSubmit={submit} className="space-y-4">
            {adjust ? (
                <>
                    <p className="flex items-center gap-2 text-sm text-white/60">
                        Текущие: {formatMoney(d.assignment.price)}
                        <ArrowRight size={14} />
                        новые условия уйдут бизнесу на подтверждение.
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block">
                            <span className="mb-2 block text-sm text-white/60">Выплата исполнителю, ₽</span>
                            <input
                                type="number"
                                min={1}
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                className="field"
                            />
                        </label>
                        <label className="block">
                            <span className="mb-2 block text-sm text-white/60">Срок, дней</span>
                            <input
                                type="number"
                                min={1}
                                max={365}
                                value={days}
                                onChange={(e) => setDays(e.target.value)}
                                className="field"
                            />
                        </label>
                    </div>
                </>
            ) : (
                <p className="text-sm text-white/60">
                    Предложение вернётся исполнителю, у него снова будет 24 часа, чтобы принять или отказаться.
                </p>
            )}

            <label className="block">
                <span className="mb-2 block text-sm text-white/60">Комментарий к решению</span>
                <textarea
                    rows={3}
                    maxLength={2000}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="field resize-none"
                />
            </label>

            <div className="flex justify-end gap-3">
                <button type="button" onClick={onClose} className="btn-outline">
                    Отмена
                </button>
                <button type="submit" disabled={!valid || pending} className="btn">
                    Подтвердить
                </button>
            </div>
        </form>
    );
}

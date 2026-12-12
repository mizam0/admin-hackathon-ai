"use client";

import { Check, EyeSlash, Star } from "@phosphor-icons/react";

import { reviewsApi } from "@/api/queues";
import { useAction } from "@/hooks/useAction";
import { formatDateTime } from "@/lib/format";
import type { Review } from "@/types/queues";

type Props = { review: Review; onChanged: () => void };

export default function ReviewCard({ review: r, onChanged }: Props) {
    const { pending, run } = useAction({
        success: r.approved ? "Отзыв скрыт с сайта" : "Отзыв опубликован",
    });

    const toggle = async () => {
        if (await run(() => reviewsApi.moderate(r.id, !r.approved))) onChanged();
    };

    return (
        <article className="card p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                    <div className="flex items-center gap-3">
                        <h2 className="text-lg font-semibold">{r.business.companyName ?? "Компания не указана"}</h2>
                        <span
                            className={`rounded-full border px-3 py-0.5 text-xs font-medium ${
                                r.approved
                                    ? "border-accent/30 bg-accent/10 text-accent"
                                    : "border-warning/30 bg-warning/10 text-warning"
                            }`}
                        >
                            {r.approved ? "Опубликован" : "На модерации"}
                        </span>
                    </div>
                    <p className="mt-1 text-xs text-white/40">
                        {r.business.user.email} · {formatDateTime(r.createdAt)}
                    </p>
                    <Rating value={r.rating} />
                </div>

                {r.approved ? (
                    <button onClick={toggle} disabled={pending} className="btn-outline">
                        <EyeSlash size={16} />
                        Скрыть
                    </button>
                ) : (
                    <button onClick={toggle} disabled={pending} className="btn">
                        <Check size={16} weight="bold" />
                        Опубликовать
                    </button>
                )}
            </div>

            {r.comment && (
                <p className="mt-4 text-sm leading-6 whitespace-pre-wrap text-white/80">{r.comment}</p>
            )}

            <p className="mt-4 text-xs text-white/40">
                {r.allowContact && r.contactPhone
                    ? `Автор разрешил показать контакт: ${r.contactPhone}`
                    : "Контакт автора не публикуется"}
            </p>
        </article>
    );
}

function Rating({ value }: { value: number }) {
    return (
        <div className="mt-3 flex gap-1" role="img" aria-label={`Оценка ${value} из 5`}>
            {Array.from({ length: 5 }, (_, i) => (
                <Star
                    key={i}
                    size={18}
                    weight={i < value ? "fill" : "regular"}
                    className={i < value ? "text-accent" : "text-white/20"}
                />
            ))}
        </div>
    );
}

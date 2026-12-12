"use client";

import { useState } from "react";

import { reviewsApi } from "@/api/queues";
import QueueView from "@/components/ui/QueueView";
import { useLoad } from "@/hooks/useLoad";
import type { ReviewFilter } from "@/types/queues";
import ReviewCard from "./ReviewCard";

const FILTERS: { value: ReviewFilter; label: string }[] = [
    { value: "pending", label: "На модерации" },
    { value: "approved", label: "Опубликованные" },
    { value: "all", label: "Все" },
];

export default function ReviewsView() {
    const [filter, setFilter] = useState<ReviewFilter>("pending");
    const { data, loading, error, reload } = useLoad(() => reviewsApi.list(filter), [filter]);

    return (
        <>
            <div className="mb-6 flex flex-wrap gap-2">
                {FILTERS.map((f) => (
                    <button
                        key={f.value}
                        onClick={() => setFilter(f.value)}
                        aria-pressed={filter === f.value}
                        className={`cursor-pointer rounded-xl border px-4 py-2 text-sm font-medium transition ${
                            filter === f.value
                                ? "border-accent/40 bg-accent/10 text-accent"
                                : "border-white/10 text-white/60 hover:border-white/25 hover:bg-white/5"
                        }`}
                    >
                        {f.label}
                    </button>
                ))}
            </div>

            <QueueView
                data={data}
                loading={loading}
                error={error}
                onRetry={reload}
                emptyTitle="Отзывов нет"
                emptyHint="В этом разделе пока пусто."
                getKey={(r) => r.id}
                render={(r) => <ReviewCard review={r} onChanged={reload} />}
            />
        </>
    );
}

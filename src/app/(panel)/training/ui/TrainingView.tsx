"use client";

import { useState } from "react";

import { trainingApi } from "@/api/queues";
import { useCounts } from "@/components/providers/CountsProvider";
import QueueView from "@/components/ui/QueueView";
import { useLoad } from "@/hooks/useLoad";
import type { TrainingStatus } from "@/types/queues";
import TrainingCard from "./TrainingCard";

type Filter = "open" | TrainingStatus;

const FILTERS: { value: Filter; label: string }[] = [
    { value: "open", label: "Открытые" },
    { value: "PENDING", label: "Новые" },
    { value: "IN_PROGRESS", label: "В работе" },
    { value: "DONE", label: "Проведённые" },
];

export default function TrainingView() {
    const [filter, setFilter] = useState<Filter>("open");
    const { data, loading, error, reload } = useLoad(
        () => trainingApi.list(filter === "open" ? undefined : filter),
        [filter],
    );
    const { reload: reloadCounts } = useCounts();

    const onChanged = () => {
        reload();
        reloadCounts();
    };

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
                emptyTitle="Заявок нет"
                emptyHint="Здесь появятся заказы, где бизнес выбрал обучение сотрудника."
                getKey={(t) => t.id}
                render={(t) => <TrainingCard item={t} onChanged={onChanged} />}
            />
        </>
    );
}

"use client";

import { appealsApi } from "@/api/queues";
import { useCounts } from "@/components/providers/CountsProvider";
import QueueView from "@/components/ui/QueueView";
import { useLoad } from "@/hooks/useLoad";
import AppealCard from "./AppealCard";

export default function AppealsView() {
    const { data, loading, error, reload } = useLoad(() => appealsApi.list(), []);
    const { reload: reloadCounts } = useCounts();

    const onResolved = () => {
        reload();
        reloadCounts();
    };

    return (
        <QueueView
            data={data}
            loading={loading}
            error={error}
            onRetry={reload}
            emptyTitle="Апелляций нет"
            emptyHint="Когда заблокированный исполнитель подаст апелляцию, она появится здесь."
            getKey={(a) => a.id}
            render={(a) => <AppealCard appeal={a} onResolved={onResolved} />}
        />
    );
}

"use client";

import { rejectionsApi } from "@/api/queues";
import { useCounts } from "@/components/providers/CountsProvider";
import QueueView from "@/components/ui/QueueView";
import { useLoad } from "@/hooks/useLoad";
import RejectionCard from "./RejectionCard";

export default function RejectionsView() {
    const { data, loading, error, reload } = useLoad(() => rejectionsApi.list(), []);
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
            emptyTitle="Споров нет"
            emptyHint="Спорные приёмки работы появятся здесь."
            getKey={(r) => r.id}
            render={(r) => <RejectionCard rejection={r} onResolved={onResolved} />}
        />
    );
}

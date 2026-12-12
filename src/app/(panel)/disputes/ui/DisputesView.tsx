"use client";

import { disputesApi } from "@/api/queues";
import { useCounts } from "@/components/providers/CountsProvider";
import QueueView from "@/components/ui/QueueView";
import { useLoad } from "@/hooks/useLoad";
import DisputeCard from "./DisputeCard";

export default function DisputesView() {
    const { data, loading, error, reload } = useLoad(() => disputesApi.list(), []);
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
            emptyTitle="Оспариваний нет"
            emptyHint="Когда исполнитель оспорит цену или срок, заявка появится здесь."
            getKey={(d) => d.id}
            render={(d) => <DisputeCard dispute={d} onResolved={onResolved} />}
        />
    );
}

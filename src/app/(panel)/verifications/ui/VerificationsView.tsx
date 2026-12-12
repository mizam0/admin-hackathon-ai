"use client";

import { verificationsApi } from "@/api/queues";
import { useCounts } from "@/components/providers/CountsProvider";
import QueueView from "@/components/ui/QueueView";
import { useLoad } from "@/hooks/useLoad";
import VerificationCard from "./VerificationCard";

export default function VerificationsView() {
    const { data, loading, error, reload } = useLoad(() => verificationsApi.list(), []);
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
            emptyTitle="Заявок нет"
            emptyHint="Новые заявки на верификацию появятся здесь."
            getKey={(v) => v.id}
            render={(v) => <VerificationCard verification={v} onResolved={onResolved} />}
        />
    );
}

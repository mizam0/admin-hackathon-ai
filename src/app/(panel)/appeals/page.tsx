import type { Metadata } from "next";

import PageHeader from "@/components/ui/PageHeader";
import AppealsView from "./ui/AppealsView";

export const metadata: Metadata = { title: "Апелляции" };

export default function AppealsPage() {
    return (
        <>
            <PageHeader
                eyebrow="Исполнители"
                title="Апелляции на бан"
                description="Одобрение снимает бан и обнуляет предупреждения. Отказ блокирует новую апелляцию на 30 дней."
            />
            <AppealsView />
        </>
    );
}

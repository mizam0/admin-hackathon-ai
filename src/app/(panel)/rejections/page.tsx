import type { Metadata } from "next";

import PageHeader from "@/components/ui/PageHeader";
import RejectionsView from "./ui/RejectionsView";

export const metadata: Metadata = { title: "Споры по приёмке" };

export default function RejectionsPage() {
    return (
        <>
            <PageHeader
                eyebrow="Заказы"
                title="Споры по приёмке"
                description="Бизнес повторно отклонил работу. Решите, обоснованы ли замечания: работа вернётся на доработку или заказ будет считаться выполненным."
            />
            <RejectionsView />
        </>
    );
}

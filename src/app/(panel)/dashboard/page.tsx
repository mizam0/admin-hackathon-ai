import type { Metadata } from "next";

import PageHeader from "@/components/ui/PageHeader";
import AttentionOrders from "./ui/AttentionOrders";
import QueueCards from "./ui/QueueCards";

export const metadata: Metadata = { title: "Дашборд" };

export default function DashboardPage() {
    return (
        <>
            <PageHeader
                eyebrow="Обзор"
                title="Что требует внимания"
                description="Очереди, в которых заказ или исполнитель ждут решения администратора."
            />
            <QueueCards />
            <AttentionOrders />
        </>
    );
}

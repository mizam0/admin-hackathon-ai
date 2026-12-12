import type { Metadata } from "next";
import { Suspense } from "react";

import PageHeader from "@/components/ui/PageHeader";
import Spinner from "@/components/ui/Spinner";
import OrdersView from "./ui/OrdersView";

export const metadata: Metadata = { title: "Заказы" };

export default function OrdersPage() {
    return (
        <>
            <PageHeader
                eyebrow="Заказы"
                title="Все заказы"
                description="Очередь заказов платформы. Откройте заказ, чтобы назначить исполнителя, передать другому или оставить заметку."
            />
            <Suspense fallback={<Spinner full />}>
                <OrdersView />
            </Suspense>
        </>
    );
}

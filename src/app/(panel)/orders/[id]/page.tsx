import type { Metadata } from "next";

import OrderDetailView from "./ui/OrderDetailView";

export const metadata: Metadata = { title: "Заказ" };

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return <OrderDetailView id={id} />;
}

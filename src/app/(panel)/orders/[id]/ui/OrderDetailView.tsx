"use client";

import { ArrowLeft } from "@phosphor-icons/react";
import Link from "next/link";

import { ordersApi } from "@/api/orders";
import Spinner from "@/components/ui/Spinner";
import { ErrorState } from "@/components/ui/States";
import StatusPill from "@/components/ui/StatusPill";
import { useLoad } from "@/hooks/useLoad";
import { ORDER_STATUS } from "@/lib/status";
import OrderActions from "./OrderActions";
import OrderAssignments from "./OrderAssignments";
import OrderDeliveries from "./OrderDeliveries";
import OrderMoney from "./OrderMoney";
import OrderOverview from "./OrderOverview";
import OrderParties from "./OrderParties";
import OrderTimeline from "./OrderTimeline";

export default function OrderDetailView({ id }: { id: string }) {
    const { data: order, loading, error, reload } = useLoad(() => ordersApi.get(id), [id]);

    if (loading && !order) return <Spinner full />;
    if (!order) return <ErrorState message={error || "Заказ не найден"} onRetry={reload} />;

    return (
        <>
            <Link
                href="/orders"
                className="mb-6 inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-white"
            >
                <ArrowLeft size={16} />
                Все заказы
            </Link>

            <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                    <StatusPill meta={ORDER_STATUS[order.status]} />
                    <h1 className="mt-3 text-3xl font-semibold tracking-tight">
                        {order.title ?? "Заказ без названия"}
                    </h1>
                    <p className="mt-1 font-mono text-xs text-white/30">{order.id}</p>
                </div>
                <OrderActions order={order} onChanged={reload} />
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    <OrderOverview order={order} onChanged={reload} />
                    <OrderDeliveries deliveries={order.deliveries} />
                    <OrderAssignments assignments={order.assignments} disputes={order.disputes} />
                </div>
                <div className="space-y-6">
                    <OrderParties order={order} />
                    <OrderMoney order={order} />
                    <OrderTimeline events={order.events} />
                </div>
            </div>
        </>
    );
}

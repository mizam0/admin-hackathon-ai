"use client";

import Link from "next/link";

import { ordersApi } from "@/api/orders";
import OrdersTable from "@/app/(panel)/orders/ui/OrdersTable";
import { EmptyState, ErrorState } from "@/components/ui/States";
import Spinner from "@/components/ui/Spinner";
import { useLoad } from "@/hooks/useLoad";

const PREVIEW_LIMIT = 5;

export default function AttentionOrders() {
    const { data, loading, error, reload } = useLoad(
        () => ordersApi.list({ attention: true, limit: PREVIEW_LIMIT }),
        [],
    );

    return (
        <section className="mt-10">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold">Заказы, требующие внимания</h2>
                <Link href="/orders?attention=1" className="text-sm text-accent transition hover:text-accent-hover">
                    Все заказы
                </Link>
            </div>

            {loading && !data ? (
                <Spinner />
            ) : error && !data ? (
                <ErrorState message={error} onRetry={reload} />
            ) : data?.items.length ? (
                <OrdersTable items={data.items} />
            ) : (
                <EmptyState title="Всё спокойно" hint="Заказов, требующих вмешательства, сейчас нет." />
            )}
        </section>
    );
}

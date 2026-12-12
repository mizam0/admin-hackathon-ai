"use client";

import { Funnel, Warning } from "@phosphor-icons/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { ordersApi } from "@/api/orders";
import Pagination from "@/components/ui/Pagination";
import Spinner from "@/components/ui/Spinner";
import { EmptyState, ErrorState } from "@/components/ui/States";
import { useLoad } from "@/hooks/useLoad";
import { ORDER_STATUS, ORDER_STATUSES } from "@/lib/status";
import type { OrderStatus } from "@/types/order";
import OrdersTable from "./OrdersTable";

const LIMIT = 20;

const isStatus = (v: string | null): v is OrderStatus => !!v && v in ORDER_STATUS;

export default function OrdersView() {
    const router = useRouter();
    const pathname = usePathname();
    const params = useSearchParams();

    const attention = params.get("attention") === "1";
    const statusParam = params.get("status");
    const status = isStatus(statusParam) ? statusParam : undefined;
    const page = Math.max(1, Number(params.get("page")) || 1);

    const { data, loading, error, reload } = useLoad(
        () => ordersApi.list({ page, limit: LIMIT, status, attention: attention || undefined }),
        [page, status, attention],
    );

    const update = (patch: Record<string, string | null>) => {
        const next = new URLSearchParams(params.toString());
        for (const [key, value] of Object.entries(patch)) {
            if (value === null) next.delete(key);
            else next.set(key, value);
        }
        const qs = next.toString();
        router.replace(qs ? `${pathname}?${qs}` : pathname);
    };

    return (
        <>
            <div className="mb-6 flex flex-wrap items-center gap-3">
                <button
                    onClick={() => update({ attention: attention ? null : "1", page: null })}
                    aria-pressed={attention}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                        attention
                            ? "border-warning/40 bg-warning/10 text-warning"
                            : "border-white/10 text-white/70 hover:border-white/25 hover:bg-white/5"
                    }`}
                >
                    <Warning size={16} weight={attention ? "fill" : "regular"} />
                    Требуют внимания
                </button>

                <div className="relative">
                    <Funnel size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-white/35" />
                    <select
                        value={status ?? ""}
                        onChange={(e) => update({ status: e.target.value || null, page: null })}
                        aria-label="Фильтр по статусу"
                        className="field cursor-pointer appearance-none py-2.5! pr-10! pl-10! sm:w-64"
                    >
                        <option value="">Все статусы</option>
                        {ORDER_STATUSES.map((s) => (
                            <option key={s} value={s}>
                                {ORDER_STATUS[s].label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {loading && !data ? (
                <Spinner full />
            ) : error && !data ? (
                <ErrorState message={error} onRetry={reload} />
            ) : data?.items.length ? (
                <>
                    <OrdersTable items={data.items} />
                    <Pagination
                        page={page}
                        limit={LIMIT}
                        total={data.total}
                        onChange={(p) => update({ page: p > 1 ? String(p) : null })}
                    />
                </>
            ) : (
                <EmptyState title="Заказов не найдено" hint="Измените фильтры или загляните позже." />
            )}
        </>
    );
}

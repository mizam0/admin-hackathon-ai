"use client";

import { CaretRight, Note } from "@phosphor-icons/react";
import Link from "next/link";

import StatusPill from "@/components/ui/StatusPill";
import { formatDateTime, formatMoney, timeAgo } from "@/lib/format";
import { ORDER_STATUS } from "@/lib/status";
import type { OrderListItem } from "@/types/order";

export default function OrdersTable({ items }: { items: OrderListItem[] }) {
    return (
        <div className="card overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[780px] text-left text-sm">
                    <thead className="border-b border-white/8 text-xs text-white/40">
                        <tr>
                            <th className="px-5 py-3 font-medium">Заказ</th>
                            <th className="px-5 py-3 font-medium">Бизнес</th>
                            <th className="px-5 py-3 font-medium">Исполнитель</th>
                            <th className="px-5 py-3 font-medium">Цена</th>
                            <th className="px-5 py-3 font-medium">Дедлайн</th>
                            <th className="px-5 py-3 font-medium">Статус</th>
                            <th className="w-10 px-3 py-3" />
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/6">
                        {items.map((o) => (
                            <tr key={o.id} className="group transition hover:bg-white/3">
                                <td className="max-w-64 px-5 py-4">
                                    <Link href={`/orders/${o.id}`} className="block">
                                        <span className="flex items-center gap-2 font-medium">
                                            <span className="truncate">{o.title ?? "Без названия"}</span>
                                            {o.adminNote && (
                                                <Note size={14} className="shrink-0 text-warning" aria-label="Есть заметка" />
                                            )}
                                        </span>
                                        <span className="mt-0.5 block text-xs text-white/35">
                                            обновлён {timeAgo(o.updatedAt)}
                                        </span>
                                    </Link>
                                </td>
                                <td className="max-w-48 px-5 py-4">
                                    <p className="truncate">{o.business.companyName ?? "—"}</p>
                                    <p className="truncate text-xs text-white/35">{o.business.user.email}</p>
                                </td>
                                <td className="max-w-44 px-5 py-4">
                                    {o.specialist ? (
                                        <p className="truncate">{o.specialist.displayName ?? "Без имени"}</p>
                                    ) : (
                                        <span className="text-white/30">не назначен</span>
                                    )}
                                </td>
                                <td className="px-5 py-4 whitespace-nowrap">
                                    <p>{formatMoney(o.price)}</p>
                                    <p className="text-xs text-white/35">
                                        исп. {formatMoney(o.specialistAmount)}
                                    </p>
                                </td>
                                <td className="px-5 py-4 whitespace-nowrap text-white/60">
                                    {formatDateTime(o.deadlineAt)}
                                </td>
                                <td className="px-5 py-4">
                                    <StatusPill meta={ORDER_STATUS[o.status]} />
                                </td>
                                <td className="px-3 py-4">
                                    <Link
                                        href={`/orders/${o.id}`}
                                        aria-label="Открыть заказ"
                                        className="text-white/25 transition group-hover:text-accent"
                                    >
                                        <CaretRight size={18} />
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

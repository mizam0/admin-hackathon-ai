import { Fact, Section } from "@/components/ui/States";
import StatusPill from "@/components/ui/StatusPill";
import { formatDateTime, formatMoney } from "@/lib/format";
import { ESCROW_STATUS, TX_TYPE } from "@/lib/status";
import type { OrderDetail } from "@/types/order";

export default function OrderMoney({ order }: { order: OrderDetail }) {
    const { escrow, transactions } = order;

    return (
        <Section title="Деньги">
            <dl className="grid grid-cols-2 gap-4">
                <Fact label="Платит бизнес" value={formatMoney(order.price)} />
                <Fact label="Получит исполнитель" value={formatMoney(order.specialistAmount)} />
                <Fact label="Комиссия" value={`${Math.round(order.commissionRate * 100)}%`} />
                <Fact label="Надбавка за обучение" value={formatMoney(order.trainingSurcharge)} />
            </dl>

            <div className="mt-6 border-t border-white/8 pt-6">
                <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm text-white/60">Эскроу</p>
                    {escrow && <StatusPill meta={ESCROW_STATUS[escrow.status]} />}
                </div>
                {escrow ? (
                    <p className="text-lg font-semibold">{formatMoney(escrow.amount)}</p>
                ) : (
                    <p className="text-sm text-muted">Эскроу ещё не создан.</p>
                )}
            </div>

            {transactions.length > 0 && (
                <ul className="mt-6 space-y-3 border-t border-white/8 pt-6">
                    {transactions.map((t) => {
                        const meta = TX_TYPE[t.type];
                        return (
                            <li key={t.id} className="flex items-start justify-between gap-3 text-sm">
                                <div className="min-w-0">
                                    <p>{meta.label}</p>
                                    <p className="text-xs text-white/35">
                                        {formatDateTime(t.createdAt)}
                                        {t.note && ` · ${t.note}`}
                                    </p>
                                </div>
                                <span
                                    className={`shrink-0 font-medium ${
                                        meta.sign > 0 ? "text-accent" : meta.sign < 0 ? "text-danger" : "text-white/70"
                                    }`}
                                >
                                    {meta.sign > 0 ? "+" : meta.sign < 0 ? "−" : ""}
                                    {formatMoney(t.amount)}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            )}
        </Section>
    );
}

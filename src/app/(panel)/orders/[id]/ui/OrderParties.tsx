import { Prohibit } from "@phosphor-icons/react/dist/ssr";

import { Fact, Section } from "@/components/ui/States";
import { formatPercent } from "@/lib/format";
import type { OrderDetail } from "@/types/order";

export default function OrderParties({ order }: { order: OrderDetail }) {
    const { business, specialist } = order;

    return (
        <Section title="Участники">
            <div>
                <p className="eyebrow mb-3">Бизнес</p>
                <dl className="grid gap-4">
                    <Fact label="Компания" value={business.companyName} />
                    <Fact label="Контактное лицо" value={business.user.name} />
                    <Fact label="Email" value={business.user.email} />
                    <Fact label="Телефон" value={business.user.phone} />
                    <Fact label="Контакты" value={business.contactInfo} />
                </dl>
            </div>

            <div className="mt-6 border-t border-white/8 pt-6">
                <p className="eyebrow mb-3">Исполнитель</p>
                {specialist ? (
                    <dl className="grid gap-4">
                        <Fact
                            label="Имя"
                            value={
                                <span className="inline-flex items-center gap-2">
                                    {specialist.displayName ?? "Без имени"}
                                    {specialist.isBanned && (
                                        <span className="inline-flex items-center gap-1 rounded-full border border-danger/30 bg-danger/10 px-2 py-0.5 text-[11px] text-danger">
                                            <Prohibit size={12} />
                                            бан
                                        </span>
                                    )}
                                </span>
                            }
                        />
                        <Fact label="Email" value={specialist.user.email} />
                        <Fact label="Телефон" value={specialist.user.phone} />
                        <Fact label="Контакт" value={specialist.contact} />
                        <Fact label="Коэффициент" value={formatPercent(specialist.coefficient)} />
                        <Fact label="Выполнено заказов" value={specialist.completedOrders} />
                        <Fact
                            label="ID профиля"
                            value={<span className="font-mono text-xs text-white/50">{specialist.id}</span>}
                        />
                    </dl>
                ) : (
                    <p className="text-sm text-muted">Исполнитель не назначен.</p>
                )}
            </div>
        </Section>
    );
}

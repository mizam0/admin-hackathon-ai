import { Section } from "@/components/ui/States";
import StatusPill from "@/components/ui/StatusPill";
import { daysWord, formatDateTime, formatMoney } from "@/lib/format";
import { ASSIGNMENT_STATUS } from "@/lib/status";
import type { OrderAssignment, OrderDispute } from "@/types/order";

type Props = { assignments: OrderAssignment[]; disputes: OrderDispute[] };

export default function OrderAssignments({ assignments, disputes }: Props) {
    return (
        <Section title={`История предложений · ${assignments.length}`}>
            {assignments.length === 0 ? (
                <p className="text-sm text-muted">Предложений исполнителям ещё не было.</p>
            ) : (
                <ul className="space-y-3">
                    {assignments.map((a) => (
                        <li key={a.id} className="rounded-xl border border-white/8 bg-white/3 p-4">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <p className="text-sm font-medium">
                                        {formatMoney(a.price)} · {a.deadlineDays} {daysWord(a.deadlineDays)}
                                    </p>
                                    <p className="mt-0.5 text-xs text-white/40">
                                        Предложено {formatDateTime(a.offeredAt)}
                                        {a.respondedAt && ` · ответ ${formatDateTime(a.respondedAt)}`}
                                        {a.score !== null && ` · score ${a.score.toFixed(2)}`}
                                    </p>
                                </div>
                                <StatusPill meta={ASSIGNMENT_STATUS[a.status]} />
                            </div>
                            {a.aiReason && <p className="mt-3 text-sm text-white/60">ИИ: {a.aiReason}</p>}
                            {a.declineReason && (
                                <p className="mt-3 text-sm text-danger">Причина отказа: {a.declineReason}</p>
                            )}
                        </li>
                    ))}
                </ul>
            )}

            {disputes.length > 0 && (
                <div className="mt-6 border-t border-white/8 pt-6">
                    <h3 className="mb-3 text-sm font-medium text-white/60">Оспаривания условий</h3>
                    <ul className="space-y-3">
                        {disputes.map((d) => (
                            <li key={d.id} className="rounded-xl border border-white/8 bg-white/3 p-4 text-sm">
                                <p className="text-white/80">{d.reason}</p>
                                <p className="mt-2 text-xs text-white/40">
                                    Просил: {d.proposedPrice ? formatMoney(d.proposedPrice) : "—"}
                                    {d.proposedDays ? ` · ${d.proposedDays} ${daysWord(d.proposedDays)}` : ""}
                                    {d.status !== "PENDING" && (
                                        <>
                                            {" "}
                                            · итог: {d.finalPrice ? formatMoney(d.finalPrice) : "прежние условия"}
                                            {d.finalDays ? ` · ${d.finalDays} ${daysWord(d.finalDays)}` : ""}
                                        </>
                                    )}
                                </p>
                                {d.moderatorNote && (
                                    <p className="mt-2 text-xs text-white/50">Решение: {d.moderatorNote}</p>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </Section>
    );
}

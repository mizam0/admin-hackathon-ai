"use client";

import { Check, X } from "@phosphor-icons/react";
import { useState } from "react";

import { verificationsApi } from "@/api/queues";
import NoteDialog from "@/components/ui/NoteDialog";
import { Fact } from "@/components/ui/States";
import { useAction } from "@/hooks/useAction";
import { formatDateTime, timeAgo } from "@/lib/format";
import { LEGAL_FORM } from "@/lib/status";
import type { Verification } from "@/types/queues";

type Props = { verification: Verification; onResolved: () => void };

export default function VerificationCard({ verification: v, onResolved }: Props) {
    const [rejecting, setRejecting] = useState(false);
    const approve = useAction({ success: "Исполнитель верифицирован" });
    const reject = useAction({ success: "Заявка отклонена" });

    const onApprove = async () => {
        if (await approve.run(() => verificationsApi.resolve(v.id, true))) onResolved();
    };

    const isCompany = v.legalForm === "LLC" || v.legalForm === "JSC";

    return (
        <article className="card p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-lg font-semibold">{v.specialist.displayName ?? v.fullName}</h2>
                        <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-0.5 text-xs font-medium text-accent">
                            {LEGAL_FORM[v.legalForm]}
                        </span>
                    </div>
                    <p className="mt-1 text-xs text-white/40">
                        {v.specialist.user.email} · подана {formatDateTime(v.createdAt)} ({timeAgo(v.createdAt)})
                    </p>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => setRejecting(true)} disabled={approve.pending} className="btn-danger">
                        <X size={16} weight="bold" />
                        Отклонить
                    </button>
                    <button onClick={onApprove} disabled={approve.pending} className="btn">
                        <Check size={16} weight="bold" />
                        Одобрить
                    </button>
                </div>
            </div>

            <dl className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <Fact label="ФИО / представитель" value={v.fullName} />
                <Fact label="ИНН" value={<span className="font-mono">{v.inn}</span>} />
                {v.ogrn && <Fact label="ОГРН" value={<span className="font-mono">{v.ogrn}</span>} />}
                {isCompany && v.kpp && <Fact label="КПП" value={<span className="font-mono">{v.kpp}</span>} />}
                {v.companyName && <Fact label="Организация" value={v.companyName} />}
                {v.legalAddress && <Fact label="Юридический адрес" value={v.legalAddress} />}
                <Fact
                    label="Проверка ФНС"
                    value={v.fnsChecked ? "Пройдена" : "Не выполнялась или сервис недоступен"}
                />
            </dl>

            <div className="mt-6 border-t border-white/8 pt-6">
                <p className="eyebrow mb-4">Реквизиты для выплаты</p>
                <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    <Fact label="Банк" value={v.bankName} />
                    <Fact label="БИК" value={v.bik && <span className="font-mono">{v.bik}</span>} />
                    <Fact
                        label="Расчётный счёт"
                        value={v.accountNumber && <span className="font-mono">{v.accountNumber}</span>}
                    />
                    <Fact
                        label="Корр. счёт"
                        value={v.corrAccount && <span className="font-mono">{v.corrAccount}</span>}
                    />
                    <Fact label="Телефон для выплат" value={v.phoneForPayout} />
                </dl>
            </div>

            <NoteDialog
                open={rejecting}
                onClose={() => setRejecting(false)}
                title="Отклонить верификацию"
                label="Причина отказа (увидит исполнитель)"
                placeholder="Например: ИНН не совпадает с ФИО"
                submitLabel="Отклонить"
                danger
                pending={reject.pending}
                onSubmit={async (reason) => {
                    if (await reject.run(() => verificationsApi.resolve(v.id, false, reason))) {
                        setRejecting(false);
                        onResolved();
                    }
                }}
            />
        </article>
    );
}

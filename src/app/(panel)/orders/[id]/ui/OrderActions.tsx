"use client";

import { ArrowsClockwise, UserPlus } from "@phosphor-icons/react";
import { useState } from "react";

import { ordersApi } from "@/api/orders";
import { useCounts } from "@/components/providers/CountsProvider";
import Modal from "@/components/ui/Modal";
import NoteDialog from "@/components/ui/NoteDialog";
import { useAction } from "@/hooks/useAction";
import { formatMoney } from "@/lib/format";
import type { OrderDetail, OrderStatus } from "@/types/order";
import type { SpecialistListItem } from "@/types/specialist";
import SpecialistPicker from "./SpecialistPicker";

// Те же условия, что проверяет бэкенд
const CAN_ASSIGN: OrderStatus[] = ["NEEDS_ADMIN", "SEARCHING", "AWAITING_SPECIALIST"];
const CAN_REASSIGN: OrderStatus[] = ["IN_PROGRESS", "REVISION", "DISPUTED"];

type Props = { order: OrderDetail; onChanged: () => void };

export default function OrderActions({ order, onChanged }: Props) {
    const [dialog, setDialog] = useState<"assign" | "reassign" | null>(null);
    const canAssign = CAN_ASSIGN.includes(order.status);
    const canReassign = CAN_REASSIGN.includes(order.status) && !!order.specialist && !!order.paidAt;

    if (!canAssign && !canReassign) return null;

    const close = () => setDialog(null);
    const done = () => {
        close();
        onChanged();
    };

    return (
        <div className="flex flex-wrap gap-3">
            {canAssign && (
                <button onClick={() => setDialog("assign")} className="btn">
                    <UserPlus size={18} weight="bold" />
                    Назначить исполнителя
                </button>
            )}
            {canReassign && (
                <button onClick={() => setDialog("reassign")} className="btn-danger">
                    <ArrowsClockwise size={18} />
                    Передать другому
                </button>
            )}

            <AssignDialog orderId={order.id} open={dialog === "assign"} onClose={close} onDone={done} />
            <ReassignDialog order={order} open={dialog === "reassign"} onClose={close} onDone={done} />
        </div>
    );
}

type DialogProps = { open: boolean; onClose: () => void; onDone: () => void };

function AssignDialog({ orderId, open, onClose, onDone }: DialogProps & { orderId: string }) {
    return (
        <Modal open={open} onClose={onClose} title="Назначить исполнителя">
            {open && <AssignForm orderId={orderId} onClose={onClose} onDone={onDone} />}
        </Modal>
    );
}

function AssignForm({ orderId, onClose, onDone }: Omit<DialogProps, "open"> & { orderId: string }) {
    const [selected, setSelected] = useState<SpecialistListItem | null>(null);
    const { pending, run } = useAction({ success: "Предложение отправлено исполнителю" });
    const { reload: reloadCounts } = useCounts();

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selected) return;
        const ok = await run(() => ordersApi.assign(orderId, selected.id));
        if (ok) {
            reloadCounts();
            onDone();
        }
    };

    return (
        <form onSubmit={submit} className="space-y-4">
            <p className="text-sm text-white/60">
                Исполнитель получит предложение так же, как при обычном подборе. В списке только
                верифицированные и не заблокированные.
            </p>
            <SpecialistPicker selectedId={selected?.id ?? ""} onSelect={setSelected} />
            <div className="flex justify-end gap-3">
                <button type="button" onClick={onClose} className="btn-outline">
                    Отмена
                </button>
                <button type="submit" disabled={!selected || pending} className="btn">
                    {selected ? `Назначить: ${selected.displayName ?? "без имени"}` : "Назначить"}
                </button>
            </div>
        </form>
    );
}

function ReassignDialog({ order, open, onClose, onDone }: DialogProps & { order: OrderDetail }) {
    const { pending, run } = useAction({ success: "Заказ передан, ищем нового исполнителя" });
    const { reload: reloadCounts } = useCounts();
    const compensation = order.price != null ? Number(order.price) * 0.1 : null;

    return (
        <NoteDialog
            open={open}
            onClose={onClose}
            title="Передать заказ другому исполнителю"
            label="Причина передачи"
            placeholder="Например: исполнитель не выходит на связь, срок сорван"
            submitLabel="Передать заказ"
            danger
            pending={pending}
            onSubmit={async (note) => {
                const ok = await run(() => ordersApi.reassign(order.id, note));
                if (ok) {
                    reloadCounts();
                    onDone();
                }
            }}
        >
            <p className="text-sm text-white/60">
                Исполнитель будет снят с заказа, а бизнесу начислится компенсация из комиссии платформы
                {compensation !== null && (
                    <>
                        {" "}
                        (около <span className="font-medium text-white">{formatMoney(compensation)}</span>)
                    </>
                )}
                . Деньги в эскроу остаются.
            </p>
        </NoteDialog>
    );
}

import type {
    AssignmentStatus,
    DeliveryStatus,
    EscrowStatus,
    OrderStatus,
    TxType,
} from "@/types/order";
import type { DisciplineType, LegalForm, TrainingStatus } from "@/types/queues";

export type Tone = "accent" | "warning" | "danger" | "muted";

export type StatusMeta = { label: string; tone: Tone };

export const TONE_CLASS: Record<Tone, string> = {
    accent: "border-accent/30 bg-accent/10 text-accent",
    warning: "border-warning/30 bg-warning/10 text-warning",
    danger: "border-danger/30 bg-danger/10 text-danger",
    muted: "border-white/10 bg-white/5 text-white/50",
};

export const ORDER_STATUS: Record<OrderStatus, StatusMeta> = {
    SOLUTIONS_PENDING: { label: "Выбор решения", tone: "muted" },
    SEARCHING: { label: "Подбор исполнителя", tone: "accent" },
    AWAITING_SPECIALIST: { label: "Ждём исполнителя", tone: "accent" },
    PRICE_REVIEW: { label: "Оспаривание цены", tone: "warning" },
    AWAITING_BUSINESS_CONFIRM: { label: "Ждём подтверждения бизнеса", tone: "warning" },
    AWAITING_PAYMENT: { label: "Ожидает оплаты", tone: "warning" },
    PAYMENT_OVERDUE: { label: "Оплата просрочена", tone: "danger" },
    PAUSED: { label: "На паузе", tone: "muted" },
    IN_PROGRESS: { label: "В разработке", tone: "accent" },
    DELIVERY_CHECK: { label: "Проверка сдачи", tone: "accent" },
    AWAITING_BUSINESS_REVIEW: { label: "Приёмка бизнесом", tone: "warning" },
    REVISION: { label: "На доработке", tone: "warning" },
    DISPUTED: { label: "Спор по приёмке", tone: "danger" },
    TRAINING: { label: "Обучение", tone: "accent" },
    COMPLETED: { label: "Завершён", tone: "muted" },
    NEEDS_ADMIN: { label: "Нужен администратор", tone: "danger" },
    CANCELLED: { label: "Отменён", tone: "muted" },
};

export const ORDER_STATUSES = Object.keys(ORDER_STATUS) as OrderStatus[];

export const ASSIGNMENT_STATUS: Record<AssignmentStatus, StatusMeta> = {
    OFFERED: { label: "Предложено", tone: "accent" },
    ACCEPTED: { label: "Принято", tone: "accent" },
    DECLINED: { label: "Отказ", tone: "danger" },
    SKIPPED: { label: "Не ответил", tone: "danger" },
    DISPUTING: { label: "Оспаривает", tone: "warning" },
    EXPIRED: { label: "Истекло", tone: "muted" },
    CANCELLED: { label: "Отменено", tone: "muted" },
    REPLACED: { label: "Заменён", tone: "muted" },
};

export const DELIVERY_STATUS: Record<DeliveryStatus, StatusMeta> = {
    UPLOADING: { label: "Загрузка", tone: "muted" },
    SCANNING: { label: "Антивирус", tone: "accent" },
    INFECTED: { label: "Вирус", tone: "danger" },
    AI_CHECK: { label: "Проверка ИИ", tone: "accent" },
    AI_FAILED: { label: "ИИ не принял", tone: "danger" },
    READY_FOR_BUSINESS: { label: "На приёмке", tone: "warning" },
    ACCEPTED: { label: "Принята", tone: "accent" },
    REJECTED: { label: "Отклонена", tone: "danger" },
};

export const ESCROW_STATUS: Record<EscrowStatus, StatusMeta> = {
    CREATED: { label: "Создан", tone: "muted" },
    HELD: { label: "Заморожен", tone: "warning" },
    RELEASED: { label: "Выплачен", tone: "accent" },
    REFUNDED: { label: "Возвращён", tone: "muted" },
};

export const TRAINING_STATUS: Record<TrainingStatus, StatusMeta> = {
    PENDING: { label: "Новая", tone: "warning" },
    IN_PROGRESS: { label: "В работе", tone: "accent" },
    DONE: { label: "Проведено", tone: "muted" },
};

export const TX_TYPE: Record<TxType, { label: string; sign: 1 | -1 | 0 }> = {
    DEPOSIT: { label: "Оплата бизнесом", sign: 1 },
    PAYOUT: { label: "Выплата исполнителю", sign: -1 },
    COMMISSION: { label: "Комиссия платформы", sign: 0 },
    PENALTY: { label: "Штраф за просрочку", sign: 0 },
    COMPENSATION: { label: "Компенсация бизнесу", sign: -1 },
    REFUND: { label: "Возврат", sign: -1 },
};

export const LEGAL_FORM: Record<LegalForm, string> = {
    SELF_EMPLOYED: "Самозанятый",
    SOLE_PROPRIETOR: "ИП",
    LLC: "ООО",
    JSC: "АО",
};

export const DISCIPLINE: Record<DisciplineType, StatusMeta> = {
    SKIP: { label: "Пропуск", tone: "warning" },
    REFUSAL: { label: "Отказ", tone: "warning" },
    DEADLINE_MISSED: { label: "Срыв срока", tone: "danger" },
    WARN: { label: "Предупреждение", tone: "warning" },
    BAN: { label: "Бан", tone: "danger" },
    UNBAN: { label: "Разбан", tone: "accent" },
    AI_FAIL: { label: "Провал ИИ-проверки", tone: "warning" },
};

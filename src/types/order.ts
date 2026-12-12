import type { Money } from "./common";

export type OrderStatus =
    | "SOLUTIONS_PENDING"
    | "SEARCHING"
    | "AWAITING_SPECIALIST"
    | "PRICE_REVIEW"
    | "AWAITING_BUSINESS_CONFIRM"
    | "AWAITING_PAYMENT"
    | "PAYMENT_OVERDUE"
    | "PAUSED"
    | "IN_PROGRESS"
    | "DELIVERY_CHECK"
    | "AWAITING_BUSINESS_REVIEW"
    | "REVISION"
    | "DISPUTED"
    | "TRAINING"
    | "COMPLETED"
    | "NEEDS_ADMIN"
    | "CANCELLED";

export type AssignmentStatus =
    | "OFFERED"
    | "ACCEPTED"
    | "DECLINED"
    | "SKIPPED"
    | "DISPUTING"
    | "EXPIRED"
    | "CANCELLED"
    | "REPLACED";

export type DeliveryStatus =
    | "UPLOADING"
    | "SCANNING"
    | "INFECTED"
    | "AI_CHECK"
    | "AI_FAILED"
    | "READY_FOR_BUSINESS"
    | "ACCEPTED"
    | "REJECTED";

export type EscrowStatus = "CREATED" | "HELD" | "RELEASED" | "REFUNDED";

export type TxType = "DEPOSIT" | "PAYOUT" | "COMMISSION" | "PENALTY" | "COMPENSATION" | "REFUND";

export type OrderListItem = {
    id: string;
    status: OrderStatus;
    title: string | null;
    price: Money | null;
    specialistAmount: Money | null;
    deadlineAt: string | null;
    escalatedAt: string | null;
    latePenaltyPercent: number;
    updatedAt: string;
    adminNote: string | null;
    business: { companyName: string | null; user: { email: string } };
    specialist: { id: string; displayName: string | null; contact: string | null } | null;
};

export type OrdersQuery = {
    page?: number;
    limit?: number;
    status?: OrderStatus;
    attention?: boolean;
};

export type OrderAssignment = {
    id: string;
    specialistId: string;
    status: AssignmentStatus;
    price: Money;
    deadlineDays: number;
    declineReason: string | null;
    score: number | null;
    aiReason: string | null;
    offeredAt: string;
    expiresAt: string;
    respondedAt: string | null;
};

export type OrderDelivery = {
    id: string;
    attempt: number;
    status: DeliveryStatus;
    fileName: string;
    sizeBytes: number;
    comment: string | null;
    scanResult: string | null;
    aiVerdict: string | null;
    aiNotes: unknown;
    rejectReason: string | null;
    createdAt: string;
};

export type OrderEvent = {
    id: string;
    type: string;
    message: string;
    createdAt: string;
};

export type OrderTransaction = {
    id: string;
    type: TxType;
    amount: Money;
    note: string | null;
    createdAt: string;
};

export type OrderEscrow = {
    id: string;
    amount: Money;
    status: EscrowStatus;
    heldAt: string | null;
    releasedAt: string | null;
};

export type OrderDispute = {
    id: string;
    status: "PENDING" | "ADJUSTED" | "REJECTED";
    reason: string;
    proposedPrice: Money | null;
    proposedDays: number | null;
    finalPrice: Money | null;
    finalDays: number | null;
    moderatorNote: string | null;
    createdAt: string;
};

export type OrderDetail = Omit<OrderListItem, "business" | "specialist"> & {
    technicalSpec: string | null;
    difficulty: number | null;
    skillSlugs: string[];
    commissionRate: number;
    deadlineDays: number | null;
    needTraining: boolean;
    trainingSurcharge: Money;
    paymentDueAt: string | null;
    paidAt: string | null;
    startedAt: string | null;
    deliveredAt: string | null;
    completedAt: string | null;
    searchAttempts: number;
    aiFailCount: number;
    businessRejectCount: number;
    createdAt: string;
    business: {
        id: string;
        companyName: string | null;
        contactInfo: string | null;
        user: { email: string; phone: string | null; name: string | null };
    };
    specialist: {
        id: string;
        displayName: string | null;
        contact: string | null;
        coefficient: number;
        completedOrders: number;
        isBanned: boolean;
        user: { email: string; phone: string | null };
    } | null;
    assignments: OrderAssignment[];
    deliveries: OrderDelivery[];
    events: OrderEvent[];
    transactions: OrderTransaction[];
    escrow: OrderEscrow | null;
    disputes: OrderDispute[];
};

export type DownloadLink = { url: string; fileName: string };

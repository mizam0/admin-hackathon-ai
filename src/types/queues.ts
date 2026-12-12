import type { Money } from "./common";
import type { DeliveryStatus } from "./order";

export type PriceDispute = {
    id: string;
    assignmentId: string;
    orderId: string;
    proposedPrice: Money | null;
    proposedDays: number | null;
    reason: string;
    createdAt: string;
    assignment: { price: Money; deadlineDays: number; specialistId: string };
    order: { id: string; title: string | null; price: Money | null; technicalSpec: string | null };
};

export type ResolveDisputeBody = {
    action: "ADJUST" | "REJECT";
    finalPrice?: number;
    finalDays?: number;
    note: string;
};

export type Rejection = {
    id: string;
    title: string | null;
    technicalSpec: string | null;
    businessRejectCount: number;
    deliveries: {
        id: string;
        status: DeliveryStatus;
        comment: string | null;
        rejectReason: string | null;
        aiNotes: unknown;
    }[];
};

export type LegalForm = "SELF_EMPLOYED" | "SOLE_PROPRIETOR" | "LLC" | "JSC";

export type Verification = {
    id: string;
    legalForm: LegalForm;
    fullName: string;
    inn: string;
    ogrn: string | null;
    kpp: string | null;
    companyName: string | null;
    legalAddress: string | null;
    bankName: string;
    bik: string | null;
    accountNumber: string | null;
    corrAccount: string | null;
    phoneForPayout: string | null;
    fnsChecked: boolean;
    createdAt: string;
    specialist: { id: string; displayName: string | null; user: { email: string } };
};

export type DisciplineType =
    | "SKIP"
    | "REFUSAL"
    | "DEADLINE_MISSED"
    | "WARN"
    | "BAN"
    | "UNBAN"
    | "AI_FAIL";

export type Appeal = {
    id: string;
    text: string;
    createdAt: string;
    specialist: {
        id: string;
        displayName: string | null;
        coefficient: number;
        user: { email: string };
        disciplines: {
            id: string;
            type: DisciplineType;
            note: string | null;
            createdAt: string;
        }[];
    };
};

export type TrainingStatus = "PENDING" | "IN_PROGRESS" | "DONE";

export type TrainingItem = {
    id: string;
    orderId: string;
    traineeName: string;
    traineePhone: string;
    status: TrainingStatus;
    adminNote: string | null;
    createdAt: string;
    completedAt: string | null;
    order: { id: string; title: string | null };
};

export type TrainingDetail = Omit<TrainingItem, "order"> & {
    order: {
        id: string;
        title: string | null;
        technicalSpec: string | null;
        business: {
            companyName: string | null;
            contactInfo: string | null;
            user: { email: string; phone: string | null; name: string | null };
        };
        materials: { fileName: string; comment: string | null; url: string }[];
    };
};

export type Review = {
    id: string;
    rating: number;
    comment: string | null;
    allowContact: boolean;
    contactPhone: string | null;
    approved: boolean;
    createdAt: string;
    business: { companyName: string | null; user: { email: string } };
};

export type ReviewFilter = "pending" | "approved" | "all";

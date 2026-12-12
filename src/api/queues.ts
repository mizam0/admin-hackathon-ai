import { get, post } from "@/lib/api";
import type { Ok } from "@/types/common";
import type {
    Appeal,
    PriceDispute,
    Rejection,
    ResolveDisputeBody,
    Review,
    ReviewFilter,
    TrainingDetail,
    TrainingItem,
    TrainingStatus,
    Verification,
} from "@/types/queues";

export const disputesApi = {
    list: () => get<PriceDispute[]>("/admin/disputes"),
    resolve: (id: string, body: ResolveDisputeBody) => post<Ok>(`/admin/disputes/${id}/resolve`, body),
};

export const rejectionsApi = {
    list: () => get<Rejection[]>("/admin/rejections"),
    resolve: (orderId: string, justified: boolean, note: string) =>
        post<Ok>(`/admin/rejections/${orderId}/resolve`, { justified, note }),
};

export const verificationsApi = {
    list: () => get<Verification[]>("/admin/verifications"),
    resolve: (id: string, approve: boolean, reason?: string) =>
        post<Ok>(`/admin/verifications/${id}/resolve`, { approve, reason }),
};

export const appealsApi = {
    list: () => get<Appeal[]>("/admin/appeals"),
    resolve: (id: string, approve: boolean, note: string) =>
        post<Ok>(`/admin/appeals/${id}/resolve`, { approve, note }),
};

export const trainingApi = {
    list: (status?: TrainingStatus) => get<TrainingItem[]>("/admin/training", { params: { status } }),
    get: (id: string) => get<TrainingDetail>(`/admin/training/${id}`),
    start: (id: string) => post<Ok>(`/admin/training/${id}/start`),
    complete: (id: string, note?: string) => post<Ok>(`/admin/training/${id}/complete`, { note }),
};

const APPROVED_PARAM: Record<ReviewFilter, boolean | undefined> = {
    pending: false,
    approved: true,
    all: undefined,
};

export const reviewsApi = {
    list: (filter: ReviewFilter) =>
        get<Review[]>("/admin/reviews", { params: { approved: APPROVED_PARAM[filter] } }),
    moderate: (id: string, approved: boolean) =>
        post<Ok>(`/admin/reviews/${id}/moderate`, { approved }),
};

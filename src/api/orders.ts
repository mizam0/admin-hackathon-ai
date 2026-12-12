import { get, post } from "@/lib/api";
import type { Ok, Paginated } from "@/types/common";
import type {
    DownloadLink,
    OrderDetail,
    OrderListItem,
    OrdersQuery,
} from "@/types/order";

export const ordersApi = {
    list: (params: OrdersQuery) => get<Paginated<OrderListItem>>("/admin/orders", { params }),
    get: (id: string) => get<OrderDetail>(`/admin/orders/${id}`),
    assign: (id: string, specialistId: string) =>
        post<Ok>(`/admin/orders/${id}/assign`, { specialistId }),
    reassign: (id: string, note: string) =>
        post<Ok & { compensation: string }>(`/admin/orders/${id}/reassign`, { note }),
    setNote: (id: string, note: string) => post<Ok>(`/admin/orders/${id}/note`, { note }),
    download: (deliveryId: string) => get<DownloadLink>(`/admin/deliveries/${deliveryId}/download`),
};

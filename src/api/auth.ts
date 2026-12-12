import { get, post } from "@/lib/api";
import type { Admin, Ok } from "@/types/common";

export const authApi = {
    login: (login: string, password: string) => post<Ok>("/auth/admin/login", { login, password }),
    logout: () => post<Ok>("/auth/logout"),
    me: () => get<Admin>("/auth/me"),
};

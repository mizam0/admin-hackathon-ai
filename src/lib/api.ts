import axios, { AxiosError, type AxiosRequestConfig, type InternalAxiosRequestConfig } from "axios";

export const SESSION_EXPIRED_EVENT = "admin:session-expired";

export class ApiError extends Error {
    status: number;

    constructor(message: string, status: number) {
        super(message);
        this.name = "ApiError";
        this.status = status;
    }
}

type Retryable = InternalAxiosRequestConfig & { _retry?: boolean };
type ErrorBody = { message?: string | string[] };

export const http = axios.create({
    baseURL: "/api",
    withCredentials: true,
    headers: { "Content-Type": "application/json" },
});

let refreshing: Promise<boolean> | null = null;

// Refresh-токен одноразовый, поэтому параллельные запросы делят один refresh
export const refresh = () =>
    (refreshing ??= axios
        .post("/api/auth/refresh", undefined, { withCredentials: true })
        .then(() => true)
        .catch(() => false)
        .finally(() => {
            refreshing = null;
        }));

const toError = (error: AxiosError<ErrorBody>) => {
    const raw = error.response?.data?.message;
    const message = raw
        ? [raw].flat().join(", ")
        : error.response
          ? "Ошибка сервера"
          : "Нет связи с сервером";
    return new ApiError(message, error.response?.status ?? 0);
};

http.interceptors.response.use(
    (res) => res,
    async (error: AxiosError<ErrorBody>) => {
        const config = error.config as Retryable | undefined;
        const url = config?.url ?? "";

        if (
            error.response?.status === 401 &&
            config &&
            !config._retry &&
            !url.startsWith("/auth/")
        ) {
            config._retry = true;
            if (await refresh()) return http(config);
            if (typeof window !== "undefined") window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
        }

        return Promise.reject(toError(error));
    },
);

export const get = <T>(url: string, config?: AxiosRequestConfig) =>
    http.get<T>(url, config).then((r) => r.data);

export const post = <T>(url: string, body?: unknown) => http.post<T>(url, body).then((r) => r.data);

export const errorMessage = (e: unknown, fallback = "Что-то пошло не так") =>
    e instanceof Error && e.message ? e.message : fallback;

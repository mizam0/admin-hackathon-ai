import type { Money } from "@/types/common";

export const formatMoney = (v: Money | null | undefined) =>
    v == null ? "—" : `${new Intl.NumberFormat("ru-RU").format(Math.round(Number(v)))} ₽`;

export const formatDate = (iso: string | null | undefined) =>
    iso
        ? new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric" }).format(
              new Date(iso),
          )
        : "—";

export const formatDateTime = (iso: string | null | undefined) =>
    iso
        ? new Intl.DateTimeFormat("ru-RU", {
              day: "numeric",
              month: "short",
              hour: "2-digit",
              minute: "2-digit",
          }).format(new Date(iso))
        : "—";

export const formatBytes = (n: number) =>
    n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} МБ` : `${Math.max(1, Math.round(n / 1024))} КБ`;

export const formatPercent = (v: number) => `${Math.round(v * 100)}%`;

const MINUTE = 60_000;

export const timeAgo = (iso: string) => {
    const diff = Date.now() - new Date(iso).getTime();
    if (diff < MINUTE) return "только что";
    const minutes = Math.floor(diff / MINUTE);
    if (minutes < 60) return `${minutes} мин назад`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} ч назад`;
    return `${Math.floor(hours / 24)} дн назад`;
};

export const daysWord = (n: number) => {
    const m = Math.abs(n) % 100;
    const l = m % 10;
    if (m > 10 && m < 20) return "дней";
    if (l === 1) return "день";
    if (l >= 2 && l <= 4) return "дня";
    return "дней";
};

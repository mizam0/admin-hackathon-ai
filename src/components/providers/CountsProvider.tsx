"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { ordersApi } from "@/api/orders";
import { appealsApi, disputesApi, rejectionsApi, trainingApi, verificationsApi } from "@/api/queues";

export type QueueKey =
    | "attention"
    | "disputes"
    | "rejections"
    | "verifications"
    | "appeals"
    | "training";

type Counts = Record<QueueKey, number>;

interface CountsContextType {
    counts: Counts;
    reload: () => Promise<void>;
}

const EMPTY: Counts = {
    attention: 0,
    disputes: 0,
    rejections: 0,
    verifications: 0,
    appeals: 0,
    training: 0,
};

const POLL_MS = 60_000;

const CountsContext = createContext<CountsContextType | null>(null);

const safe = <T,>(p: Promise<T>, pick: (v: T) => number) => p.then(pick).catch(() => 0);

export function CountsProvider({ children }: { children: ReactNode }) {
    const [counts, setCounts] = useState<Counts>(EMPTY);

    const reload = useCallback(async () => {
        const [attention, disputes, rejections, verifications, appeals, training] = await Promise.all([
            safe(ordersApi.list({ attention: true, limit: 1 }), (r) => r.total),
            safe(disputesApi.list(), (r) => r.length),
            safe(rejectionsApi.list(), (r) => r.length),
            safe(verificationsApi.list(), (r) => r.length),
            safe(appealsApi.list(), (r) => r.length),
            safe(trainingApi.list(), (r) => r.length),
        ]);
        setCounts({ attention, disputes, rejections, verifications, appeals, training });
    }, []);

    useEffect(() => {
        reload();
        const timer = setInterval(reload, POLL_MS);
        return () => clearInterval(timer);
    }, [reload]);

    const value = useMemo(() => ({ counts, reload }), [counts, reload]);

    return <CountsContext.Provider value={value}>{children}</CountsContext.Provider>;
}

export function useCounts() {
    const context = useContext(CountsContext);
    if (!context) throw new Error("useCounts must be used within CountsProvider");
    return context;
}

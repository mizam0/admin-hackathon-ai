"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

import { EmptyState, ErrorState } from "@/components/ui/States";
import Spinner from "@/components/ui/Spinner";

type Props<T> = {
    data: T[] | null;
    loading: boolean;
    error: string;
    emptyTitle: string;
    emptyHint?: string;
    onRetry: () => void;
    render: (item: T) => ReactNode;
    getKey: (item: T) => string;
};

/** Список карточек очереди с состояниями загрузки, ошибки и пустого списка */
export default function QueueView<T>({
    data,
    loading,
    error,
    emptyTitle,
    emptyHint,
    onRetry,
    render,
    getKey,
}: Props<T>) {
    if (loading && !data) return <Spinner full />;
    if (error && !data) return <ErrorState message={error} onRetry={onRetry} />;
    if (!data?.length) return <EmptyState title={emptyTitle} hint={emptyHint} />;

    return (
        <div className="space-y-4">
            {data.map((item, i) => (
                <motion.div
                    key={getKey(item)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: Math.min(i, 8) * 0.04 }}
                >
                    {render(item)}
                </motion.div>
            ))}
        </div>
    );
}

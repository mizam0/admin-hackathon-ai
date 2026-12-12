"use client";

import { CheckCircle, WarningCircle } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";

type ToastKind = "success" | "error";
type ToastItem = { id: number; kind: ToastKind; text: string };

interface ToastContextType {
    success: (text: string) => void;
    error: (text: string) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

const LIFETIME_MS = 4000;

export function ToastProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<ToastItem[]>([]);
    const counter = useRef(0);

    const push = useCallback((kind: ToastKind, text: string) => {
        const id = ++counter.current;
        setItems((list) => [...list, { id, kind, text }]);
        setTimeout(() => setItems((list) => list.filter((t) => t.id !== id)), LIFETIME_MS);
    }, []);

    const value = useMemo<ToastContextType>(
        () => ({
            success: (text) => push("success", text),
            error: (text) => push("error", text),
        }),
        [push],
    );

    return (
        <ToastContext.Provider value={value}>
            {children}
            <div className="pointer-events-none fixed right-4 bottom-4 z-100 flex w-full max-w-sm flex-col gap-2">
                <AnimatePresence>
                    {items.map((t) => (
                        <motion.div
                            key={t.id}
                            layout
                            initial={{ opacity: 0, y: 16, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, x: 24 }}
                            transition={{ duration: 0.2 }}
                            role="status"
                            className={`card pointer-events-auto flex items-start gap-3 px-4 py-3 text-sm ${
                                t.kind === "error" ? "border-danger/40" : "border-accent/30"
                            }`}
                        >
                            {t.kind === "error" ? (
                                <WarningCircle size={20} weight="fill" className="shrink-0 text-danger" />
                            ) : (
                                <CheckCircle size={20} weight="fill" className="shrink-0 text-accent" />
                            )}
                            <span className="leading-5">{t.text}</span>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);
    if (!context) throw new Error("useToast must be used within ToastProvider");
    return context;
}

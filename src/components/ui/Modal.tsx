"use client";

import { X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, type ReactNode } from "react";

type Props = {
    open: boolean;
    onClose: () => void;
    title?: string;
    wide?: boolean;
    children: ReactNode;
};

export default function Modal({ open, onClose, title, wide, children }: Props) {
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open, onClose]);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-90 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:px-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        onClick={(e) => e.stopPropagation()}
                        initial={{ y: 40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 40, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className={`card relative max-h-[90vh] w-full overflow-y-auto rounded-b-none p-6 sm:rounded-b-2xl sm:p-8 ${
                            wide ? "max-w-2xl" : "max-w-lg"
                        }`}
                    >
                        <button
                            onClick={onClose}
                            aria-label="Закрыть"
                            className="absolute top-4 right-4 cursor-pointer text-white/40 transition hover:text-white"
                        >
                            <X size={20} />
                        </button>
                        {title && <h2 className="pr-8 text-xl font-semibold">{title}</h2>}
                        <div className={title ? "mt-5" : ""}>{children}</div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

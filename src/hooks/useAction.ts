"use client";

import { useCallback, useState } from "react";

import { useToast } from "@/components/providers/ToastProvider";
import { errorMessage } from "@/lib/api";

type Options = { success?: string };

/** Выполняет мутацию, показывает тост с результатом и возвращает признак успеха */
export function useAction(options: Options = {}) {
    const [pending, setPending] = useState(false);
    const toast = useToast();
    const { success } = options;

    const run = useCallback(
        async <T,>(fn: () => Promise<T>): Promise<boolean> => {
            setPending(true);
            try {
                await fn();
                if (success) toast.success(success);
                return true;
            } catch (e) {
                toast.error(errorMessage(e));
                return false;
            } finally {
                setPending(false);
            }
        },
        [success, toast],
    );

    return { pending, run };
}

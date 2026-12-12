"use client";

import { useCallback, useEffect, useState, type DependencyList } from "react";

import { errorMessage } from "@/lib/api";

type State<T> = { data: T | null; error: string; loading: boolean };

export function useLoad<T>(fn: () => Promise<T>, deps: DependencyList = []) {
    const [state, setState] = useState<State<T>>({ data: null, error: "", loading: true });

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const load = useCallback(() => {
        setState((s) => ({ ...s, loading: true, error: "" }));
        return fn()
            .then((data) => setState({ data, error: "", loading: false }))
            .catch((e) => setState((s) => ({ ...s, error: errorMessage(e), loading: false })));
    }, deps);

    useEffect(() => {
        load();
    }, [load]);

    return { ...state, reload: load };
}

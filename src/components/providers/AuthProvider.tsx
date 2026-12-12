"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import { authApi } from "@/api/auth";
import { SESSION_EXPIRED_EVENT, refresh } from "@/lib/api";
import type { Admin } from "@/types/common";

interface AuthContextType {
    admin: Admin | null;
    isLoading: boolean;
    login: (login: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [admin, setAdmin] = useState<Admin | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const load = useCallback(async () => {
        try {
            let me: Admin;
            try {
                me = await authApi.me();
            } catch {
                if (!(await refresh())) throw new Error("no session");
                me = await authApi.me();
            }
            // Сессия обычного пользователя не даёт доступа в админку
            setAdmin(me.role === "ADMIN" ? me : null);
        } catch {
            setAdmin(null);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const login = useCallback(
        async (loginValue: string, password: string) => {
            await authApi.login(loginValue, password);
            await load();
        },
        [load],
    );

    const logout = useCallback(async () => {
        await authApi.logout().catch(() => null);
        setAdmin(null);
    }, []);

    useEffect(() => {
        load();
    }, [load]);

    useEffect(() => {
        const onExpired = () => setAdmin(null);
        window.addEventListener(SESSION_EXPIRED_EVENT, onExpired);
        return () => window.removeEventListener(SESSION_EXPIRED_EVENT, onExpired);
    }, []);

    const value = useMemo<AuthContextType>(
        () => ({ admin, isLoading, login, logout }),
        [admin, isLoading, login, logout],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth must be used within AuthProvider");
    return context;
}

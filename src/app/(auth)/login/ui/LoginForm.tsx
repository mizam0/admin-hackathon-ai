"use client";

import { LockKey, User } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { useAuth } from "@/components/providers/AuthProvider";
import { errorMessage } from "@/lib/api";

export default function LoginForm() {
    const { admin, isLoading, login } = useAuth();
    const router = useRouter();
    const [loginValue, setLoginValue] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [pending, setPending] = useState(false);

    useEffect(() => {
        if (!isLoading && admin) router.replace("/dashboard");
    }, [isLoading, admin, router]);

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setPending(true);
        try {
            await login(loginValue.trim(), password);
        } catch (err) {
            setError(errorMessage(err, "Не удалось войти"));
        } finally {
            setPending(false);
        }
    };

    return (
        <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="card relative w-full max-w-md space-y-6 p-8"
        >
            <div>
                <p className="text-3xl font-bold tracking-tight">
                    180<span className="text-accent">%</span>
                </p>
                <h1 className="mt-6 text-2xl font-semibold">Вход в админку</h1>
                <p className="mt-1 text-sm text-muted">Только для администраторов платформы</p>
            </div>

            <label className="block">
                <span className="mb-2 block text-sm text-white/60">Логин</span>
                <div className="relative">
                    <User size={18} className="absolute top-1/2 left-4 -translate-y-1/2 text-white/30" />
                    <input
                        autoFocus
                        autoComplete="username"
                        maxLength={100}
                        value={loginValue}
                        onChange={(e) => setLoginValue(e.target.value)}
                        className="field pl-11"
                    />
                </div>
            </label>

            <label className="block">
                <span className="mb-2 block text-sm text-white/60">Пароль</span>
                <div className="relative">
                    <LockKey size={18} className="absolute top-1/2 left-4 -translate-y-1/2 text-white/30" />
                    <input
                        type="password"
                        autoComplete="current-password"
                        maxLength={72}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="field pl-11"
                    />
                </div>
            </label>

            {error && (
                <p role="alert" className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
                    {error}
                </p>
            )}

            <button type="submit" disabled={pending || !loginValue.trim() || !password} className="btn w-full">
                {pending ? "Входим…" : "Войти"}
            </button>
        </motion.form>
    );
}

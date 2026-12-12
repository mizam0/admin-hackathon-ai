"use client";

import { SignOut } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { useAuth } from "@/components/providers/AuthProvider";
import { useCounts } from "@/components/providers/CountsProvider";
import { NAV } from "@/lib/nav";

type Props = { onNavigate?: () => void };

export default function Sidebar({ onNavigate }: Props) {
    const pathname = usePathname();
    const router = useRouter();
    const { admin, logout } = useAuth();
    const { counts } = useCounts();

    const onLogout = async () => {
        await logout();
        router.replace("/login");
    };

    return (
        <div className="flex h-full flex-col">
            <Link
                href="/dashboard"
                onClick={onNavigate}
                className="flex items-center gap-2 px-6 py-6 text-2xl font-bold tracking-tight"
            >
                180<span className="text-accent">%</span>
                <span className="rounded-md border border-accent/30 bg-accent/10 px-2 py-0.5 text-[10px] font-semibold tracking-widest text-accent uppercase">
                    admin
                </span>
            </Link>

            <nav className="flex-1 space-y-6 overflow-y-auto px-3 pb-6">
                {NAV.map((group) => (
                    <div key={group.title}>
                        <p className="px-3 pb-2 text-[11px] font-semibold tracking-[0.14em] text-white/30 uppercase">
                            {group.title}
                        </p>
                        <ul className="space-y-1">
                            {group.items.map((item) => {
                                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                                const count = item.queue ? counts[item.queue] : 0;
                                return (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            onClick={onNavigate}
                                            aria-current={active ? "page" : undefined}
                                            className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                                                active ? "text-white" : "text-white/55 hover:bg-white/5 hover:text-white"
                                            }`}
                                        >
                                            {active && (
                                                <motion.span
                                                    layoutId="nav-active"
                                                    className="absolute inset-0 rounded-xl border border-accent/25 bg-accent/10"
                                                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                                                />
                                            )}
                                            <item.icon
                                                size={20}
                                                weight={active ? "fill" : "regular"}
                                                className={`relative ${active ? "text-accent" : ""}`}
                                            />
                                            <span className="relative flex-1">{item.label}</span>
                                            {count > 0 && (
                                                <span className="relative rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold text-black">
                                                    {count}
                                                </span>
                                            )}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </nav>

            <div className="flex items-center justify-between gap-3 border-t border-white/8 px-6 py-4">
                <div className="min-w-0">
                    <p className="text-xs text-white/40">Администратор</p>
                    <p className="truncate text-sm font-medium">{admin?.login}</p>
                </div>
                <button
                    onClick={onLogout}
                    aria-label="Выйти"
                    className="cursor-pointer rounded-xl border border-white/10 p-2.5 text-white/50 transition hover:text-white"
                >
                    <SignOut size={18} />
                </button>
            </div>
        </div>
    );
}

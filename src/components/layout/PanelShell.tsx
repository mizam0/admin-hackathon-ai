"use client";

import { List, X } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

import Sidebar from "@/components/layout/Sidebar";
import { useAuth } from "@/components/providers/AuthProvider";
import { CountsProvider } from "@/components/providers/CountsProvider";
import Spinner from "@/components/ui/Spinner";
import { FLAT_NAV } from "@/lib/nav";

export default function PanelShell({ children }: { children: ReactNode }) {
    const { admin, isLoading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        if (!isLoading && !admin) router.replace("/login");
    }, [isLoading, admin, router]);

    useEffect(() => setMenuOpen(false), [pathname]);

    if (isLoading || !admin) return <Spinner full />;

    const current = FLAT_NAV.find((i) => pathname === i.href || pathname.startsWith(`${i.href}/`));

    return (
        <CountsProvider>
            <div className="min-h-screen lg:pl-72">
                <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-white/8 bg-surface lg:block">
                    <Sidebar />
                </aside>

                <header className="sticky top-0 z-40 flex items-center gap-3 border-b border-white/8 bg-background/85 px-4 py-3 backdrop-blur-xl lg:hidden">
                    <button
                        onClick={() => setMenuOpen(true)}
                        aria-label="Меню"
                        className="cursor-pointer rounded-xl border border-white/10 p-2.5"
                    >
                        <List size={18} />
                    </button>
                    <span className="font-semibold">{current?.label ?? "180% admin"}</span>
                </header>

                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            className="fixed inset-0 z-60 bg-black/70 backdrop-blur-sm lg:hidden"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMenuOpen(false)}
                        >
                            <motion.aside
                                className="relative h-full w-72 border-r border-white/8 bg-surface"
                                initial={{ x: -288 }}
                                animate={{ x: 0 }}
                                exit={{ x: -288 }}
                                transition={{ duration: 0.25 }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    onClick={() => setMenuOpen(false)}
                                    aria-label="Закрыть меню"
                                    className="absolute top-5 right-4 z-10 cursor-pointer text-white/40 hover:text-white"
                                >
                                    <X size={20} />
                                </button>
                                <Sidebar onNavigate={() => setMenuOpen(false)} />
                            </motion.aside>
                        </motion.div>
                    )}
                </AnimatePresence>

                <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10">{children}</main>
            </div>
        </CountsProvider>
    );
}

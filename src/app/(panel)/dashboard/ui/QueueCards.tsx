"use client";

import { ArrowRight } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import Link from "next/link";

import { useCounts } from "@/components/providers/CountsProvider";
import { NAV } from "@/lib/nav";

const QUEUE_ITEMS = NAV.flatMap((g) => g.items).filter((i) => i.queue);

export default function QueueCards() {
    const { counts } = useCounts();

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {QUEUE_ITEMS.map((item, i) => {
                const count = counts[item.queue!];
                return (
                    <motion.div
                        key={item.href}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: i * 0.05 }}
                    >
                        <Link
                            href={item.href}
                            className={`card group flex items-center justify-between gap-4 p-6 transition hover:border-accent/40 ${
                                count > 0 ? "" : "opacity-70"
                            }`}
                        >
                            <div>
                                <item.icon size={26} className={count > 0 ? "text-accent" : "text-white/40"} />
                                <p className="mt-4 text-sm text-white/60">{item.label}</p>
                                <p className="mt-1 text-4xl font-semibold tracking-tight">{count}</p>
                            </div>
                            <ArrowRight
                                size={20}
                                className="text-white/30 transition group-hover:translate-x-1 group-hover:text-accent"
                            />
                        </Link>
                    </motion.div>
                );
            })}
        </div>
    );
}

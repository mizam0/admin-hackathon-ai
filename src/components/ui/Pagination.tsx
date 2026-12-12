"use client";

import { CaretLeft, CaretRight } from "@phosphor-icons/react";

type Props = { page: number; limit: number; total: number; onChange: (page: number) => void };

export default function Pagination({ page, limit, total, onChange }: Props) {
    const pages = Math.max(1, Math.ceil(total / limit));
    if (pages <= 1) return null;

    return (
        <div className="mt-6 flex items-center justify-between text-sm text-white/50">
            <span>
                Страница {page} из {pages} · всего {total}
            </span>
            <div className="flex gap-2">
                <button
                    onClick={() => onChange(page - 1)}
                    disabled={page <= 1}
                    aria-label="Назад"
                    className="btn-outline px-3!"
                >
                    <CaretLeft size={16} />
                </button>
                <button
                    onClick={() => onChange(page + 1)}
                    disabled={page >= pages}
                    aria-label="Вперёд"
                    className="btn-outline px-3!"
                >
                    <CaretRight size={16} />
                </button>
            </div>
        </div>
    );
}

"use client";

import { Check, MagnifyingGlass } from "@phosphor-icons/react";
import { useState } from "react";

import { specialistsApi } from "@/api/specialists";
import Spinner from "@/components/ui/Spinner";
import { useDebounced } from "@/hooks/useDebounced";
import { useLoad } from "@/hooks/useLoad";
import { formatPercent } from "@/lib/format";
import type { SpecialistListItem } from "@/types/specialist";

const LIMIT = 8;

type Props = { selectedId: string; onSelect: (specialist: SpecialistListItem) => void };

export default function SpecialistPicker({ selectedId, onSelect }: Props) {
    const [search, setSearch] = useState("");
    const query = useDebounced(search.trim());

    const { data, loading, error } = useLoad(
        () =>
            specialistsApi.list({
                assignable: true,
                limit: LIMIT,
                search: query || undefined,
            }),
        [query],
    );

    return (
        <div>
            <div className="relative">
                <MagnifyingGlass
                    size={16}
                    className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-white/35"
                />
                <input
                    autoFocus
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    maxLength={100}
                    placeholder="Имя, email или ID профиля"
                    aria-label="Поиск исполнителя"
                    className="field pl-11"
                />
            </div>

            <div className="mt-3 max-h-72 overflow-y-auto">
                {loading && !data ? (
                    <Spinner />
                ) : error && !data ? (
                    <p className="py-6 text-center text-sm text-danger">{error}</p>
                ) : !data?.items.length ? (
                    <p className="py-6 text-center text-sm text-muted">
                        Подходящих исполнителей не найдено. Доступны только верифицированные и не
                        заблокированные.
                    </p>
                ) : (
                    <ul className="space-y-2">
                        {data.items.map((s) => (
                            <SpecialistRow
                                key={s.id}
                                specialist={s}
                                selected={s.id === selectedId}
                                onSelect={() => onSelect(s)}
                            />
                        ))}
                    </ul>
                )}
            </div>

            {data && data.total > data.items.length && (
                <p className="mt-2 text-xs text-white/35">
                    Показаны первые {data.items.length} из {data.total}. Уточните поиск.
                </p>
            )}
        </div>
    );
}

function SpecialistRow({
    specialist: s,
    selected,
    onSelect,
}: {
    specialist: SpecialistListItem;
    selected: boolean;
    onSelect: () => void;
}) {
    return (
        <li>
            <button
                type="button"
                onClick={onSelect}
                aria-pressed={selected}
                className={`flex w-full cursor-pointer items-start gap-3 rounded-xl border p-3 text-left transition ${
                    selected
                        ? "border-accent/50 bg-accent/10"
                        : "border-white/10 hover:border-white/25 hover:bg-white/5"
                }`}
            >
                <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-2 text-sm font-medium">
                        <span className="truncate">{s.displayName ?? "Без имени"}</span>
                        {!s.isAvailable && (
                            <span className="shrink-0 rounded-full border border-white/10 px-2 py-0.5 text-[10px] font-normal text-white/45">
                                не принимает заказы
                            </span>
                        )}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-white/40">
                        {s.user.email} · коэф. {formatPercent(s.coefficient)} · заказов:{" "}
                        {s.completedOrders}
                    </p>
                    {s.skills.length > 0 && (
                        <p className="mt-1.5 truncate text-xs text-white/55">
                            {s.skills.map((x) => x.skill.name).join(", ")}
                        </p>
                    )}
                </div>
                {selected && <Check size={18} weight="bold" className="mt-0.5 shrink-0 text-accent" />}
            </button>
        </li>
    );
}

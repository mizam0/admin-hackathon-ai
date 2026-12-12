import {
    ArrowsLeftRight,
    Gavel,
    GraduationCap,
    ListChecks,
    Scales,
    SealCheck,
    SquaresFour,
    Star,
    type Icon,
} from "@phosphor-icons/react";

import type { QueueKey } from "@/components/providers/CountsProvider";

export type NavItem = { label: string; href: string; icon: Icon; queue?: QueueKey };
export type NavGroup = { title: string; items: NavItem[] };

export const NAV: NavGroup[] = [
    {
        title: "Обзор",
        items: [{ label: "Дашборд", href: "/dashboard", icon: SquaresFour }],
    },
    {
        title: "Заказы",
        items: [
            { label: "Заказы", href: "/orders", icon: ListChecks, queue: "attention" },
            { label: "Оспаривания цены", href: "/disputes", icon: ArrowsLeftRight, queue: "disputes" },
            { label: "Споры по приёмке", href: "/rejections", icon: Scales, queue: "rejections" },
            { label: "Обучение", href: "/training", icon: GraduationCap, queue: "training" },
        ],
    },
    {
        title: "Исполнители",
        items: [
            { label: "Верификации", href: "/verifications", icon: SealCheck, queue: "verifications" },
            { label: "Апелляции", href: "/appeals", icon: Gavel, queue: "appeals" },
        ],
    },
    {
        title: "Контент",
        items: [{ label: "Отзывы", href: "/reviews", icon: Star }],
    },
];

export const FLAT_NAV = NAV.flatMap((g) => g.items);

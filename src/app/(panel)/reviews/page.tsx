import type { Metadata } from "next";

import PageHeader from "@/components/ui/PageHeader";
import ReviewsView from "./ui/ReviewsView";

export const metadata: Metadata = { title: "Отзывы" };

export default function ReviewsPage() {
    return (
        <>
            <PageHeader
                eyebrow="Контент"
                title="Отзывы"
                description="Одобренные отзывы показываются на сайте. Контактный телефон виден публично, только если автор разрешил."
            />
            <ReviewsView />
        </>
    );
}

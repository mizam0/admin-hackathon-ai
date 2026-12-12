import type { Metadata } from "next";

import PageHeader from "@/components/ui/PageHeader";
import DisputesView from "./ui/DisputesView";

export const metadata: Metadata = { title: "Оспаривания цены" };

export default function DisputesPage() {
    return (
        <>
            <PageHeader
                eyebrow="Заказы"
                title="Оспаривания цены и срока"
                description="Исполнитель не согласен с условиями заказа. Измените условия или оставьте прежние — тогда предложение вернётся исполнителю."
            />
            <DisputesView />
        </>
    );
}

import type { Metadata } from "next";

import PageHeader from "@/components/ui/PageHeader";
import VerificationsView from "./ui/VerificationsView";

export const metadata: Metadata = { title: "Верификации" };

export default function VerificationsPage() {
    return (
        <>
            <PageHeader
                eyebrow="Исполнители"
                title="Заявки на верификацию"
                description="Проверьте реквизиты исполнителя. Одобренный исполнитель сможет брать заказы и получать выплаты."
            />
            <VerificationsView />
        </>
    );
}

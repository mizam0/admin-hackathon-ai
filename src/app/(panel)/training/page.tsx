import type { Metadata } from "next";

import PageHeader from "@/components/ui/PageHeader";
import TrainingView from "./ui/TrainingView";

export const metadata: Metadata = { title: "Обучение" };

export default function TrainingPage() {
    return (
        <>
            <PageHeader
                eyebrow="Заказы"
                title="Обучение сотрудников"
                description="Бизнес заказал обучение по готовому решению. Возьмите заявку в работу, проведите обучение и закройте заказ."
            />
            <TrainingView />
        </>
    );
}

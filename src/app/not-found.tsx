import Link from "next/link";

export default function NotFound() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
            <p className="eyebrow">404</p>
            <h1 className="text-3xl font-semibold">Страница не найдена</h1>
            <Link href="/dashboard" className="btn mt-2">
                На дашборд
            </Link>
        </main>
    );
}

import type { Metadata } from "next";

import LoginForm from "./ui/LoginForm";

export const metadata: Metadata = { title: "Вход" };

export default function LoginPage() {
    return (
        <main className="bg-grid relative flex min-h-screen items-center justify-center px-4">
            <div className="pointer-events-none absolute top-1/4 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
            <LoginForm />
        </main>
    );
}

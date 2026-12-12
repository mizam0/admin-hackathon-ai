import type { Metadata, Viewport } from "next";

import { AuthProvider } from "@/components/providers/AuthProvider";
import { ToastProvider } from "@/components/providers/ToastProvider";
import "./globals.css";

export const viewport: Viewport = {
    themeColor: "#0a0a0a",
    colorScheme: "dark",
};

export const metadata: Metadata = {
    title: {
        default: "180% — Админка",
        template: "%s | 180% admin",
    },
    description: "Панель администратора платформы 180%",
    robots: { index: false, follow: false },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ru">
            <body className="min-h-screen bg-background text-foreground antialiased">
                <AuthProvider>
                    <ToastProvider>{children}</ToastProvider>
                </AuthProvider>
            </body>
        </html>
    );
}

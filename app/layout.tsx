import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "직원 관리 대시보드",
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ko">
        <body className="bg-slate-50">{children}</body>
        </html>
    );
}
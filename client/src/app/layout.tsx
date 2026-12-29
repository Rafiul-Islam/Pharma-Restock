import type {Metadata} from "next";
import {Roboto} from "next/font/google";
import {ToastContainer } from "react-toastify";
import { QueryProvider } from "@/app/providers/QueryProvider";
import AuthProvider from "@/app/(auth)/Provider";
import SessionGuard from "@/app/(auth)/SessionGuard";
import Loader from "@/components/Loader";
import { ReactNode, Suspense } from "react";
import "./globals.css";

const roboto = Roboto({
    subsets: ["latin"],
    weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
    title: "Pharma Restock",
    description: "",
};

export default function RootLayout({children}: LayoutProps<"/">) {
    return (
        <html lang="en" data-theme="light">
        <body className={`${roboto.className}`} suppressHydrationWarning>
            <ToastContainer/>
            <QueryProvider>
                <AuthProvider>
                    <SessionGuard>
                        <ToastContainer
                            position="top-right"
                            autoClose={5000}
                            hideProgressBar={false}
                            newestOnTop={true}
                            closeOnClick={true}
                            rtl={false}
                            pauseOnFocusLoss={true}
                            draggable={false}
                            pauseOnHover={true}
                            theme="light"
                            icon={false}
                        />
                        <Suspense fallback={<Loader/>}>
                            <main className="min-h-[80vh]">{children}</main>
                        </Suspense>
                    </SessionGuard>
                </AuthProvider>
            </QueryProvider>
        </body>
        </html>
    );
}

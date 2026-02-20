import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
    title: "Lash Designer | Studio de Luxo",
    description: "Especialista em extensão de cílios. Seu olhar é sua assinatura. Realce-o com perfeição.",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="pt-BR">
            <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
                <Navbar />
                {children}
            </body>
        </html>
    );
}

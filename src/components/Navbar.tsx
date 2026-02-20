"use client";

import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-secondary/20 h-20 flex items-center px-6 md:px-12 justify-between">
            <div className="font-serif text-2xl tracking-tighter">
                STUDIO <span className="text-accent font-sans font-bold tracking-widest text-sm align-middle ml-2 uppercase">RAF MARIANO</span>
            </div>
            <div className="hidden md:flex gap-8 items-center text-xs uppercase tracking-[0.2em] font-medium">
                <Link href="#sobre" className="hover:text-accent transition-colors">Sobre</Link>
                <Link href="#servicos" className="hover:text-accent transition-colors">Serviços</Link>
                <Link href="#galeria" className="hover:text-accent transition-colors">Galeria</Link>
                <Link href="#contato" className="hover:text-accent transition-colors">Contato</Link>
                <Link href="#agendar" className="bg-primary text-white px-6 py-2 ml-4 hover:shadow-lg transition-all">Agendar</Link>
            </div>
            <button className="md:hidden text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
            </button>
        </nav>
    );
}

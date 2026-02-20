export default function Footer() {
    return (
        <footer className="py-20 px-6 md:px-12 bg-primary text-white">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 border-b border-white/10 pb-16">
                <div className="space-y-6">
                    <div className="font-serif text-3xl tracking-tighter">
                        STUDIO <span className="text-secondary font-sans font-light tracking-widest text-sm align-middle ml-2 uppercase">RAF MARIANO</span>
                    </div>
                    <p className="text-zinc-400 text-sm font-light leading-relaxed max-w-xs">
                        Especialista em realçar o seu olhar com técnica, elegância e exclusividade. Descubra sua melhor versão.
                    </p>
                </div>

                <div className="space-y-6">
                    <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-secondary">Navegação</h4>
                    <ul className="space-y-4 text-sm font-light text-zinc-300 uppercase tracking-widest">
                        <li><a href="#sobre" className="hover:text-white transition-colors">Sobre</a></li>
                        <li><a href="#servicos" className="hover:text-white transition-colors">Serviços</a></li>
                        <li><a href="#galeria" className="hover:text-white transition-colors">Galeria</a></li>
                        <li><a href="#agendar" className="hover:text-white transition-colors">Agendamento</a></li>
                    </ul>
                </div>

                <div className="space-y-6">
                    <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-secondary">Social</h4>
                    <ul className="space-y-4 text-sm font-light text-zinc-300 uppercase tracking-widest">
                        <li><a href="https://www.instagram.com/studiorafaelamariano/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a></li>
                        <li><a href="https://wa.me/5519991076774" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp</a></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-medium">
                <p>© 2026 Studio Rafaela Mariano. Todos os direitos reservados.</p>
                <p>Design by <span className="text-white">Antigravity</span></p>
            </div>
        </footer>
    );
}

import Image from "next/image";

export default function About() {
    return (
        <section id="sobre" className="py-24 px-6 md:px-12 bg-white scroll-mt-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div className="relative aspect-[4/5] overflow-hidden group border border-secondary/10">
                    <Image
                        src="/assets/profile-latest.jpg" // Image 2 for bio/about
                        alt="Rafaela Mariano"
                        fill
                        className="object-cover transition-all duration-1000 ease-in-out transform group-hover:scale-105"
                    />
                    <div className="absolute inset-0 border-[1px] border-accent/20 m-4 pointer-events-none" />
                </div>

                <div className="space-y-8">
                    <div className="space-y-4">
                        <span className="text-accent text-sm uppercase tracking-[0.3em] font-medium block">
                            A Profissional
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif leading-tight text-primary">
                            Rafaela Mariano
                        </h2>
                    </div>

                    <div className="space-y-6 text-zinc-600 font-light leading-relaxed text-lg">
                        <p>
                            Especialista com foco total em realçar a beleza natural de cada olhar através de técnicas avançadas de extensão de cílios.
                        </p>
                        <p>
                            Com anos de experiência e constante atualização em tendências internacionais, meu compromisso é proporcionar não apenas um serviço, mas uma <span className="text-primary font-medium italic">experiência exclusiva de autocuidado</span>.
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                            {[
                                "Técnicas Atualizadas",
                                "Materiais de Alta Qualidade",
                                "Atendimento Personalizado",
                                "Naturalidade & Durabilidade"
                            ].map((item) => (
                                <li key={item} className="flex items-center gap-3 text-sm uppercase tracking-widest">
                                    <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <blockquote className="border-l-2 border-secondary pl-6 py-2 italic text-primary/80 font-serif text-xl">
                        “Mais que extensão de cílios, uma experiência exclusiva pensada para valorizar sua beleza.”
                    </blockquote>

                    <div className="pt-4">
                        <a
                            href="https://www.instagram.com/studiorafaelamariano/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-accent border-b border-accent/30 pb-1 hover:border-accent transition-all"
                        >
                            <span>Acompanhe no Instagram</span>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

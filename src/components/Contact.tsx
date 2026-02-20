export default function Contact() {
    return (
        <section id="contato" className="py-24 px-6 md:px-12 bg-white scroll-mt-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
                <div className="space-y-12">
                    <div className="space-y-4">
                        <span className="text-accent text-sm uppercase tracking-[0.4em] font-medium block">
                            Onde Estamos
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif text-primary leading-tight">
                            Visite nosso <br /> Studio <span className="italic">Privé</span>
                        </h2>
                    </div>

                    <div className="space-y-8">
                        <div className="flex gap-6 items-start">
                            <div className="w-10 h-10 bg-zinc-50 flex items-center justify-center text-accent">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="text-xs uppercase tracking-widest font-bold mb-2">Localização</h4>
                                <p className="text-zinc-500 font-light">
                                    Rua das Orquídeas, 1234 - Sala 502<br />
                                    Centro Profissional Luxury, Rio de Janeiro - RJ
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-6 items-start">
                            <div className="w-10 h-10 bg-zinc-50 flex items-center justify-center text-accent">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="text-xs uppercase tracking-widest font-bold mb-2">Horário de Atendimento</h4>
                                <div className="text-zinc-500 font-light space-y-1">
                                    <p>Segunda à Sexta: 09:00 - 19:00</p>
                                    <p>Sábado: 08:30 - 14:00</p>
                                    <p className="italic text-accent">Domingo: Fechado</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <a
                        href="https://wa.me/5519991076774"
                        className="inline-flex items-center gap-4 bg-primary text-white px-10 py-5 group hover:shadow-2xl transition-all duration-300"
                    >
                        <span className="text-xs uppercase tracking-[0.3em] font-medium">Falar pelo WhatsApp</span>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 group-hover:translate-x-2 transition-transform">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                        </svg>
                    </a>
                </div>

                <div className="relative aspect-video md:aspect-auto h-full min-h-[400px] bg-zinc-100 grayscale hover:grayscale-0 transition-all duration-1000">
                    {/* Placeholder for Google Maps Embed */}
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3675.2961521782294!2d-43.1728964!3d-22.9035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x997f58a6a00a7d%3A0x8677f5a6a00a7d!2sRio%20de%20Janeiro!5e0!3m2!1sen!2sbr!4v1614000000000!5m2!1sen!2sbr"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen={true}
                        loading="lazy"
                        className="opacity-70 group-hover:opacity-100 transition-opacity"
                    ></iframe>
                </div>
            </div>
        </section>
    );
}

export default function Testimonials() {
    const testimonials = [
        {
            name: "Juliana Silva",
            text: "Experiência impecável! O Studio Rafa Mariano é o melhor que já fui. Meus cílios duraram muito e ficaram super naturais.",
            rating: 5,
        },
        {
            name: "Mariana Oliveira",
            text: "A Rafa é uma artista. O Volume Brasileiro que ela faz é leve e não incomoda nada. Recomendo de olhos fechados!",
            rating: 5,
        },
        {
            name: "Fernanda Costa",
            text: "Ambiente luxuoso e atendimento de primeira. Me senti uma princesa e saí com o olhar renovado. Voltarei sempre!",
            rating: 5,
        },
    ];

    return (
        <section className="py-24 px-6 md:px-12 bg-zinc-50 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <span className="text-accent text-sm uppercase tracking-[0.4em] font-medium block">
                        Depoimentos
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif text-primary">
                        O que as clientes dizem
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, idx) => (
                        <div key={idx} className="bg-white p-10 border border-secondary/10 relative group hover:shadow-xl transition-all duration-500">
                            <div className="flex gap-1 mb-6">
                                {[...Array(t.rating)].map((_, i) => (
                                    <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-accent">
                                        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                                    </svg>
                                ))}
                            </div>
                            <p className="text-zinc-600 font-light leading-relaxed mb-8 italic">
                                “{t.text}”
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="w-8 h-[1px] bg-secondary" />
                                <span className="text-xs uppercase tracking-widest font-bold text-primary">
                                    {t.name}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

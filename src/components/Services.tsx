import Image from "next/image";

const services = [
    {
        title: "Fio a Fio Clássico",
        description: "Para um olhar naturalmente realçado e elegante. Aplicação técnica precisa para um resultado sutil.",
        duration: "1h 30min",
        image: "/assets/3.jpg",
    },
    {
        title: "Volume Brasileiro",
        description: "O queridinho das clientes. Proporciona preenchimento e curvatura com leveza incomparável.",
        duration: "2h 00min",
        image: "/assets/4.jpg",
    },
    {
        title: "Volume Russo",
        description: "Glamour e intensidade. Técnica avançada para um olhar marcante, volumoso e sofisticado.",
        duration: "2h 30min",
        image: "/assets/5.jpg",
    },
    {
        title: "Híbrido",
        description: "O equilíbrio perfeito entre o clássico e o volume. Textura e preenchimento sob medida.",
        duration: "2h 00min",
        image: "/assets/6.jpg",
    },
];

export default function Services() {
    return (
        <section id="servicos" className="py-24 px-6 md:px-12 bg-zinc-50 scroll-mt-20">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <span className="text-accent text-sm uppercase tracking-[0.4em] font-medium block">
                        Nossos Serviços
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif text-primary">
                        Curadoria de Técnicas
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service) => (
                        <div key={service.title} className="group bg-white border border-secondary/10 overflow-hidden hover:shadow-2xl transition-all duration-500">
                            <div className="relative aspect-square overflow-hidden">
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    className={`object-cover group-hover:scale-110 transition-transform duration-700 ${service.title === "Volume Russo" ? "object-bottom" : "object-center"
                                        }`}
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                            </div>
                            <div className="p-8 space-y-4">
                                <div className="flex justify-between items-start gap-2">
                                    <h3 className="text-xl font-serif text-primary leading-tight group-hover:text-accent transition-colors">
                                        {service.title}
                                    </h3>
                                    <span className="shrink-0 text-[9px] uppercase tracking-widest text-accent font-bold border border-accent/30 px-3 py-1 rounded-full bg-accent/5">
                                        {service.duration}
                                    </span>
                                </div>
                                <p className="text-sm text-zinc-500 font-light leading-relaxed">
                                    {service.description}
                                </p>
                                <a
                                    href="#agendar"
                                    className="inline-block text-[10px] uppercase tracking-[0.2em] font-bold text-primary border-b border-secondary pb-1 hover:text-accent hover:border-accent transition-all"
                                >
                                    Agendar este serviço
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

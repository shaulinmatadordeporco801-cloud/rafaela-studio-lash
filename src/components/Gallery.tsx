import Image from "next/image";

const galleryImages = [
    "/assets/1.jpg",
    "/assets/profile-latest.jpg",
    "/assets/3.jpg",
    "/assets/4.jpg",
    "/assets/5.jpg",
    "/assets/6.jpg",
];

export default function Gallery() {
    return (
        <section id="galeria" className="py-24 px-6 md:px-12 bg-white scroll-mt-20">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div className="space-y-4">
                        <span className="text-accent text-sm uppercase tracking-[0.4em] font-medium block">
                            Galeria Premium
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif text-primary">
                            Portfólio de Resultados
                        </h2>
                    </div>
                    <p className="max-w-md text-zinc-500 font-light text-right hidden md:block">
                        Cada aplicação é única, desenhada para respeitar a estrutura dos seus fios e elevar sua autoestima.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
                    {galleryImages.map((img, idx) => (
                        <div key={idx} className="relative aspect-square overflow-hidden group bg-zinc-100 border border-secondary/10">
                            <Image
                                src={img}
                                alt={`Trabalho Lash Designer ${idx + 1}`}
                                fill
                                className="object-cover transition-all duration-700 transform group-hover:scale-105"
                                sizes="(max-width: 768px) 50vw, 33vw"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                                <span className="text-white text-[10px] uppercase tracking-[0.4em] font-light border border-white/30 px-6 py-2">
                                    Ver Detalhes
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

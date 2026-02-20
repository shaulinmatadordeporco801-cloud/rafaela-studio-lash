import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative h-[90vh] flex items-center justify-center pt-20">
            <div className="absolute inset-0 z-0">
                <Image
                    src="/assets/1.jpg" // Using image 1 as hero
                    alt="Lash Designer Hero"
                    fill
                    className="object-cover opacity-50 transition-all duration-1000"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background/80" />
            </div>

            <div className="relative z-10 text-center px-4 max-w-5xl">
                <span className="block text-accent text-xs uppercase tracking-[0.5em] font-bold mb-6 animate-fade-in-down drop-shadow-sm">
                    Arte & Exclusividade
                </span>
                <h1 className="text-6xl md:text-8xl mb-8 font-serif leading-[1.1] animate-fade-in">
                    Seu olhar é sua <br />
                    <span className="italic relative inline-block">
                        assinatura
                        <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-secondary/50" />
                    </span>
                    <span className="text-accent ml-[-2px]">.</span>
                </h1>
                <p className="text-lg md:text-xl text-zinc-600 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                    Mais que extensão de cílios, uma experiência exclusiva pensada para <span className="font-medium text-primary">valorizar sua beleza natural</span>.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                    <a
                        href="#agendar"
                        className="group relative bg-primary text-white px-12 py-5 overflow-hidden transition-all duration-300 hover:shadow-2xl"
                    >
                        <span className="relative z-10 text-xs uppercase tracking-[0.3em] font-medium">
                            Agendar meu horário
                        </span>
                        <div className="absolute inset-0 bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                    </a>
                    <a
                        href="#galeria"
                        className="text-xs uppercase tracking-[0.3em] font-medium py-4 px-6 border-b border-transparent hover:border-secondary transition-all"
                    >
                        Ver Resultados
                    </a>
                </div>
            </div>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
                <div className="w-[1px] h-12 bg-primary mx-auto" />
            </div>
        </section>
    );
}

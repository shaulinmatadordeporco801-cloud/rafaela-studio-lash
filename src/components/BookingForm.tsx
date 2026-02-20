"use client";

import { useState } from "react";

const services = [
    "Fio a Fio Clássico",
    "Volume Brasileiro",
    "Volume Russo",
    "Híbrido",
    "Manutenção"
];

export default function BookingForm() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: "",
        service: "",
        date: "",
        time: "",
    });

    const nextStep = () => setStep((s) => s + 1);
    const prevStep = () => setStep((s) => s - 1);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const message = `Olá! Gostaria de agendar um horário.%0A%0A*Nome:* ${formData.name}%0A*Serviço:* ${formData.service}%0A*Data:* ${formData.date}%0A*Horário:* ${formData.time}`;
        window.open(`https://wa.me/5519991076774?text=${message}`, "_blank");
    };

    return (
        <section id="agendar" className="py-24 px-6 md:px-12 bg-zinc-50 scroll-mt-20">
            <div className="max-w-3xl mx-auto bg-white border border-secondary/20 shadow-2xl p-8 md:p-16">
                <div className="text-center mb-12 space-y-4">
                    <span className="text-accent text-sm uppercase tracking-[0.4em] font-medium block">
                        Agendamento
                    </span>
                    <h2 className="text-4xl font-serif text-primary">
                        Reserve seu momento
                    </h2>
                    <div className="flex justify-center gap-4 pt-4">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className={`w-12 h-1 ${step >= i ? "bg-accent" : "bg-zinc-100"} transition-all duration-500`}
                            />
                        ))}
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {step === 1 && (
                        <div className="space-y-6 animate-fade-in">
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Seu Nome Completo</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Ex: Maria Carolina"
                                    className="w-full border-b border-zinc-200 py-4 focus:border-accent outline-none transition-all font-light text-lg"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Selecione o Serviço</label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {services.map((s) => (
                                        <button
                                            key={s}
                                            type="button"
                                            className={`py-4 px-6 text-left text-sm border transition-all ${formData.service === s
                                                ? "border-accent bg-accent/5 text-accent"
                                                : "border-zinc-100 hover:border-accent/40"
                                                }`}
                                            onClick={() => setFormData({ ...formData, service: s })}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <button
                                type="button"
                                disabled={!formData.name || !formData.service}
                                onClick={nextStep}
                                className="w-full bg-primary text-white py-5 mt-8 uppercase tracking-[0.3em] text-xs font-medium disabled:opacity-30 disabled:cursor-not-allowed hover:bg-zinc-800 transition-all"
                            >
                                Próximo Passo
                            </button>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6 animate-fade-in">
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Escolha a Data</label>
                                <input
                                    type="date"
                                    required
                                    className="w-full border-b border-zinc-200 py-4 focus:border-accent outline-none transition-all font-light text-lg"
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest font-bold text-zinc-400">Escolha o Horário</label>
                                <select
                                    required
                                    className="w-full border-b border-zinc-200 py-4 focus:border-accent outline-none transition-all font-light text-lg bg-white"
                                    value={formData.time}
                                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                >
                                    <option value="">Selecione...</option>
                                    <option value="09:00">09:00</option>
                                    <option value="11:00">11:00</option>
                                    <option value="14:00">14:00</option>
                                    <option value="16:00">16:00</option>
                                </select>
                            </div>
                            <div className="flex gap-4 pt-8">
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="flex-1 border border-zinc-200 py-5 uppercase tracking-[0.3em] text-xs font-medium hover:bg-zinc-50"
                                >
                                    Voltar
                                </button>
                                <button
                                    type="button"
                                    disabled={!formData.date || !formData.time}
                                    onClick={nextStep}
                                    className="flex-[2] bg-primary text-white py-5 uppercase tracking-[0.3em] text-xs font-medium disabled:opacity-30 hover:bg-zinc-800"
                                >
                                    Confirmar Dados
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-8 animate-fade-in text-center">
                            <div className="space-y-4">
                                <p className="text-zinc-500 font-light">Tudo pronto! Revise seu agendamento:</p>
                                <div className="bg-zinc-50 p-8 space-y-3 text-left">
                                    <p className="text-sm uppercase tracking-widest"><span className="text-accent font-bold">Nome:</span> {formData.name}</p>
                                    <p className="text-sm uppercase tracking-widest"><span className="text-accent font-bold">Serviço:</span> {formData.service}</p>
                                    <p className="text-sm uppercase tracking-widest"><span className="text-accent font-bold">Data:</span> {formData.date}</p>
                                    <p className="text-sm uppercase tracking-widest"><span className="text-accent font-bold">Horário:</span> {formData.time}</p>
                                </div>
                                <p className="text-xs text-zinc-400 leading-relaxed pt-4">
                                    Ao clicar em agendar, você será redirecionada para o WhatsApp para confirmar seu horário com nossa equipe.
                                </p>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="flex-1 border border-zinc-200 py-5 uppercase tracking-[0.3em] text-xs font-medium hover:bg-zinc-50"
                                >
                                    Corrigir
                                </button>
                                <button
                                    type="submit"
                                    className="flex-[2] bg-[#25D366] text-white py-5 uppercase tracking-[0.3em] text-xs font-bold hover:shadow-2xl transition-all"
                                >
                                    Enviar para WhatsApp
                                </button>
                            </div>
                        </div>
                    )}
                </form>
            </div>
        </section>
    );
}

import { Container } from "../../../components/Container";
import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";

export function Localizacao({ whatsappUrl }) {
    return (
        <section id="contato" className="min-h-screen w-full flex flex-col justify-between bg-white pt-20">
            <Container className="my-auto">
                <div className="bg-slate-50 rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-sm">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

                        <div className="lg:col-span-5 space-y-6">
                            <div>
                                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-600 mb-1 block">
                                    Venha nos Conhecer
                                </span>
                                <h3 className="text-3xl font-extrabold text-slate-800">Onde Estamos</h3>
                            </div>

                            <div className="space-y-5 text-sm font-medium text-slate-600">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-white text-blue-600 rounded-xl shadow-xs">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800 text-base">Endereço</p>
                                        <p className="text-sm text-slate-600">Rua Major Antonio Rodrigues Teixeira, 808 - Cruzeiro</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-white text-purple-600 rounded-xl shadow-xs">
                                        <Clock className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800 text-base">Atendimento</p>
                                        <p className="text-sm text-slate-600">Segunda a Sexta: Manhã (08h às 11h) • Tarde (13h às 18h)</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-white text-emerald-600 rounded-xl shadow-xs">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800 text-base">Telefone / WhatsApp</p>
                                        <p className="text-sm text-slate-600">(88) 99735-9736</p>
                                    </div>
                                </div>
                            </div>

                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition shadow-sm"
                            >
                                <MessageCircle className="w-5 h-5" />
                                <span>Falar Conosco no WhatsApp</span>
                            </a>
                        </div>

                        {/* MAPA */}
                        <div className="lg:col-span-7 h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-200 shadow-inner">
                            <iframe
                                title="Localização Espaço ao Pé da Letra"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.3!2d-39.0!3d-3.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM8KwNDInMDAuMCJTIDM5wrAwMCcwMC4wIlc!5e0!3m2!1spt-BR!2sbr!4v1"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>

                    </div>
                </div>
            </Container>
        </section>
    );
}
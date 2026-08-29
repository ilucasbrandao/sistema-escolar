import { Container } from "../../../components/Container";
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Navigation,
  Sparkles,
} from "lucide-react";

export function Localizacao({ whatsappUrl }) {
  return (
    <section
      id="contato"
      className="relative w-full overflow-hidden py-20 sm:py-24 bg-blue-50/30 border-t border-blue-100"
    >
      {/* ELEMENTOS DECORATIVOS DE FUNDO (LÚDICOS E SUAVES) */}
      <div className="absolute -top-32 right-0 w-80 h-80 rounded-full bg-blue-200/30 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 left-0 w-96 h-96 rounded-full bg-amber-200/30 blur-3xl pointer-events-none" />

      <Container variant="clear">
        {/* CABEÇALHO */}
        <div className="relative z-10 text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 tracking-tight leading-tight">
            Venha conhecer o{" "}
            <span className="text-blue-600">Espaço ao Pé da Letra</span>
          </h3>

          <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed max-w-2xl mx-auto">
            Estamos prontos para acolher você e sua família em um ambiente
            preparado para o aprendizado, desenvolvimento e autonomia.
          </p>
        </div>

        {/* CONTAINER PRINCIPAL */}
        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Detalhes de design que lembram abas ou molduras escolares */}
          <div className="absolute -top-2.5 -right-2.5 w-full h-full rounded-[2rem] bg-blue-100/80 rotate-0.5 pointer-events-none" />

          <div className="relative bg-white border border-slate-200/60 rounded-[2rem] p-4 sm:p-6 shadow-xl shadow-slate-100/80">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* INFORMAÇÕES DE CONTATO */}
              <div className="lg:col-span-5 p-2 sm:p-4 flex flex-col justify-center">
                <div className="space-y-4">
                  {/* Endereço */}
                  <div className="group flex items-start gap-4 p-4 rounded-2xl bg-slate-50/60 border border-slate-100 hover:border-blue-200 transition-all duration-300">
                    <div className="flex shrink-0 items-center justify-center w-11 h-11 rounded-xl bg-blue-100">
                      <MapPin className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm sm:text-base">
                        Nosso endereço
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        Rua Major Antonio Rodrigues Teixeira, 808 - Cruzeiro
                      </p>
                    </div>
                  </div>

                  {/* Horário */}
                  <div className="group flex items-start gap-4 p-4 rounded-2xl bg-slate-50/60 border border-slate-100 hover:border-amber-200 transition-all duration-300">
                    <div className="flex shrink-0 items-center justify-center w-11 h-11 rounded-xl bg-amber-100">
                      <Clock className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm sm:text-base">
                        Horário de atendimento
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        Segunda a sexta
                        <br />
                        08h às 11h • 13h às 18h
                      </p>
                    </div>
                  </div>

                  {/* Telefone */}
                  <div className="group flex items-start gap-4 p-4 rounded-2xl bg-slate-50/60 border border-slate-100 hover:border-emerald-200 transition-all duration-300">
                    <div className="flex shrink-0 items-center justify-center w-11 h-11 rounded-xl bg-emerald-100">
                      <Phone className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800 text-sm sm:text-base">
                        Telefone / WhatsApp
                      </p>
                      <div className="mt-1 space-y-0.5">
                        <p className="text-xs sm:text-sm font-semibold text-emerald-700">
                          (88) 99735-9736
                        </p>
                        <p className="text-xs sm:text-sm font-semibold text-emerald-700">
                          (88) 99635-7664
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Botão WhatsApp */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm sm:text-base px-6 py-4 rounded-2xl transition-all duration-300 shadow-md shadow-emerald-700/10 hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.99] mt-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Falar conosco no WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* MAPA */}
              <div className="lg:col-span-7 relative min-h-[340px] sm:min-h-[420px] lg:min-h-[480px] rounded-[1.5rem] overflow-hidden border border-slate-200/80 shadow-inner bg-slate-50">
                <iframe
                  title="Localização Espaço ao Pé da Letra - Itapipoca"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.3853102711815!2d-39.58281142419266!3d-3.498114196476145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c1f32a76f2812d%3A0x280e22f2f790382f!2sR.%20Maj.%20Ant%C3%B4nio%20Rodrigues%20Teixeira%2C%20808%20-%20Cruzeiro%2C%20Itapipoca%20-%20CE%2C%2062500-000!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full"
                />

                <div className="absolute top-4 left-4 pointer-events-none">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-slate-200/80 shadow-md">
                    <Navigation className="w-3.5 h-3.5 text-blue-600" />
                    <span className="text-xs font-bold text-slate-700">
                      Como chegar
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";
import { Button } from "../../../components/Button";

const MAPA_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.3853102711815!2d-39.58281142419266!3d-3.498114196476145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c1f32a76f2812d%3A0x280e22f2f790382f!2sR.%20Maj.%20Ant%C3%B4nio%20Rodrigues%20Teixeira%2C%20808%20-%20Cruzeiro%2C%20Itapipoca%20-%20CE%2C%2062500-000!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr";

export function Localizacao({ whatsappUrl }) {
  const linha = (Icone, titulo, children) => (
    <div className="flex items-start gap-3.5 text-slate-800">
      <span className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
        <Icone className="w-[22px] h-[22px]" />
      </span>
      <div>
        <b className="block text-[15px] text-brown">{titulo}</b>
        <div className="text-[15px] leading-6 text-slate-600 mt-0.5">{children}</div>
      </div>
    </div>
  );

  return (
    <section id="contato" className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5 flex flex-col gap-5">
          <h2 className="text-3xl sm:text-4xl leading-tight font-extrabold text-brown">Venha nos visitar</h2>
          <p className="text-lg leading-relaxed text-slate-600">
            Estamos prontos para acolher você e sua família em um ambiente preparado para o aprendizado.
          </p>
          {linha(MapPin, "Nosso endereço", "Rua Major Antonio Rodrigues Teixeira, 808 - Cruzeiro, Itapipoca, CE")}
          {linha(Clock, "Horário de atendimento", <>Segunda a sexta<br />08h às 11h • 13h às 18h</>)}
          {linha(Phone, "Telefone / WhatsApp", <>(88) 99735-9736<br />(88) 99635-7664</>)}
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="self-start w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto">
              <MessageCircle className="w-5 h-5" /> Falar conosco no WhatsApp
            </Button>
          </a>
        </div>

        <div className="lg:col-span-7 relative min-h-[320px] sm:min-h-[420px] rounded-3xl overflow-hidden border border-slate-200 shadow-[0_8px_24px_rgba(58,40,20,.1)] bg-slate-100">
          <iframe
            title="Localização Espaço ao Pé da Letra - Itapipoca"
            src={MAPA_SRC}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 w-full h-full"
          />
        </div>
      </div>
    </section>
  );
}

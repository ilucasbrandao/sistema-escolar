import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  GraduationCap,
  LogOut,
  MessageCircle,
  User,
} from "lucide-react";
import api from "../../services/api";
import Footer from "../../components/Footer";
import { Button } from "../../components/Button";
import { ConfirmDialog } from "../../components/ConfirmDialog";
import logo from "../../assets/favicon.png";
import { SCHOOL_INFO } from "../../config/schoolConfig";

const CARD =
  "bg-white rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]";

// Banner de destaque (configurado em schoolConfig)
const MarketingBanner = () => {
  const { banner, whatsapp } = SCHOOL_INFO;
  if (!banner.ativo) return null;

  const handleAction = () => {
    if (banner.link) {
      window.open(banner.link, "_blank");
    } else {
      window.open(
        `https://wa.me/${whatsapp}?text=${encodeURIComponent(`Olá, gostaria de saber sobre: ${banner.titulo}`)}`,
        "_blank",
      );
    }
  };

  return (
    <div className="mb-8 bg-sidebar rounded-2xl p-6 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="bg-white/20 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
            Destaque
          </span>
          <h3 className="text-xl font-extrabold mb-1">{banner.titulo}</h3>
          <p className="text-white/80 text-sm max-w-md">{banner.mensagem}</p>
        </div>
        <button
          onClick={handleAction}
          className="bg-white text-brown font-bold px-6 min-h-11 rounded-[10px] hover:bg-slate-50 transition text-sm whitespace-nowrap"
        >
          {banner.texto_botao}
        </button>
      </div>
    </div>
  );
};

export default function MeusFilhos() {
  const [filhos, setFilhos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmarSaida, setConfirmarSaida] = useState(false);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    async function loadFilhos() {
      try {
        setLoading(true);
        const { data } = await api.get("/alunos/meus-filhos");
        setFilhos(data);
      } catch (error) {
        if (error.response?.status === 401) {
          localStorage.clear();
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    }
    loadFilhos();
  }, [navigate]);

  function sair() {
    localStorage.clear();
    navigate("/login");
  }

  function openSecretaria() {
    window.open(`https://wa.me/${SCHOOL_INFO.whatsapp}`, "_blank");
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-sidebar sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-[72px] flex justify-between items-center">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={logo}
              alt=""
              className="w-10 h-10 rounded-[10px] bg-white object-contain shrink-0"
            />
            <div className="min-w-0">
              <h1 className="text-[15px] font-extrabold text-white leading-tight truncate">
                {SCHOOL_INFO.nome}
              </h1>
              <p className="text-xs text-white/70">Portal do Responsável</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <p className="hidden sm:block text-sm font-bold text-white">
              Olá, {user.nome?.split(" ")[0]}
            </p>
            <button
              onClick={() => setConfirmarSaida(true)}
              className="h-11 w-11 flex items-center justify-center rounded-[10px] text-white/80 hover:bg-white/10 hover:text-white transition"
              title="Sair"
              aria-label="Sair"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <MarketingBanner />

        <div className="mb-6">
          <h2 className="text-2xl font-extrabold text-brown">Meus filhos</h2>
          <p className="text-slate-500 mt-1">
            Acompanhe os pareceres de cada aluno.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-4 border-slate-200 border-t-blue-500"></div>
          </div>
        ) : filhos.length === 0 ? (
          <div className={`${CARD} text-center py-16 px-6`}>
            <User className="text-slate-300 w-16 h-16 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-700">
              Nenhum aluno encontrado
            </h3>
            <p className="text-slate-500 text-sm mt-2">
              Entre em contato com a secretaria.
            </p>
            <Button className="mt-6" onClick={openSecretaria}>
              <MessageCircle className="w-5 h-5" /> Falar com a secretaria
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filhos.map((filho) => (
              <div key={filho.id} className={`${CARD} p-5 sm:p-6`}>
                <div className="flex items-center gap-5">
                  {/* Foto somente leitura: quem troca a foto é a administração */}
                  {filho.foto_url ? (
                    <img
                      src={filho.foto_url}
                      alt={filho.nome}
                      className="w-20 h-20 shrink-0 rounded-full object-cover bg-slate-100"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                  ) : (
                    <span className="w-20 h-20 shrink-0 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center text-3xl font-extrabold">
                      {filho.nome.charAt(0).toUpperCase()}
                    </span>
                  )}

                  <div className="flex-1 min-w-0">
                    <h3
                      className="text-lg font-extrabold text-brown truncate"
                      title={filho.nome}
                    >
                      {filho.nome}
                    </h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 text-slate-600 px-2.5 py-1 text-[13px] font-bold">
                        <GraduationCap size={14} />{" "}
                        {filho.serie || "Série não definida"}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 text-slate-600 px-2.5 py-1 text-[13px] font-bold">
                        <CalendarDays size={14} />{" "}
                        {filho.turno || "Turno não definido"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3">
                  <Button variant="outline" onClick={openSecretaria}>
                    <MessageCircle size={18} /> Secretaria
                  </Button>
                  <Button
                    onClick={() => navigate(`/meus-filhos/diario/${filho.id}`)}
                  >
                    Ver diário <ArrowRight size={18} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />

      <ConfirmDialog
        aberto={confirmarSaida}
        titulo="Deseja sair do portal?"
        textoConfirmar="Sair"
        onConfirmar={sair}
        onCancelar={() => setConfirmarSaida(false)}
      />
    </div>
  );
}

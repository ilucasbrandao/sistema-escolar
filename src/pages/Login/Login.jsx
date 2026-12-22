import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { Button } from "../../components/Button";
import { Eye, EyeOff, AlertTriangle } from "lucide-react";
import logo from "../../assets/logo.jpeg";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [erro, setErro] = useState("");

  const navigate = useNavigate();

  async function handleLogin(e) {
    if (e) e.preventDefault();

    setErro("");

    if (!email || !senha) {
      setErro("Preencha e-mail e senha para continuar.");
      return;
    }

    setIsLoading(true);

    // Limpa credenciais antigas
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    try {
      const res = await api.post("/login", { email, senha });
      const { token, user } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      api.defaults.headers.Authorization = `Bearer ${token}`;

      if (user.role === "responsavel") {
        navigate("/meus-filhos", { replace: true });
      } else if (user.role === "professor") {
        navigate("/app/meus-alunos", { replace: true });
      } else if (user.role === "admin") {
        navigate("/app", { replace: true });
      } else {
        navigate("/app", { replace: true });
      }
    } catch (err) {
      if (err.response) {
        setErro(err.response.data?.message || "E-mail ou senha incorretos.");
      } else if (err.request) {
        setErro("Servidor indisponível. Verifique sua conexão.");
      } else {
        setErro("Erro ao tentar realizar o login.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#EEF3F1] px-6 py-12 font-sans">
      {/* Fundo: manchas de cor desfocadas */}
      <div
        aria-hidden="true"
        className="absolute -left-32 -top-36 w-[620px] h-[620px] rounded-full bg-[#4AA3B8]/45 blur-[90px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-28 -bottom-40 w-[640px] h-[640px] rounded-full bg-[#F3C98B]/65 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="absolute right-[22%] -top-20 w-[360px] h-[360px] rounded-full bg-[#5A3A1E]/15 blur-[100px]"
      />

      {/* Cartão de vidro */}
      <form
        onSubmit={handleLogin}
        noValidate
        className="relative w-full max-w-[420px] rounded-[28px] border border-white/75 bg-white/50 px-9 py-10 shadow-[0_24px_64px_rgba(42,33,24,0.12)] backdrop-blur-[28px] flex flex-col gap-6"
      >
        <div className="flex flex-col items-center gap-3.5 pb-2">
          <div className="w-[88px] h-[88px] rounded-full bg-white shadow-sm p-1 overflow-hidden border-2 border-white">
            <img
              src={logo}
              alt="Espaço ao Pé da Letra"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <h1 className="text-xl font-extrabold text-brown">
            Espaço ao Pé da Letra
          </h1>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-[13px] font-bold text-brown">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            className="h-12 w-full rounded-[14px] border border-white/90 bg-white/55 px-4 text-slate-800 placeholder:text-slate-400 backdrop-blur-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="senha" className="text-[13px] font-bold text-brown">
            Senha
          </label>
          <div className="relative">
            <input
              id="senha"
              type={mostrarSenha ? "text" : "password"}
              autoComplete="current-password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="••••••••"
              className="h-12 w-full rounded-[14px] border border-white/90 bg-white/55 pl-4 pr-12 text-slate-800 placeholder:text-slate-400 backdrop-blur-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
            />
            <button
              type="button"
              onClick={() => setMostrarSenha(!mostrarSenha)}
              aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
              className="absolute right-1 top-1 flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:text-brown transition-colors"
            >
              {mostrarSenha ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        {erro && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl bg-[#FBE7E4] px-3.5 py-3 text-sm font-semibold text-[#A8322B]"
          >
            <AlertTriangle size={18} className="mt-0.5 shrink-0" />
            <span>{erro}</span>
          </div>
        )}

        <Button
          type="submit"
          isLoading={isLoading}
          size="lg"
          className="w-full min-h-[52px] rounded-[14px]"
        >
          {isLoading ? "Entrando..." : "Entrar"}
        </Button>
      </form>
    </div>
  );
}

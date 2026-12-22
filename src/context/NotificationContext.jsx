import { createContext, useState, useEffect, useContext } from "react";
import api from "../services/api";
import dayjs from "dayjs";

// Cria o contexto
const NotificationContext = createContext({});

// Hook personalizado para facilitar o uso
export function useNotifications() {
    return useContext(NotificationContext);
}

// O Provedor que vai envolver a aplicação
export function NotificationProvider({ children }) {
    const [count, setCount] = useState(0);

    const checkNotifications = async () => {
        // Pendências financeiras são só da administração (a rota /dashboard devolve 403 para os demais)
        let role = null;
        try {
            role = JSON.parse(localStorage.getItem("user") || "{}").role;
        } catch {
            role = null;
        }
        if (role !== "admin") {
            setCount(0);
            return;
        }

        try {
            const mes = dayjs().month() + 1;
            const ano = dayjs().year();

            // Reaproveitando sua rota de dashboard que já traz tudo
            // Se ficar pesado no futuro, criamos uma rota leve só para contar (HEAD request)
            const { data } = await api.get("/dashboard", { params: { mes, ano } });

            // Pendência = mensalidade em atraso. Aniversário não é pendência.
            setCount(data.inadimplentes?.length || 0);

        } catch (error) {
            console.error("Erro ao buscar notificações:", error);
        }
    };

    // Verifica ao carregar a página
    useEffect(() => {
        // Só busca se tiver token (usuário logado)
        const token = localStorage.getItem("token");
        if (token) {
            checkNotifications();
        }
    }, []);

    return (
        <NotificationContext.Provider value={{ count, checkNotifications }}>
            {children}
        </NotificationContext.Provider>
    );
}
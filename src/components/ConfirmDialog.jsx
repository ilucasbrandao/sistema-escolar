import PropTypes from "prop-types";
import { Button } from "./Button";

// Diálogo de confirmação simples (substitui window.confirm)
export function ConfirmDialog({
    aberto,
    titulo,
    descricao,
    textoConfirmar = "Confirmar",
    textoCancelar = "Cancelar",
    perigo = false,
    carregando = false,
    onConfirmar,
    onCancelar,
}) {
    if (!aberto) return null;
    return (
        <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={titulo}
            onKeyDown={(e) => e.key === "Escape" && onCancelar()}
        >
            <div className="w-full max-w-md rounded-[20px] bg-white p-6 sm:p-8 shadow-[0_24px_64px_rgba(42,33,24,0.25)] flex flex-col gap-4">
                <h3 className="text-xl font-extrabold text-brown">{titulo}</h3>
                {descricao && <p className="text-[15px] text-slate-600 leading-relaxed">{descricao}</p>}
                <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-1">
                    <Button variant="outline" onClick={onCancelar} disabled={carregando}>{textoCancelar}</Button>
                    <Button variant={perigo ? "danger" : "primary"} onClick={onConfirmar} isLoading={carregando}>{textoConfirmar}</Button>
                </div>
            </div>
        </div>
    );
}

ConfirmDialog.propTypes = {
    aberto: PropTypes.bool,
    titulo: PropTypes.string.isRequired,
    descricao: PropTypes.node,
    textoConfirmar: PropTypes.string,
    textoCancelar: PropTypes.string,
    perigo: PropTypes.bool,
    carregando: PropTypes.bool,
    onConfirmar: PropTypes.func.isRequired,
    onCancelar: PropTypes.func.isRequired,
};

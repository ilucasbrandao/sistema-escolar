import PropTypes from "prop-types";
import clsx from "clsx";
import { Loader2 } from "lucide-react";

const variants = {
    // Ação principal da marca: azul acolhedor e cantos suaves (remete à confiança e ensino)
    primary:
        "bg-blue-500 text-white hover:bg-blue-600 active:bg-blue-700 focus:ring-blue-400/50 shadow-sm shadow-blue-500/10 border border-transparent",

    // Ação secundária sutil: tom pastel neutro
    secondary:
        "bg-slate-50 text-slate-600 hover:bg-slate-100 active:bg-slate-200 focus:ring-slate-300/50 border border-transparent",

    // Apenas borda: traço fino e fundo limpo
    outline:
        "border border-slate-200 text-slate-600 bg-white hover:bg-slate-50 active:bg-slate-100 focus:ring-slate-200 shadow-xs",

    // Sem fundo/borda: delicado para links e ícones
    ghost:
        "text-slate-500 hover:bg-slate-100/80 hover:text-slate-700 active:bg-slate-200 focus:ring-slate-300 border border-transparent",

    // Alerta/Atenção: tom de rosa/gigi mais suave, menos agressivo que o vermelho puro
    danger:
        "bg-rose-500 text-white hover:bg-rose-600 active:bg-rose-700 focus:ring-rose-400/50 shadow-sm shadow-rose-500/10 border border-transparent",

    // Sucesso / Confirmação: verde folha, natural e didático
    success:
        "bg-emerald-500 text-white hover:bg-emerald-600 active:bg-emerald-700 focus:ring-emerald-400/50 shadow-sm shadow-emerald-500/10 border border-transparent",

    // Tons pastéis perfeitos para o ambiente pedagógico (Ações leves, crachás, tags)
    pastelBlue:
        "bg-blue-50/70 text-blue-600 hover:bg-blue-100/80 focus:ring-blue-200 border border-blue-200/40",
    pastelGreen:
        "bg-emerald-50/70 text-emerald-600 hover:bg-emerald-100/80 focus:ring-emerald-200 border border-emerald-200/40",
    // Nova variante adicionada: ideal para pedagogia
    pastelOrange:
        "bg-amber-50/70 text-amber-700 hover:bg-amber-100/80 focus:ring-amber-200 border border-amber-200/40",

    // Ajustada a variante neutra para não quebrar o padrão arredondado e delicado
    neutra:
        "bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium px-5 py-2.5 rounded-full flex items-center gap-2 shadow-sm"
};

const sizes = {
    // Formato pílula (rounded-full) aplicado em todos para máxima delicadeza
    sm: "px-4 py-2 text-xs rounded-full font-medium tracking-wide",
    md: "px-5 py-2.5 text-sm rounded-full font-medium tracking-wide",
    lg: "px-6 py-3 text-base rounded-full font-semibold tracking-wide",
};

export function Button({
    children,
    type = "button",
    variant = "primary",
    size = "md",
    disabled = false,
    isLoading = false,
    className,
    ...props
}) {
    const isButtonDisabled = disabled || isLoading;

    return (
        <button
            type={type}
            disabled={isButtonDisabled}
            className={clsx(
                "inline-flex items-center justify-center gap-2.5 select-none",
                "transition-all duration-200 ease-out cursor-pointer",
                "focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-offset-white",
                "disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none",
                variants[variant] || variants.primary,
                sizes[size] || sizes.md,
                className
            )}
            {...props}
        >
            {isLoading && (
                <Loader2 className="w-4 h-4 animate-spin shrink-0 text-current opacity-80" />
            )}
            {children}
        </button>
    );
}

Button.propTypes = {
    children: PropTypes.node.isRequired,
    type: PropTypes.oneOf(["button", "submit", "reset"]),
    variant: PropTypes.oneOf(Object.keys(variants)),
    size: PropTypes.oneOf(Object.keys(sizes)),
    disabled: PropTypes.bool,
    isLoading: PropTypes.bool,
    className: PropTypes.string,
};

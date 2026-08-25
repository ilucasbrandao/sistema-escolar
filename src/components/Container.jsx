import PropTypes from "prop-types";
import clsx from "clsx";

// ----------------------------------------------------------------------
// Container Principal Reutilizável (Focado em Acolhimento)
// ----------------------------------------------------------------------
export function Container({
    children,
    padded = true,
    variant = "card", // Options: 'card' (suave/pedagógico) | 'clean' (sem fundo/card)
    fluid = false,    // Se true, ignora o max-w-7xl e ocupa a largura total
    className,
    cardClassName,
    ...props
}) {
    return (
        <div
            className={clsx(
                "w-full transition-all duration-300",
                className
            )}
            {...props}
        >
            <div
                className={clsx(
                    "mx-auto w-full",
                    fluid ? "max-w-none" : "max-w-7xl"
                )}
            >
                {variant === "card" ? (
                    <div
                        className={clsx(
                            "w-full bg-white border border-slate-100 rounded-3xl shadow-sm shadow-slate-100/40 transition-all",
                            padded && "p-5 sm:p-7 lg:p-10",
                            cardClassName
                        )}
                    >
                        {children}
                    </div>
                ) : (
                    <div className={clsx(padded && "py-5 sm:py-7", cardClassName)}>
                        {children}
                    </div>
                )}
            </div>
        </div>
    );
}

Container.propTypes = {
    children: PropTypes.node.isRequired,
    padded: PropTypes.bool,
    variant: PropTypes.oneOf(["card", "clean"]),
    fluid: PropTypes.bool,
    className: PropTypes.string,
    cardClassName: PropTypes.string,
};

// ----------------------------------------------------------------------
// Componente Tipográfico: Title (Didático e Fluido)
// ----------------------------------------------------------------------
export function Title({ children, level = 1, className, ...props }) {
    const Tag = `h${level}`;

    // Estilos suavizados: pesos menores, tracking aberto e tons acolhedores
    const styles = {
        1: "text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 tracking-tight leading-tight mb-4 sm:mb-5",
        2: "text-xl sm:text-2xl md:text-3xl font-semibold text-slate-800 tracking-tight leading-snug mb-3 sm:mb-4",
        3: "text-lg sm:text-xl font-semibold text-slate-700 border-b border-slate-100 pb-2.5 mb-4",
        4: "text-base sm:text-lg font-semibold text-slate-600 mb-2.5",
    };

    return (
        <Tag
            className={clsx(styles[level] || styles[1], className)}
            {...props}
        >
            {children}
        </Tag>
    );
}

Title.propTypes = {
    children: PropTypes.node,
    level: PropTypes.oneOf([1, 2, 3, 4]),
    className: PropTypes.string,
};

// ----------------------------------------------------------------------
// Componente Tipográfico: Paragraph (Leitura Confortável)
// ----------------------------------------------------------------------
export function Paragraph({ children, muted = false, size = "base", className, ...props }) {
    const sizeStyles = {
        sm: "text-xs sm:text-sm leading-relaxed tracking-wide",
        base: "text-sm sm:text-base leading-relaxed tracking-wide",
        lg: "text-base sm:text-lg leading-relaxed tracking-wide",
    };

    return (
        <p
            className={clsx(
                sizeStyles[size] || sizeStyles.base,
                muted ? "text-slate-400 font-normal" : "text-slate-600 font-normal",
                "mb-4 last:mb-0",
                className
            )}
            {...props}
        >
            {children}
        </p>
    );
}

Paragraph.propTypes = {
    children: PropTypes.node,
    muted: PropTypes.bool,
    size: PropTypes.oneOf(["sm", "base", "lg"]),
    className: PropTypes.string,
};

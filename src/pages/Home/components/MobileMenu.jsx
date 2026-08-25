import PropTypes from "prop-types";
import { ChevronRight, Home, Info, Briefcase, MapPin, Sparkles } from "lucide-react";

export function MobileMenu({ isOpen, onClose, onNavigateSection }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 md:hidden">
            {/* Backdrop escurecido limpo (sem desfoque) */}
            <div
                className="fixed inset-0 bg-slate-950/40 transition-opacity"
                onClick={onClose}
            />

            {/* Menu Popover com fundo quase transparente sólido */}
            <div className="fixed bottom-24 right-4 w-64 bg-white/90 border border-slate-200/60 rounded-3xl shadow-2xl p-4 z-10 animate-in fade-in zoom-in-95 duration-200 origin-bottom-right">

                {/* Lista de Atalhos */}
                <nav className="space-y-1">
                    <MenuItem
                        icon={Home}
                        label="Início"
                        onClick={() => { onNavigateSection("inicio"); onClose(); }}
                    />
                    <MenuItem
                        icon={Info}
                        label="Sobre Nós"
                        onClick={() => { onNavigateSection("sobre"); onClose(); }}
                    />
                    <MenuItem
                        icon={Briefcase}
                        label="Serviços"
                        onClick={() => { onNavigateSection("servicos"); onClose(); }}
                    />
                    <MenuItem
                        icon={MapPin}
                        label="Contato"
                        onClick={() => { onNavigateSection("contato"); onClose(); }}
                    />
                </nav>
            </div>
        </div>
    );
}

// Subcomponente de item compacto refinado
function MenuItem({ icon: Icon, label, onClick }) {
    return (
        <button
            onClick={onClick}
            className="w-full flex items-center justify-between p-2.5 rounded-xl text-slate-700 font-medium text-sm hover:bg-slate-50 hover:text-blue-600 transition-all duration-200 group text-left"
        >
            <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                <span className="group-hover:translate-x-0.5 transition-transform">{label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 transition-all group-hover:translate-x-0.5" />
        </button>
    );
}

MobileMenu.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onNavigateSection: PropTypes.func.isRequired,
};

MenuItem.propTypes = {
    icon: PropTypes.elementType.isRequired,
    label: PropTypes.string.isRequired,
    onClick: PropTypes.func.isRequired,
};

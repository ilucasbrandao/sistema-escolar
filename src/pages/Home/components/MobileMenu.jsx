import PropTypes from "prop-types";
import { ChevronRight, Home, Info, Briefcase, MapPin, Lock } from "lucide-react";

export function MobileMenu({ isOpen, onClose, onNavigateSection, isLogged, onAuthAction }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 md:hidden">
            <div className="fixed inset-0 bg-[#2A2118]/45" onClick={onClose} />
            <div className="fixed bottom-24 right-4 w-72 bg-white border border-slate-200 rounded-2xl shadow-2xl p-3 z-10">
                <nav className="space-y-1">
                    <MenuItem icon={Home} label="Início" onClick={() => { onNavigateSection("inicio"); onClose(); }} />
                    <MenuItem icon={Info} label="Sobre" onClick={() => { onNavigateSection("sobre"); onClose(); }} />
                    <MenuItem icon={Briefcase} label="Metodologia" onClick={() => { onNavigateSection("servicos"); onClose(); }} />
                    <MenuItem icon={MapPin} label="Onde estamos" onClick={() => { onNavigateSection("contato"); onClose(); }} />
                    <div className="border-t border-slate-200 my-1" />
                    <MenuItem icon={Lock} label={isLogged ? "Abrir o sistema" : "Área do aluno e professor"} onClick={() => { onClose(); onAuthAction?.(); }} />
                </nav>
            </div>
        </div>
    );
}

function MenuItem({ icon: Icon, label, onClick }) {
    return (
        <button
            onClick={onClick}
            className="w-full min-h-12 flex items-center justify-between px-3 rounded-xl text-slate-700 font-semibold text-[15px] hover:bg-slate-50 hover:text-blue-600 transition text-left"
        >
            <span className="flex items-center gap-3">
                <Icon className="w-[18px] h-[18px] text-slate-400" />
                {label}
            </span>
            <ChevronRight className="w-4 h-4 text-slate-300" />
        </button>
    );
}

MobileMenu.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onNavigateSection: PropTypes.func.isRequired,
    isLogged: PropTypes.bool,
    onAuthAction: PropTypes.func,
};

MenuItem.propTypes = {
    icon: PropTypes.elementType.isRequired,
    label: PropTypes.string.isRequired,
    onClick: PropTypes.func.isRequired,
};

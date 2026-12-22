export const FormCard = ({ title, icon: Icon, iconColor, children }) => (
    <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)]">
        <div className="flex items-center gap-3 mb-5 border-b border-slate-100 pb-3">
            <div className={`w-9 h-9 flex items-center justify-center ${iconColor} rounded-[10px]`}>
                <Icon className="w-[18px] h-[18px]" />
            </div>
            <h3 className="font-bold text-brown">{title}</h3>
        </div>
        {children}
    </div>
);

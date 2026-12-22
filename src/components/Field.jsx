export const Field = ({ label, children, error }) => (
    <div>
        <label className="block text-[13px] font-bold text-brown mb-1.5">
            {label}
        </label>
        {children}
    </div>
);
const Field = ({ label, children }) => {
    return (
        <label className="block">
            <span className="mb-2 block font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">{label}</span>
            {children}
        </label>
    );
}

export default Field;

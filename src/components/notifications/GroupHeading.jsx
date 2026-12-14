const GroupHeading = ({ label, count }) => {

    // Today, Yesterday, This Week, Earlier

    return (
        <div className="flex items-baseline gap-4">
            <h2 className="font-serif text-2xl italic text-ink">{label}</h2>
            <span className="h-px flex-1 bg-divider" />
            <span className="micro tracking-widest">
                {String(count).padStart(2, "0")}
            </span>
        </div>
    );
}

export default GroupHeading

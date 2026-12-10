// Overlapping faces + "+N" for grouped rows (the API sends at most 5 faces and the full actorCount)
const AvatarStack = ({ people, total = people.length }) => {
    const visible = people.slice(0, 4);
    const extras = Math.max(0, total - visible.length);
    return (
        <div className="flex -space-x-2">
            {visible.map((p) => (
                <img key={p.handle} src={p.avatar} alt={p.fullName} className="h-9 w-9 rounded-full border-2 border-[#FFFDFA] object-cover" />
            ))}
            {extras > 0 && (
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#FFFDFA] bg-[#F2EEE6] font-mono text-[11px] text-[#201914]">
                    +{extras}
                </div>
            )}
        </div>
    );
}

export default AvatarStack

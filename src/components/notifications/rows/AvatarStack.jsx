// Overlapping faces + "+N" for grouped rows (the API sends at most 5 faces and the full actorCount)
const AvatarStack = ({ people, total = people.length }) => {
    const visible = people.slice(0, 4);
    const extras = Math.max(0, total - visible.length);
    return (
        <div className="flex shrink-0 -space-x-2">
            {visible.map((p) => (
                <img key={p.handle} src={p.avatar} alt={p.fullName} className="size-9 rounded-full border-2 border-card object-cover" />
            ))}
            {extras > 0 && (
                <div className="micro flex size-9 items-center justify-center rounded-full border-2 border-card bg-page text-ink">
                    +{extras}
                </div>
            )}
        </div>
    );
}

export default AvatarStack

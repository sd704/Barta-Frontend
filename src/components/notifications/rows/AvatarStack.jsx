// Overlapping faces + "+N" for grouped rows (the API sends at most 5 faces and the full actorCount)
const AvatarStack = ({ people, total = people.length }) => {
    const visible = people.slice(0, 4);
    const extras = Math.max(0, total - visible.length);
    return (
        <div className="flex shrink-0 -space-x-2">
            {visible.map((p) => p.avatar
                ? <img key={p.id} src={p.avatar} alt={p.fullName} className="size-9 rounded-full border-2 border-card object-cover" />
                : <span key={p.id} role="img" aria-label={p.fullName} className="micro grid size-9 place-items-center rounded-full border-2 border-card bg-card text-ink">{p.initials}</span>
            )}
            {extras > 0 && (
                <div className="micro flex size-9 items-center justify-center rounded-full border-2 border-card bg-page text-ink">
                    +{extras}
                </div>
            )}
        </div>
    );
}

export default AvatarStack

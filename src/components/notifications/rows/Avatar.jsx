// A face, or the person's initials when they have no picture
const Avatar = ({ p, size = 40 }) => {
    if (!p.avatar) {
        return (
            <span role="img" aria-label={p.fullName} style={{ width: size, height: size }}
                className="micro grid shrink-0 place-items-center rounded-full border border-page bg-card text-ink">
                {p.initials}
            </span>
        )
    }
    return (
        <img src={p.avatar} alt={p.fullName} width={size} height={size} style={{ width: size, height: size }} className="shrink-0 rounded-full border border-page object-cover" />
    )
}

export default Avatar

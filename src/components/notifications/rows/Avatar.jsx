const Avatar = ({ p, size = 40 }) => {
    return (
        <img src={p.avatar} alt={p.fullName} width={size} height={size} style={{ width: size, height: size }} className="shrink-0 rounded-full border border-page object-cover" />
    )
}

export default Avatar

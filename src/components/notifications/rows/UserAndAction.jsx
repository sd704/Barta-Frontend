const UserAndAction = ({ p, action }) => {

    // Idris Okafor would like to follow your journeys · 4 mutual
    // Kavi Rao replied to your reply on “A small room, a long winter”.

    return (
        <p className="text-base leading-relaxed">
            <span className="font-medium text-ink group-data-unread:text-accent">{p.fullName}</span>{" "}
            <span className="text-ink-2">{action}</span>
        </p>
    )
}

export default UserAndAction

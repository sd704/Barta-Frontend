import cn from "../../utils/cn"

const PAD = { none: "", sm: "p-4", md: "p-4 medium:p-5", lg: "p-8" }

// Flat light card for rows and side panels: no border, soft drop shadow
const SoftCard = ({ as: Tag = "div", size = "md", className, children, ...rest }) => {
    return <Tag className={cn("rounded-2xl bg-card shadow-soft", PAD[size], className)} {...rest}>{children}</Tag>
}

export default SoftCard

import cn from "../../utils/cn"

// The zinc-200 surface long text sits on; prose keeps the text column at a comfortable reading width
const ReadingSurface = ({ as: Tag = "div", prose = true, className, innerClassName, children, ...rest }) => {
    return (
        <Tag className={cn("rounded-3xl bg-page p-4 medium:p-8 large:p-12", className)} {...rest}>
            {prose ? <div className={cn("mx-auto max-w-prose", innerClassName)}>{children}</div> : children}
        </Tag>
    )
}

export default ReadingSurface

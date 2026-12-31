import { Search } from "lucide-react"
import cn from "../../utils/cn"

// Pressed-in pill search box; onChange receives the string value. trailing renders inside the pill, after the text
const SearchField = ({ value, onChange, placeholder = "Search", label, className, inputClassName, trailing, ...rest }) => {
    return (
        <label className={cn("flex h-11 min-w-0 items-center gap-3 rounded-full bg-page px-4 shadow-inset transition-shadow duration-200 focus-within:shadow-inset-focus", className)}>
            <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
            <input type="text" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
                aria-label={label ?? placeholder}
                className={cn("min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted", inputClassName)}
                {...rest} />
            {trailing}
        </label>
    )
}

export default SearchField

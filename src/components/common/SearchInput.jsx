import { Search } from "lucide-react";

// Flat 39px search field of the journal pages (SearchBar is the neumorphic one used by chat / people)
const SearchInput = ({ value, onChange, placeholder, label = "Search", className = "" }) => {
    return (
        <div className={`flex h-[39px] items-center gap-2 rounded-sm bg-zinc-100 px-3 border border-zinc-300 hover:border-zinc-500 focus-within:border-zinc-500 transition-colors ${className}`}>
            <Search className="size-4 shrink-0 text-zinc-400" />
            <input type="text" aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
                className="w-full bg-transparent text-sm placeholder:text-zinc-400 focus:outline-none" />
        </div>
    );
}

export default SearchInput;

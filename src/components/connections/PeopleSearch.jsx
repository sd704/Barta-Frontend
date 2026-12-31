import { useId, useRef, useState } from "react"
import { X } from "lucide-react"
import SearchField from "../common/SearchField"
import useDebouncedValue from "../../hooks/useDebouncedValue"
import { useGetNameSuggestionsQuery } from "../../redux/api/connectionsApi"
import { normalizeSearch, SEARCH_MIN, SEARCH_MAX } from "../../utils/nameSearch"
import cn from "../../utils/cn"

const SUGGEST_DELAY = 300

// The search box of the People page, with name suggestions while typing. New results show only on submit,
// and emptying the box ends the search. query: the search that is showing, "" for none
const PeopleSearch = ({ query, onSearch, onClear }) => {
    const [draft, setDraft] = useState(query)
    const [shownQuery, setShownQuery] = useState(query)
    const [open, setOpen] = useState(false)
    const [highlight, setHighlight] = useState(-1) // Suggestion picked with the arrow keys, -1 for the typed text
    const [tooShort, setTooShort] = useState(false)
    const [emptied, setEmptied] = useState(false) // The search is ending because the box was emptied
    const input = useRef(null)
    const listId = useId()

    // The box follows the address: Back and Forward bring their own search text.
    // Not after it was emptied: the address changes a moment later, and the next letters may be in the box by then.
    if (shownQuery !== query) {
        setShownQuery(query)
        setEmptied(false)
        if (query || !emptied) {
            setDraft(query)
            setOpen(false)
            setTooShort(false)
        }
    }

    // Asked 300 ms after the last key. A repeated text comes from the cache.
    const term = normalizeSearch(draft)
    const debounced = useDebouncedValue(term, SUGGEST_DELAY)
    const wanted = open && term.length >= SEARCH_MIN
    // data, not currentData: the last names stay up while the next ones load. It only ever moves to a newer text.
    const { data } = useGetNameSuggestionsQuery(debounced, { skip: !wanted || debounced.length < SEARCH_MIN })
    const names = wanted && debounced.length >= SEARCH_MIN ? data ?? [] : []
    const expanded = names.length > 0
    const active = expanded && highlight < names.length ? highlight : -1

    const type = (value) => {
        setDraft(value)
        setOpen(true)
        setHighlight(-1)
        setTooShort(false)
        if (query && !value.trim()) {
            setEmptied(true)
            onClear()
        }
    }

    const submit = (value) => {
        const next = normalizeSearch(value)
        if (next && next.length < SEARCH_MIN) return setTooShort(true)

        setOpen(false)
        setHighlight(-1)
        setTooShort(false)
        setEmptied(false)
        setDraft(next)
        if (next) {
            onSearch(next)
            // Puts an on-screen keyboard away, it covers the results
            if (window.matchMedia("(pointer: coarse)").matches) input.current?.blur()
        }
    }

    const clear = () => {
        type("")
        input.current?.focus()
    }

    // Up and down go round through the suggestions and the typed text
    const onKeyDown = (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault()
            if (!expanded) return setOpen(true)
            const count = names.length + 1
            const step = e.key === "ArrowDown" ? 1 : -1
            setHighlight((active + 1 + step + count) % count - 1)
        } else if (e.key === "Escape") {
            e.preventDefault()
            if (expanded) setOpen(false)
            else type("")
        }
    }

    const announcement = tooShort ? `Type at least ${SEARCH_MIN} characters.`
        : expanded ? `${names.length} ${names.length === 1 ? "suggestion" : "suggestions"}` : ""

    return (
        <form role="search" className="relative" onSubmit={(e) => { e.preventDefault(); submit(active >= 0 ? names[active] : draft) }}>
            <SearchField ref={input} value={draft} placeholder="Search People..." onChange={type}
                role="combobox" aria-expanded={expanded} aria-autocomplete="list"
                aria-controls={expanded ? listId : undefined}
                aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
                autoComplete="off" inputMode="search" enterKeyHint="search" maxLength={SEARCH_MAX}
                onKeyDown={onKeyDown}
                onFocus={() => setOpen(normalizeSearch(draft) !== query)}
                onBlur={() => setOpen(false)}
                trailing={draft && (
                    <button type="button" aria-label="Clear search" onClick={clear}
                        className="-mr-2 grid size-8 shrink-0 place-items-center rounded-full text-muted hover:text-ink pointer-coarse:size-10">
                        <X className="size-4" aria-hidden="true" />
                    </button>
                )} />

            {expanded && (
                <ul id={listId} role="listbox" aria-label="Suggestions"
                    className="absolute inset-x-0 top-full z-20 mt-2 rounded-2xl bg-page p-2 shadow-raised">
                    {names.map((name, i) => (
                        // mousedown is stopped so the box keeps the focus and the list is still there for the click
                        <li key={name} id={`${listId}-${i}`} role="option" aria-selected={i === active}
                            onMouseDown={(e) => e.preventDefault()} onClick={() => submit(name)} onMouseMove={() => setHighlight(i)}
                            className={cn("cursor-pointer truncate rounded-xl px-3 py-2 font-mono text-sm pointer-coarse:py-3",
                                i === active ? "text-accent" : "text-ink")}>
                            {name}
                        </li>
                    ))}
                </ul>
            )}

            <p role="status" className={tooShort ? "px-4 pt-2 font-mono text-xs text-muted" : "sr-only"}>{announcement}</p>
        </form>
    )
}

export default PeopleSearch

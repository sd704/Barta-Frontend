import { ChevronDown } from "lucide-react"
import cn from "../../utils/cn"

// Input surfaces. Flat (view / auth): the old rounded-xl zinc-200 box. Inset (editing): pressed-in pill, rounded-2xl when multi-line
const surface = (inset, multiline) => cn(
    "w-full bg-page px-4 py-3 font-mono text-sm text-ink outline-none transition-shadow duration-200 placeholder:text-faint disabled:text-muted",
    inset ? cn(multiline ? "rounded-2xl" : "rounded-full", "shadow-inset focus:shadow-inset-focus") : "rounded-xl"
)

// Label above a control, optional error below it
export const Field = ({ label, error, htmlFor, className, children }) => (
    <div className={className}>
        {label && <label htmlFor={htmlFor} className="label mb-2 block">{label}</label>}
        {children}
        {error && <FieldError className="mt-2">{error}</FieldError>}
    </div>
)

export const FieldError = ({ className, children }) => (
    <p role="alert" className={cn("pr-2 text-right font-mono text-xs uppercase tracking-widest text-danger", className)}>{children}</p>
)

export const Input = ({ inset = true, className, ...rest }) => (
    <input className={cn(surface(inset, false), className)} {...rest} />
)

export const TextArea = ({ inset = true, className, rows = 4, ...rest }) => (
    <textarea rows={rows} className={cn(surface(inset, true), "resize-none leading-relaxed", className)} {...rest} />
)

// options: [{ value, label }]
export const Select = ({ inset = true, options, className, ...rest }) => (
    <div className="relative">
        <select className={cn(surface(inset, false), "cursor-pointer appearance-none pr-12", className)} {...rest}>
            {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
    </div>
)

export default Field

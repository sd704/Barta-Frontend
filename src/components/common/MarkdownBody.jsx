import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm"; // support for GitHub Flavored Markdown (GFM)
import { Check } from "lucide-react";
import cn from "../../utils/cn";
import { EntryImageContext } from "../../utils/entryImageContext";
import EntryImage from "./EntryImage";

// react-markdown passes its AST `node` to every component, it must not reach the DOM
const el = (Tag, className, extra = {}) => (props) => {
    const rest = { ...props };
    delete rest.node;
    return <Tag {...extra} {...rest} className={cn(className, rest.className)} />;
};

const Anchor = el("a", "text-accent underline underline-offset-4 decoration-1", { target: "_blank", rel: "noreferrer" });
const PLAIN_IMAGES = { onOpen: null };

// Inline-tailwind replacement for the old .entry-prose CSS
const components = {
    h2: el("h2", "mt-12! first:mt-0! text-2xl font-semibold tracking-tight text-ink"),
    h3: el("h3", "mt-8! first:mt-0! text-xl font-semibold text-ink"),
    // An image inside a link follows the link, it has no preview
    a: (props) => <EntryImageContext value={PLAIN_IMAGES}><Anchor {...props} /></EntryImageContext>,
    blockquote: el("blockquote", "border-l-2 border-accent bg-card rounded-r-xl py-4 px-6 italic text-xl leading-relaxed text-ink"),
    code: el("code", "font-mono text-base bg-card px-1.5 rounded-md"),
    pre: el("pre", "bg-ink text-on-ink rounded-2xl p-6 overflow-x-auto text-sm leading-6 [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-sm [&_code]:text-inherit"),
    ul: el("ul", "list-none pl-0 space-y-2"),
    ol: el("ol", "list-decimal pl-6 space-y-2 marker:font-mono marker:text-muted"),
    // GFM checklists ("- [ ] item") get className="task-list-item", others get an orange square bullet (top-3 centres it on the 2rem line)
    li: (props) => props.className?.includes("task-list-item")
        ? el("li", "flex items-start gap-3")(props)
        : el("li", "relative pl-6 before:absolute before:left-0 before:top-3 before:size-1.5 before:rounded-xs before:bg-accent [ol>&]:pl-0 [ol>&]:before:hidden")(props),
    input: ({ checked, type }) => type === "checkbox"
        ? (
            <span className={cn("mt-2 grid size-4 shrink-0 place-items-center rounded-xs border",
                checked ? "bg-online border-online" : "border-faint")}>
                {checked && <Check className="size-3 text-on-ink" strokeWidth={3} aria-hidden="true" />}
            </span>
        )
        : null,
    img: EntryImage,
    table: el("table", "block max-w-full overflow-x-auto"),
};

// onImageOpen({ src, alt }): images in the text open a preview. Image sizes follow the nearest @container, see EntryImage
const MarkdownBody = ({ children, className = "", onImageOpen = null }) => {
    return (
        <div className={cn("text-lg leading-8 text-ink/85 break-words [&>*+*]:mt-6", className)}>
            <EntryImageContext value={{ onOpen: onImageOpen }}>
                <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{children}</ReactMarkdown>
            </EntryImageContext>
        </div>
    );
}

export default MarkdownBody;

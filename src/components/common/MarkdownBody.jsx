import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm"; // support for GitHub Flavored Markdown (GFM)
import { Check } from "lucide-react";
import cn from "../../utils/cn";

// react-markdown passes its AST `node` to every component, it must not reach the DOM
const el = (Tag, className, extra = {}) => (props) => {
    const rest = { ...props };
    delete rest.node;
    return <Tag {...extra} {...rest} className={cn(className, rest.className)} />;
};

// Inline-tailwind replacement for the old .entry-prose CSS
const components = {
    h2: el("h2", "mt-10! text-2xl font-semibold tracking-[-0.01em] text-[#18181b]"),
    h3: el("h3", "mt-8! text-[1.15rem] font-semibold text-[#18181b]"),
    a: el("a", "text-[#ff5c35] underline underline-offset-[3px] decoration-1", { target: "_blank", rel: "noreferrer" }),
    blockquote: el("blockquote", "border-l-2 border-[#ff5c35] bg-zinc-200/85 rounded-r-lg py-4 pl-6 pr-6 italic text-xl leading-[1.55] text-[#18181b]"),
    code: el("code", "font-mono text-[0.85em] bg-[#efeeea] px-[0.4em] py-[0.15em] rounded-[3px]"),
    pre: el("pre", "bg-[#0e0e10] text-zinc-200 rounded-md px-6 py-5 overflow-x-auto text-[0.825rem] leading-[1.7] [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit [&_code]:text-[length:inherit]"),
    ul: el("ul", "list-none pl-0 space-y-2"),
    ol: el("ol", "list-decimal pl-6 space-y-2 marker:font-mono marker:text-[#71717a]"),
    // GFM checklists ("- [ ] item") get className="task-list-item", others get an orange square bullet
    li: (props) => props.className?.includes("task-list-item")
        ? el("li", "flex items-start gap-3")(props)
        : el("li", "relative pl-6 before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-[1px] before:bg-[#ff5c35] [ol>&]:pl-0 [ol>&]:before:hidden")(props),
    input: ({ checked, type }) => type === "checkbox"
        ? (
            <span className={cn("mt-[0.45rem] grid size-4 shrink-0 place-items-center rounded-xs border",
                checked ? "bg-[#32d74b] border-[#32d74b]" : "border-black/14")}>
                {checked && <Check className="size-3 text-white" strokeWidth={3} />}
            </span>
        )
        : null,
    img: el("img", "my-8 w-full rounded-md border border-black/8", { loading: "lazy" }),
};

const MarkdownBody = ({ children, className = "" }) => {
    return (
        <div className={cn("text-[17px] leading-[1.75] text-zinc-800/92 [&>*+*]:mt-5", className)}>
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{children}</ReactMarkdown>
        </div>
    );
}

export default MarkdownBody;

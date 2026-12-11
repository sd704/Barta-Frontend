import { Sparkles } from "lucide-react";

const AiSummary = ({ text }) => {
    return (
        <div className="rounded-lg bg-[#d9e8f7] border border-[#007aff]/20 p-5">
            <div className="flex items-center gap-2 mb-2">
                <Sparkles className="size-3.5 text-[#007aff]" />
                <span className="font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#007aff]">AI Summary</span>
            </div>
            <p className="text-sm text-[#18181b]/80 leading-relaxed text-pretty">{text}</p>
        </div>
    );
}

export default AiSummary;

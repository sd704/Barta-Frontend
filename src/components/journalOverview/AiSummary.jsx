import { Sparkles } from "lucide-react";

const AiSummary = ({ text }) => {
    return (
        <div className="rounded-3xl border border-info/20 bg-blue-100 p-8">
            <div className="flex items-center gap-2 mb-2">
                <Sparkles className="size-3.5 text-info" aria-hidden="true" />
                <span className="micro text-info">AI Summary</span>
            </div>
            <p className="text-sm text-ink/80 leading-relaxed text-pretty">{text}</p>
        </div>
    );
}

export default AiSummary;

import { Share2 } from "lucide-react";

const ShareButton = () => {
    return (
        <button type="button" className="inline-flex items-center gap-2 rounded-sm bg-zinc-100 py-2 pl-2 pr-3 border border-zinc-300 hover:border-zinc-500 transition-colors">
            <Share2 className="size-4" strokeWidth={2.25} />
            <span className="text-sm font-medium">Share</span>
        </button>
    );
}

export default ShareButton;

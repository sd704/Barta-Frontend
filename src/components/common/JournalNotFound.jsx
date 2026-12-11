import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const JournalNotFound = ({ what = "Journey" }) => {
    return (
        <div className="h-screen w-screen grid place-items-center">
            <div className="text-center">
                <div className="mb-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-[#71717a]">Error_404</div>
                <h1 className="text-2xl font-medium tracking-tight">{what} not found</h1>
                <Link to="/journal" className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.18em] uppercase text-orange-600 hover:text-orange-700 transition-colors">
                    <ArrowLeft className="size-3" /> Back to Journal
                </Link>
            </div>
        </div>
    );
}

export default JournalNotFound;

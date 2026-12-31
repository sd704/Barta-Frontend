import { useEffect, useRef } from "react";
import { RotateCw } from "lucide-react";
import LoadingDots from "./LoadingDots";
import Button from "./Button";

// Sits under a list: asks for the next page as it nears the screen, and shows the dots while that page loads.
// failed: the last page did not load. It then waits for the button instead of asking again by itself.
const LoadMore = ({ hasMore, loading, failed = false, onLoad }) => {
    const ref = useRef(null);

    useEffect(() => {
        const node = ref.current;
        if (!node || !hasMore || loading || failed) return;
        // Starts 300px early. Pages scroll inside their own box, where only scrollMargin counts; an older browser ignores it and loads at the end of the list
        const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) onLoad(); }, { rootMargin: "300px", scrollMargin: "300px" });
        observer.observe(node);
        return () => observer.disconnect();
    }, [hasMore, loading, failed, onLoad]);

    if (!hasMore && !loading) return null;
    return (
        <div ref={ref} className="grid min-h-24 place-items-center">
            {loading ? <LoadingDots /> : failed && (
                <div role="alert" className="flex flex-wrap items-center justify-center gap-3 py-4 text-sm text-muted">
                    Couldn't load more.
                    <Button variant="raised" size="sm" icon={RotateCw} onClick={onLoad}>Retry</Button>
                </div>
            )}
        </div>
    );
}

export default LoadMore;

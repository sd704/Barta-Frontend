import { useEffect, useRef } from "react";
import LoadingDots from "../common/LoadingDots";

// Sits under the list: asks for the next page as it nears the screen, and shows the dots while that page loads
const LoadMore = ({ hasMore, loading, onLoad }) => {
    const ref = useRef(null);

    useEffect(() => {
        const node = ref.current;
        if (!node || !hasMore || loading) return;
        const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) onLoad(); }, { rootMargin: "300px" });
        observer.observe(node);
        return () => observer.disconnect();
    }, [hasMore, loading, onLoad]);

    if (!hasMore && !loading) return null;
    return <div ref={ref} className="grid min-h-24 place-items-center">{loading && <LoadingDots />}</div>;
}

export default LoadMore;

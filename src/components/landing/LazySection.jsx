import { Suspense, useEffect, useRef, useState } from "react";
import cn from "../../utils/cn";
import { REVEAL_EVENT } from "./primitives";

// Below-the-fold landing section (children = a React.lazy section). Mounts when it comes within 800px of the
// viewport, or when an #anchor at or below it is followed. Until its chunk is in, an empty placeholder
// carrying the section's id holds the space, so anchors resolve and the page doesn't jump much
const LazySection = ({ id, className = "min-h-dvh", children }) => {
    const ref = useRef(null);
    const [show, setShow] = useState(false);

    useEffect(() => {
        if (show) return;
        const el = ref.current;
        const io = new IntersectionObserver(([entry]) => entry.isIntersecting && setShow(true), { rootMargin: "800px 0px" });
        const onReveal = (e) => {
            const target = document.getElementById(e.detail);
            if (target && !(el.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_PRECEDING)) setShow(true);
        };
        io.observe(el);
        window.addEventListener(REVEAL_EVENT, onReveal);
        return () => {
            io.disconnect();
            window.removeEventListener(REVEAL_EVENT, onReveal);
        };
    }, [show]);

    const placeholder = <div ref={ref} id={id} data-lazy-section="" className={cn("border-t border-divider", className)} />;
    return show ? <Suspense fallback={placeholder}>{children}</Suspense> : placeholder;
};

export default LazySection;

import cn from "../../utils/cn";

const WIDTHS = { "unit-1": "max-w-unit-1", "unit-2": "max-w-unit-2" };

// Full-screen scrolling page with a centred column 1 or 2 width units wide; className adds to the column.
// ref points at the scrolling element, top renders above <main> as its first child (e.g. ReadingProgress).
// lane: from large up, keeps room beside the column for floating controls so they never sit under the rail
const PageShell = ({ ref, width = "unit-2", lane = false, className, top, footer, children }) => {
    return (
        <div ref={ref} className="h-dvh w-full overflow-y-auto scroll-stable">
            {top}
            <main className={cn("page-x page-pb page-pt", lane && "large:page-x-lane")}>
                <div className={cn("mx-auto w-full", WIDTHS[width], className)}>{children}</div>
            </main>
            {footer}
        </div>
    );
}

export default PageShell;

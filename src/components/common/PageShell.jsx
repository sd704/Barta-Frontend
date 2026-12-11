// Full-screen scrolling page with a centered <main>; className sets the column width and padding.
// ref points at the scrolling element, top renders above <main> as its first child (e.g. ReadingProgress)
const PageShell = ({ ref, className = "max-w-7xl px-5 py-12 sm:px-8 sm:py-16", top, footer, children }) => {
    return (
        <div ref={ref} className="h-screen w-screen overflow-y-scroll">
            {top}
            <main className={`mx-auto ${className}`}>{children}</main>
            {footer}
        </div>
    );
}

export default PageShell;

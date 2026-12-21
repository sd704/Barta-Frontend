import LoadingDots from "./LoadingDots";

// Wraps a list that already has data: while it is refetching, the list is dimmed, cannot be clicked and shows the dots over it.
// The dots stay in view while the page scrolls. active: isFetching && !isLoading
const FetchOverlay = ({ active, children }) => {
    return (
        <div className="relative" aria-busy={active}>
            {children}
            {active && (
                <div className="absolute inset-0 z-10 cursor-wait bg-page/50 backdrop-blur-[1px]">
                    <div className="sticky top-[40vh] grid place-items-center pt-24"><LoadingDots /></div>
                </div>
            )}
        </div>
    );
}

export default FetchOverlay;

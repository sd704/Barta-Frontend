import LoadingDots from "./LoadingDots"

// Loading state for a whole page: always the centre of the viewport, whatever the page layout
const PageLoader = () => {
    return (
        <div className="pointer-events-none fixed inset-0 z-30 grid place-items-center">
            <LoadingDots />
        </div>
    )
}

export default PageLoader

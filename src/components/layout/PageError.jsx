import { RotateCw, TriangleAlert } from "lucide-react"
import Button from "../common/Button"
import StatusScreen from "../common/StatusScreen"

// Shown by the router in place of a page that crashed or could not be loaded. The router logs the error itself.
// Reload, not a re-render: some browsers keep a failed page file as failed until the app is loaded again
const PageError = () => {
    return (
        <div className="canvas-grid w-full">
            <StatusScreen icon={<TriangleAlert className="size-8 text-danger" strokeWidth={1.75} aria-hidden="true" />}
                title="This page didn't open"
                message={<>Something went wrong while showing it.<br />Reload to try again.</>}>
                <Button icon={RotateCw} full onClick={() => window.location.reload()}>Reload</Button>
                <Button variant="ghost" to="/" full>Back to Barta</Button>
            </StatusScreen>
        </div>
    )
}

export default PageError

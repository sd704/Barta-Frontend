import LoadingDots from "../common/LoadingDots"
import GridBackground from "../common/GridBackground"

// Shown while the logged-in user is being fetched, so routes never render before auth is known
const AppLoadingScreen = () => {
    return (
        <GridBackground>
            <LoadingDots />
        </GridBackground>
    )
}

export default AppLoadingScreen

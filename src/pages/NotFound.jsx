import RaisedPanel from '../components/common/RaisedPanel'
import CenteredScreen from '../components/common/CenteredScreen'
import Big404 from '../components/notFound/Big404'
import NotFoundMessage from '../components/notFound/NotFoundMessage'
import { panelEnter } from '../utils/animations'

const NotFound = () => {
    return (
        <CenteredScreen>
            <div className="relative z-10 flex flex-col items-center">
                <RaisedPanel size="none" className="px-8 py-8 medium:px-16 medium:py-12" {...panelEnter}>
                    <Big404 />
                </RaisedPanel>
                <NotFoundMessage />
            </div>
        </CenteredScreen>
    )
}

export default NotFound

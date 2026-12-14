import RaisedPanel from '../components/common/RaisedPanel'
import FloatingOrbs from '../components/common/FloatingOrbs'
import Big404 from '../components/notFound/Big404'
import NotFoundMessage from '../components/notFound/NotFoundMessage'
import { panelEnter } from '../utils/animations'

const NotFound = () => {
    return (
        <div className="relative h-dvh w-full overflow-y-auto pb-(--tabbar-h)">
            <div className="grid min-h-full place-items-center page-x py-8 short:py-4">
                <div className="relative z-10 flex flex-col items-center">
                    <RaisedPanel size="none" className="px-8 py-8 medium:px-16 medium:py-12" {...panelEnter}>
                        <Big404 />
                    </RaisedPanel>
                    <NotFoundMessage />
                </div>
            </div>

            <FloatingOrbs />
        </div>
    )
}

export default NotFound

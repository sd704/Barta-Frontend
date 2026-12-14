import { Provider } from "react-redux"
import { MotionConfig } from "motion/react"
import appStore from './redux/appStore'
import Body from "./pages/Body"

function App() {

  return (
    <Provider store={appStore}>
      <MotionConfig reducedMotion="user">
        <Body />
      </MotionConfig>
    </Provider>
  )
}

export default App

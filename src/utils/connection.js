// A request got no answer, or the realtime connection dropped. The offline freeze then checks whether the API is reachable.
// Only logged-in pages listen, so public pages never freeze
export const NO_ANSWER_EVENT = "barta:no-answer"

export const reportNoAnswer = () => window.dispatchEvent(new Event(NO_ANSWER_EVENT))

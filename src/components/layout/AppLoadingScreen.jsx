import { useState } from "react"

// Full-screen LOADING with the bobbing keys, same look as LoadingDots but CSS only: main.jsx renders it before the app chunk
// (redux, router, motion) has loaded, so it must stay free of heavy imports.
// It is mounted by main.jsx, then Body (auth check), then the router (first page chunk). The negative delay ties the bob to the
// page clock, so each new instance picks up mid-bob and the hand-overs don't show.
const AppLoadingScreen = () => {
    const [phase] = useState(() => performance.now() % 600)

    return (
        <div className="canvas-grid grid h-dvh w-full place-items-center" role="status" aria-label="Loading">
            <div className="flex flex-col items-center">
                <span className="font-mono tracking-widest text-muted">LOADING</span>
                <div className="flex gap-3">
                    {[0, 1, 2, 3, 4].map((i) => (
                        <span key={i} className="size-2.5 animate-key-bob rounded-sm bg-accent motion-reduce:animate-none"
                            style={{ animationDelay: `${i * 200 - phase}ms` }} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default AppLoadingScreen

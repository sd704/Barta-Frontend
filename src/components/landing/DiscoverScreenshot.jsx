import { useEffect, useRef, useState } from "react";
import { Bell, Compass, Library, LogOut, MessageCircle, Newspaper, NotebookPen, Rss, User, Users } from "lucide-react";
import FeedToolbar from "../feed/FeedToolbar";
import DiscoverGrid from "../feed/DiscoverGrid";
import { discoverJourneys } from "../../mockData/library";
import cn from "../../utils/cn";
import { StaticDemo } from "./primitives";

// /feed#discover exactly as a 1920x1080 desktop window lays it out, scaled down to the box width like a screenshot.
// Positions are the real page's at that size (80px rail, 1344px column at x288, top 64), written in px rather than
// breakpoint classes so a phone viewport doesn't change the layout inside the frame
const FRAME_W = 1920;
const FRAME_H = 1080;

const RAIL_KEYS = [
    { icon: Newspaper, active: true },
    { icon: NotebookPen },
    { icon: Library },
    { icon: MessageCircle },
    { icon: Bell },
    { icon: Users },
    { icon: LogOut },
];

const FEED_TABS = [
    { value: "myfeed", label: "For you", Icon: Rss },
    { value: "discover", label: "Discover", Icon: Compass },
];

const noop = () => { };

const DiscoverScreenshot = ({ className }) => {
    const ref = useRef(null);
    const [scale, setScale] = useState(0);

    useEffect(() => {
        const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / FRAME_W));
        ro.observe(ref.current);
        return () => ro.disconnect();
    }, []);

    return (
        <div ref={ref} className={cn("relative aspect-video w-full overflow-hidden", className)}>
            {/* Touch screens grow the toolbar pills (pointer-coarse:h-11); the frame keeps the desktop height */}
            <StaticDemo className="canvas-grid absolute left-0 top-0 origin-top-left text-left pointer-coarse:[&_button]:h-9"
                style={{ width: FRAME_W, height: FRAME_H, transform: `scale(${scale})`, visibility: scale ? "visible" : "hidden" }}>

                <div className="absolute inset-y-0 left-0 flex w-20 flex-col items-center gap-6 py-4">
                    <div className="grid size-14 place-items-center rounded-full bg-ink text-on-ink shadow-ink">
                        <User aria-hidden="true" />
                    </div>
                    {RAIL_KEYS.map(({ icon: Icon, active }, i) => (
                        <div key={i} className={cn("grid size-12 place-items-center rounded-xl shadow-key", active ? "bg-accent text-on-accent" : "bg-page text-muted")}>
                            <Icon className="size-5" aria-hidden="true" />
                        </div>
                    ))}
                </div>

                <div className="absolute left-[288px] top-16 w-[1344px]">
                    <div className="mb-12">
                        <div className="page-title">Feed</div>
                        <p className="page-caption">Journeys worth following, based on your taste.</p>
                    </div>
                    <FeedToolbar tabs={FEED_TABS} tab="discover" onTab={noop} query="" onQuery={noop} />
                    <DiscoverGrid items={discoverJourneys} />
                </div>
            </StaticDemo>
        </div>
    );
};

export default DiscoverScreenshot;

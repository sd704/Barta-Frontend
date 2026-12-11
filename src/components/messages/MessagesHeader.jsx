import { Settings, Menu } from "lucide-react"
import NeuIconButton from "../common/NeuIconButton"

// Menu button, "MESSAGES" title, settings button
const MessagesHeader = () => {
    return (
        <div className="flex items-center justify-between pt-4 px-6 pb-6">
            <NeuIconButton Icon={Menu} label="Menu" />

            <div className="text-center">
                <h1 className="text-xl font-mono tracking-widest text-zinc-900">MESSAGES</h1>
                <div className="flex items-center justify-center gap-1 mt-1">
                    <div className="w-1 h-1 bg-zinc-400 rounded-full" />
                    <div className="w-1 h-1 bg-zinc-400 rounded-full" />
                    <div className="w-1 h-1 bg-orange-600 rounded-full" />
                </div>
            </div>

            <NeuIconButton Icon={Settings} label="Settings" />
        </div>
    )
}

export default MessagesHeader

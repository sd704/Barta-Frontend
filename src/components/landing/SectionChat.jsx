import { Mic, Paperclip, Smile } from "lucide-react";
import ChatItem from "../messages/ChatItem";
import MessageBubble from "../chat/MessageBubble";
import TypingIndicator from "../chat/TypingIndicator";
import IconButton from "../common/IconButton";
import { DISPLAY, LabelMono, Reveal, StaticDemo, WindowFrame } from "./primitives";

const AYAKA = { fullName: "Ayaka", pfp: null };

const MESSAGES = [
    { from: "them", text: "Read your latest chapter. The bit about the messy first draft hit.", time: "9:12" },
    { from: "me", text: "Thanks. Honestly didn't want to publish it.", time: "9:14" },
    { from: "them", text: "Have you seen this one? You'd love it.", time: "9:15" },
    { from: "them", journey: { title: "Becoming an Artist", emoji: "🎨", progress: 33 } },
    { from: "me", text: "Subscribing now.", time: "9:16" },
];

const SectionChat = () => {
    return (
        <section className="relative border-t border-divider px-6 py-32 expanded:px-8">
            <div className="mx-auto grid max-w-6xl items-center gap-16 expanded:grid-cols-2">
                <Reveal>
                    <LabelMono>Conversations</LabelMono>
                    <h2 className={`${DISPLAY} mt-3 text-4xl leading-none medium:text-5xl expanded:text-6xl`}>
                        Conversations beyond <br /> <span className="italic">comments.</span>
                    </h2>
                    <p className="mt-6 max-w-md leading-relaxed text-muted">
                        When a comment isn't enough, continue the conversation privately. Real relationships, not endless scrolling.
                    </p>
                </Reveal>

                <Reveal delay={0.1}>
                    <WindowFrame title="ayaka · online" className="mx-auto max-w-md">
                        {/* Scaled-down static copy of the app's chat: inbox row, bubbles, typing bubble and input box */}
                        <StaticDemo className="p-8 [zoom:0.65] medium:[zoom:0.8]">
                            <ChatItem userData={AYAKA} message="Subscribing now." time="9:16" isOnline active />

                            <div className="mt-6">
                                {MESSAGES.map((m, i) =>
                                    m.journey ? (
                                        <div key={i} className="mb-4 max-w-4/5 rounded-2xl rounded-bl-none bg-page p-4 shadow-raised">
                                            <div className="flex items-center gap-3">
                                                <div className="grid size-10 place-items-center rounded-xl bg-linear-to-br from-amber-100 to-orange-100 text-lg">{m.journey.emoji}</div>
                                                <div>
                                                    <div className="text-sm font-medium text-ink">{m.journey.title}</div>
                                                    <div className="text-xs text-muted">Journey · {m.journey.progress}% complete</div>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <MessageBubble key={i} text={m.text} time={m.time} isSent={m.from === "me"} isRead />
                                    )
                                )}
                                <TypingIndicator name="Ayaka" />
                            </div>

                            <div className="flex items-end gap-2">
                                <div className="flex gap-2 pb-1">
                                    {/* Square-ish keys, like the app's chat input (not everything is fully round) */}
                                    <IconButton icon={Paperclip} label="Attach File" disabled className="rounded-xl" />
                                    <IconButton icon={Smile} label="Add Emoji" disabled className="rounded-xl" />
                                </div>
                                <div className="w-full rounded-full bg-page px-4 py-3 font-mono text-sm text-faint shadow-inset select-none">TYPE MESSAGE...</div>
                                <IconButton icon={Mic} label="Voice Message" size="lg" iconClassName="size-4.5" />
                            </div>
                        </StaticDemo>
                    </WindowFrame>
                </Reveal>
            </div>
        </section>
    );
};

export default SectionChat;

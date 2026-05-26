import { useContext } from "react";
import { assets } from "../../assets/assets/assets";
import { Context } from "../../context/Context";

const Main = () => {
    const {
        onSent, recentPrompt, showResults,
        loading, resultData, setInput, input,
    } = useContext(Context);

    const handleCardClick = (promptText) => setInput(promptText);

    return (
        <div className="relative flex flex-col flex-1 h-screen bg-[#0d0f14] overflow-hidden">

            {/* NAVBAR */}
            <div className="flex items-center justify-between px-6 py-3 border-b border-white/5 shrink-0 bg-[#0d0f14]/80 backdrop-blur-md">
                <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600">
                        <img src={assets.small_logo} alt="" className="w-5 h-5 invert" />
                    </div>
                    <span className="text-lg font-semibold text-white/90 tracking-tight">Gen Ai</span>
                    <span className="text-[10px] text-violet-400 border border-violet-500/30 bg-violet-500/10 rounded-full px-2 py-0.5 ml-1 font-medium">1.5 Ver</span>
                </div>
                <div className="relative">
                    <img
                        src={assets.user_icon}
                        alt=""
                        className="h-8 w-8 rounded-full border border-white/10 cursor-pointer ring-2 ring-violet-500/20 hover:ring-violet-500/50 transition-all duration-200"
                    />
                    <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#0d0f14]"></span>
                </div>
            </div>

            {/* SCROLLABLE CONTENT */}
            <div className="flex-1 overflow-y-auto pb-40 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
                <div className="mx-auto max-w-[760px] px-4 pt-10">

                    {!showResults ? (
                        /* --- GREETING --- */
                        <>
                            <div className="mt-10 md:mt-16 mb-12">
                                {/* Ambient glow blob */}
                                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-48 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
                                <h1 className="text-4xl md:text-5xl font-bold leading-tight relative">
                                    <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">
                                        Hey, Mate
                                    </span>
                                    <br />
                                    <span className="text-white/80 font-light">How can I help you today?</span>
                                </h1>
                                <p className="text-white/30 text-sm mt-3 tracking-wide">Powered by LNCT — ask me anything</p>
                            </div>

                            {/* Suggestion cards */}
                            <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
                                {[
                                    { text: 'Suggest some places to visit in India.', icon: assets.compass_icon },
                                    { text: 'Explain photosynthesis in simple terms', icon: assets.message_icon },
                                    { text: 'How do you create a responsive navbar?', icon: assets.bulb_icon },
                                    { text: 'Essential skills for a front-end developer?', icon: assets.code_icon },
                                ].map((card, index) => (
                                    <div
                                        key={index}
                                        onClick={() => handleCardClick(card.text)}
                                        className="
                                            relative flex flex-col justify-between
                                            cursor-pointer rounded-2xl
                                            bg-white/[0.04] hover:bg-white/[0.08]
                                            border border-white/[0.06] hover:border-violet-500/30
                                            p-4 h-44
                                            transition-all duration-200
                                            group overflow-hidden
                                        "
                                    >
                                        {/* Subtle card glow on hover */}
                                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-600/0 to-indigo-600/0 group-hover:from-violet-600/5 group-hover:to-indigo-600/5 transition-all duration-300" />
                                        <p className="text-sm leading-6 text-white/60 font-normal group-hover:text-white/80 transition-colors duration-200 relative z-10">{card.text}</p>
                                        <div className="self-end flex h-8 w-8 items-center justify-center rounded-full bg-white/5 border border-white/10 group-hover:border-violet-500/40 group-hover:bg-violet-500/10 transition-all duration-200 relative z-10">
                                            <img src={card.icon} alt="" className="w-4 opacity-40 group-hover:opacity-70 invert transition-opacity duration-200" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : (
                        /* --- CHAT --- */
                        <div className="space-y-6 pt-4">

                            {/* User bubble */}
                            <div className="flex items-end justify-end gap-3">
                                <div className="max-w-[78%] rounded-3xl rounded-br-md bg-gradient-to-br from-violet-600/80 to-indigo-700/80 border border-violet-500/20 px-5 py-3 shadow-lg shadow-violet-900/20">
                                    <p className="text-sm leading-7 text-white/90">{recentPrompt}</p>
                                </div>
                                <img src={assets.user_icon} alt="" className="h-8 w-8 rounded-full border border-white/10 shrink-0 ring-1 ring-violet-500/20" />
                            </div>

                            {/* gen ai bubble */}
                            <div className="flex items-start gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-900/30">
                                    <img src={assets.small_logo} alt="" className="w-full h-full invert" />
                                </div>
                                <div className="flex-1 rounded-3xl rounded-tl-md bg-white/[0.04] border border-white/[0.07] px-5 py-4 shadow-sm">
                                    {loading ? (
                                        <div className="space-y-3">
                                            <div className="h-2.5 rounded-full bg-white/10 animate-pulse w-full"></div>
                                            <div className="h-2.5 rounded-full bg-white/10 animate-pulse w-[88%]"></div>
                                            <div className="h-2.5 rounded-full bg-white/10 animate-pulse w-[65%]"></div>
                                        </div>
                                    ) : (
                                        <div
                                            className="prose prose-sm prose-invert max-w-none text-white/75 leading-7"
                                            dangerouslySetInnerHTML={{ __html: resultData }}
                                        />
                                    )}
                                </div>
                            </div>

                        </div>
                    )}
                </div>
            </div>

            {/* INPUT BAR — fixed at bottom */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0d0f14] via-[#0d0f14]/95 to-transparent px-4 pb-5 pt-8">
                <div className="mx-auto max-w-[760px]">

                    <div className="flex items-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.04] hover:border-white/[0.12] px-4 py-2 focus-within:border-violet-500/40 focus-within:bg-white/[0.06] focus-within:shadow-lg focus-within:shadow-violet-900/10 transition-all duration-200 backdrop-blur-sm">
                        <input
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            onKeyDown={(e) => e.key === 'Enter' && input && onSent()}
                            type="text"
                            placeholder="Ask Gen Ai Assistant"
                            className="flex-1 bg-transparent text-sm text-white/80 outline-none placeholder:text-white/25 py-2"
                        />

                        <div className="flex items-center gap-1">
                            <button className="flex h-8 w-8 items-center justify-center rounded-xl hover:bg-white/[0.07] transition-all duration-150">
                                <img src={assets.gallery_icon} alt="" className="w-4 opacity-30 hover:opacity-60 invert transition-opacity" />
                            </button>
                            <button className="flex h-8 w-8 items-center justify-center rounded-xl hover:bg-white/[0.07] transition-all duration-150">
                                <img src={assets.mic_icon} alt="" className="w-4 opacity-30 hover:opacity-60 invert transition-opacity" />
                            </button>
                            {input && (
                                <button
                                    onClick={() => onSent()}
                                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 hover:from-violet-400 hover:to-indigo-500 transition-all duration-150 shadow-md shadow-violet-900/40"
                                >
                                    <img src={assets.send_icon} alt="" className="w-3.5 invert" />
                                </button>
                            )}
                        </div>
                    </div>

                    <p className="mt-3 text-center text-[11px] text-white/20 flex justify-center gap-3">
                        Gen Ai may display inaccurate info. &nbsp;
                        <a href="https://github.com/kunalgupta21" target="_blank" className="underline hover:text-violet-400 transition-colors">
                            @kunal
                        </a>
                         <a href="https://github.com/kshitij18181" target="_blank" className="underline hover:text-violet-400 transition-colors">
                            @kshitij
                        </a>
                         <a href="https://github.com/kunalgupta21" target="_blank" className="underline hover:text-violet-400 transition-colors">
                            @lalit
                        </a>
                    </p>
                </div>
            </div>

        </div>
    );
};

export default Main;

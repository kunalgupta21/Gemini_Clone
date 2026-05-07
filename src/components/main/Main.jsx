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
        <div className="relative flex flex-col flex-1 h-screen bg-white overflow-hidden">

            {/* NAVBAR */}
            <div className="flex items-center justify-between px-6 py-3 border-b border-gray-100 shrink-0">
                <div className="flex items-center gap-2">
                    <img src={assets.gemini_icon} alt="" className="w-7 h-7" />
                    <span className="text-xl font-semibold text-gray-800 tracking-tight">Gemini</span>
                    <span className="text-xs text-gray-400 border border-gray-200 rounded-full px-2 py-0.5 ml-1">1.5 Flash</span>
                </div>
                <img
                    src={assets.user_icon}
                    alt=""
                    className="h-9 w-9 rounded-full border border-gray-200 cursor-pointer"
                />
            </div>

            {/* SCROLLABLE CONTENT */}
            <div className="flex-1 overflow-y-auto pb-[160px]">
                <div className="mx-auto max-w-[760px] px-4 pt-10">

                    {!showResults ? (
                        /* --- GREETING --- */
                        <>
                            <div className="mt-10 md:mt-16 mb-10">
                                <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
                                    <span className="bg-gradient-to-r from-[#4285f4] via-[#9b59b6] to-[#e74c3c] bg-clip-text text-transparent">
                                        Hey, Mate
                                    </span>
                                    <br />
                                    <span className="text-gray-800">How can I help you today?</span>
                                </h1>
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
                                            bg-[#f0f4f9] hover:bg-[#e4eaf2]
                                            p-4 h-[180px]
                                            transition-all duration-200
                                        "
                                    >
                                        <p className="text-sm leading-6 text-gray-700 font-medium">{card.text}</p>
                                        <div className="self-end flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm">
                                            <img src={card.icon} alt="" className="w-5 opacity-70" />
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
                                <div className="max-w-[80%] rounded-3xl rounded-br-md bg-[#f0f4f9] px-5 py-3">
                                    <p className="text-sm leading-7 text-gray-800">{recentPrompt}</p>
                                </div>
                                <img src={assets.user_icon} alt="" className="h-8 w-8 rounded-full border border-gray-200 shrink-0" />
                            </div>

                            {/* Gemini bubble */}
                            <div className="flex items-start gap-3">
                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#4285f4] to-[#9b59b6]">
                                    <img src={assets.gemini_icon} alt="" className="w-5" />
                                </div>
                                <div className="flex-1 rounded-3xl rounded-tl-md bg-white border border-gray-100 px-5 py-4 shadow-sm">
                                    {loading ? (
                                        <div className="space-y-3">
                                            <div className="h-3 rounded-full bg-gray-200 animate-pulse w-full"></div>
                                            <div className="h-3 rounded-full bg-gray-200 animate-pulse w-[88%]"></div>
                                            <div className="h-3 rounded-full bg-gray-200 animate-pulse w-[65%]"></div>
                                        </div>
                                    ) : (
                                        <div
                                            className="prose prose-sm max-w-none text-gray-800 leading-7"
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
            <div className="absolute bottom-0 left-0 right-0 bg-white px-4 pb-5 pt-3">
                <div className="mx-auto max-w-[760px]">

                    <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-[#f0f4f9] px-4 py-2 focus-within:border-gray-300 focus-within:shadow-sm transition-all">
                        <input
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            onKeyDown={(e) => e.key === 'Enter' && input && onSent()}
                            type="text"
                            placeholder="Ask Gemini"
                            className="flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400 py-2"
                        />

                        <div className="flex items-center gap-1">
                            <button className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-gray-200 transition-all">
                                <img src={assets.gallery_icon} alt="" className="w-5 opacity-60" />
                            </button>
                            <button className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-gray-200 transition-all">
                                <img src={assets.mic_icon} alt="" className="w-5 opacity-60" />
                            </button>
                            {input && (
                                <button
                                    onClick={() => onSent()}
                                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#4285f4] hover:bg-[#3574e2] transition-all"
                                >
                                    <img src={assets.send_icon} alt="" className="w-4 invert" />
                                </button>
                            )}
                        </div>
                    </div>

                    <p className="mt-3 text-center text-xs text-gray-400">
                        Gemini may display inaccurate info. &nbsp;
                        <a href="https://github.com/kunalgupta21" target="_blank" className="underline hover:text-gray-600">
                            @kunalgupta21
                        </a>
                    </p>
                </div>
            </div>

        </div>
    );
};

export default Main;
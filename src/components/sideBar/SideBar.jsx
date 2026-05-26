import { assets } from "../../assets/assets/assets";
import { useContext, useState } from "react";
import { Context } from "../../context/Context";

const SideBar = () => {
    const [extended, setExtended] = useState(false);

    const { onSent, prevPrompts, setRecentPrompt, newChat } = useContext(Context);

    const loadPreviousPrompt = async (prompt) => {
        setRecentPrompt(prompt);
        await onSent(prompt);
    };

    return (
        <div
            className={`
                hidden md:flex flex-col justify-between
                h-screen
                bg-[#0a0c10]
                border-r border-white/[0.05]
                transition-all duration-300 shrink-0
                ${extended ? 'w-[240px]' : 'w-[68px]'}
            `}
        >
            {/* TOP */}
            <div className="px-3 py-4">

                {/* Menu toggle */}
                <div className="mb-6 flex items-center justify-center">
                    <button
                        onClick={() => setExtended(prev => !prev)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl hover:bg-white/[0.06] transition-all duration-150"
                    >
                        <img src={assets.menu_icon} alt="" className="w-5 opacity-30 invert hover:opacity-60 transition-opacity" />
                    </button>
                </div>

                {/* New Chat */}
                <div
                    onClick={() => newChat()}
                    className={`
                        flex cursor-pointer items-center gap-3
                        rounded-xl bg-white/[0.04] hover:bg-violet-500/10
                        border border-white/[0.06] hover:border-violet-500/30
                        transition-all duration-200 px-3 py-2.5 mb-6
                        group
                        ${extended ? 'w-full' : 'w-[42px]'}
                    `}
                >
                    <div className="flex h-[20px] w-[20px] items-center justify-center shrink-0">
                        <img src={assets.plus_icon} alt="" className="w-4 opacity-40 invert group-hover:opacity-70 transition-opacity" />
                    </div>
                    {extended && (
                        <span className="text-sm font-medium text-white/50 group-hover:text-white/80 whitespace-nowrap transition-colors duration-200">New chat</span>
                    )}
                </div>

                {/* Recent prompts */}
                {extended && prevPrompts.length > 0 && (
                    <div className="mt-2">
                        <p className="mb-3 px-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/20">
                            Recent
                        </p>
                        <div className="flex flex-col gap-0.5 max-h-[420px] overflow-y-auto pr-1 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/5">
                            {prevPrompts.map((item, index) => (
                                <div
                                    key={index}
                                    onClick={() => loadPreviousPrompt(item)}
                                    className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-white/[0.05] transition-all duration-150 group"
                                >
                                    <img src={assets.message_icon} alt="" className="w-3.5 opacity-20 invert shrink-0 group-hover:opacity-40 transition-opacity" />
                                    <p className="truncate text-[13px] text-white/35 group-hover:text-white/60 transition-colors">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* BOTTOM */}
            <div className="px-3 py-4 border-t border-white/[0.04]">
                <div className="flex flex-col gap-0.5">
                    {[
                        { icon: assets.question_icon, text: 'Help' },
                        { icon: assets.history_icon,  text: 'Activity' },
                        { icon: assets.setting_icon,  text: 'Settings' },
                    ].map((item, index) => (
                        <div
                            key={index}
                            className={`
                                flex cursor-pointer items-center gap-3
                                rounded-xl px-3 py-2.5
                                hover:bg-white/[0.05] transition-all duration-150
                                group
                            `}
                        >
                            <div className="flex h-[20px] w-[20px] items-center justify-center shrink-0">
                                <img src={item.icon} alt="" className="w-4 opacity-25 invert group-hover:opacity-50 transition-opacity" />
                            </div>
                            {extended && (
                                <span className="text-[13px] text-white/35 group-hover:text-white/60 transition-colors">{item.text}</span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SideBar;

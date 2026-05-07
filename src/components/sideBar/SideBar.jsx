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
                bg-[#f0f4f9]
                border-r border-gray-200
                transition-all duration-300 shrink-0
                ${extended ? 'w-[260px]' : 'w-[72px]'}
            `}
        >
            {/* TOP */}
            <div className="px-3 py-4">

                {/* Menu toggle */}
                <div className="mb-6 flex items-center justify-center">
                    <button
                        onClick={() => setExtended(prev => !prev)}
                        className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-gray-200 transition-all"
                    >
                        <img src={assets.menu_icon} alt="" className="w-5 opacity-70" />
                    </button>
                </div>

                {/* New Chat */}
                <div
                    onClick={() => newChat()}
                    className={`
                        flex cursor-pointer items-center gap-3
                        rounded-full bg-[#dde3ea] hover:bg-[#c4cdd6]
                        transition-all px-3 py-3 mb-6
                        ${extended ? 'w-full' : 'w-[46px]'}
                    `}
                >
                    <div className="flex h-[22px] w-[22px] items-center justify-center shrink-0 ml-[1px]">
                        <img src={assets.plus_icon} alt="" className="w-5 opacity-70" />
                    </div>
                    {extended && (
                        <span className="text-sm font-medium text-gray-700 whitespace-nowrap">New chat</span>
                    )}
                </div>

                {/* Recent prompts */}
                {extended && prevPrompts.length > 0 && (
                    <div className="mt-2">
                        <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-widest text-gray-400">
                            Recent
                        </p>
                        <div className="flex flex-col gap-1 max-h-[420px] overflow-y-auto pr-1">
                            {prevPrompts.map((item, index) => (
                                <div
                                    key={index}
                                    onClick={() => loadPreviousPrompt(item)}
                                    className="flex cursor-pointer items-center gap-3 rounded-full px-3 py-2.5 hover:bg-[#dde3ea] transition-all"
                                >
                                    <img src={assets.message_icon} alt="" className="w-4 opacity-60 shrink-0" />
                                    <p className="truncate text-sm text-gray-600">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* BOTTOM */}
            <div className="px-3 py-4 border-t border-gray-200">
                <div className="flex flex-col gap-1">
                    {[
                        { icon: assets.question_icon, text: 'Help' },
                        { icon: assets.history_icon,  text: 'Activity' },
                        { icon: assets.setting_icon,  text: 'Settings' },
                    ].map((item, index) => (
                        <div
                            key={index}
                            className={`
                                flex cursor-pointer items-center gap-3
                                rounded-full px-3 py-2.5
                                hover:bg-[#dde3ea] transition-all
                            `}
                        >
                            <div className="flex h-[22px] w-[22px] items-center justify-center shrink-0">
                                <img src={item.icon} alt="" className="w-5 opacity-60" />
                            </div>
                            {extended && (
                                <span className="text-sm text-gray-600">{item.text}</span>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SideBar;
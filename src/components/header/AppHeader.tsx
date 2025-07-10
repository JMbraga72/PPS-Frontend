import { RiChatNewFill } from "react-icons/ri";
import { FeatureStates } from "../../models/FeatureStates";
import { FaLanguage, FaMoon, FaSun } from "react-icons/fa";
import { MdMenu } from "react-icons/md";
import { useRef, useState } from "react";
import { Language } from "../../models/Language";

interface AppHeaderProps {
  title: string;
  darkMode: boolean;
  inputEnabled: boolean;
  isConfigLoaded: boolean;
  showLanguageSelection: boolean;
  featureStates: FeatureStates;
  buttonLabels: any;
  availableLanguages: Language[];
  language: string | null;
  onToggleDarkMode: () => void;
  onLanguageChange: (code: string) => void;
  onToggleSidebar: () => void;
}

const AppHeader = ({
  title,
  darkMode,
  inputEnabled,
  isConfigLoaded,
  showLanguageSelection,
  buttonLabels,
  featureStates,
  availableLanguages,
  language,
  onToggleDarkMode,
  onLanguageChange,
  onToggleSidebar,
}: AppHeaderProps) => {
  const languageDropdownRef = useRef<HTMLDivElement>(null);

  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  const createNewChat = () => {
    if (inputEnabled) {
      window.location.reload(); //Only allow reload if input is enabled
    }
  };

  return (
    <header className="h-20 bg-white p-6 shadow-md dark:bg-neutral-900 md:h-24">
      <div className="flex w-full items-center justify-between gap-4">
        <div></div>
        {/* Title */}
        <h1 className="absolute left-1/2 w-40 -translate-x-1/2 transform text-center text-sm font-semibold text-[var(--client-color)] dark:text-[var(--client-color-dark)] md:w-auto md:text-xl">
          {title}
        </h1>
        {/* Render only after config is loaded */}
        {isConfigLoaded && (
          <div className="flex flex-shrink-0 items-center gap-2">
            <div className="hidden space-x-2 md:flex">
              {/* Languages Button */}
              {featureStates.enableLanguages && (
                <div className="group relative">
                  <button
                    className={`flex h-10 w-10 items-center justify-center rounded-lg text-neutral-500 shadow-md focus:outline-none dark:bg-[#414141] dark:text-neutral-200 dark:hover:bg-[#2a2a2a] ${inputEnabled ? "bg-neutral-300 hover:bg-[#acabab]" : "cursor-not-allowed bg-neutral-300 hover:bg-neutral-300 dark:hover:bg-[#414141]"} ${!inputEnabled || showLanguageSelection ? "cursor-not-allowed bg-neutral-300 hover:bg-neutral-300 dark:hover:bg-[#414141]" : ""} `}
                    onClick={() => {
                      // Set a small delay to ensure dropdown shows correctly without flickering
                      setTimeout(() => {
                        setShowLanguageDropdown((prev) => !prev);
                      }, 150);
                    }}
                    disabled={!inputEnabled || showLanguageSelection} // Disable when input is not enabled
                  >
                    <FaLanguage className="text-2xl" />
                  </button>
                </div>
              )}
              {/* Language Buttons Dropdown */}
              {showLanguageDropdown && (
                <div
                  className="absolute right-4 top-20 z-50 flex max-h-96 flex-col space-y-2 overflow-auto rounded-lg bg-white p-2 shadow-2xl dark:bg-neutral-700"
                  ref={languageDropdownRef}
                >
                  <div className="m-2 text-center dark:text-white">
                    {buttonLabels.availableLanguagesTitle}
                  </div>
                  {availableLanguages.map(({ code, label, flag }) => (
                    <button
                      key={code}
                      className={`flex w-full items-center rounded-lg px-2 py-1 hover:bg-neutral-200 dark:hover:bg-neutral-600 ${language === code ? "bg-neutral-300 dark:bg-neutral-500" : "bg-transparent"} rounded-full focus:outline-none`}
                      onClick={() => onLanguageChange(code)}
                    >
                      <img src={flag} alt={label} className="mr-2 h-6 w-6" />
                      <span className="text-sm text-neutral-800 dark:text-white">
                        {label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
              {/* New Chat Button */}
              {featureStates.enableNewChat && (
                <div className="group relative">
                  <button
                    className={`flex h-10 w-10 items-center justify-center rounded-lg text-neutral-500 shadow-md focus:outline-none dark:bg-[#414141] dark:text-neutral-200 dark:hover:bg-[#2a2a2a] ${inputEnabled ? "bg-neutral-300 hover:bg-[#acabab]" : "cursor-not-allowed hover:bg-neutral-300 dark:hover:bg-[#414141]"} ${!inputEnabled || showLanguageSelection ? "cursor-not-allowed bg-neutral-300 hover:bg-neutral-300 dark:hover:bg-[#414141]" : "bg-neutral-300 hover:bg-[#acabab]"} `}
                    onClick={createNewChat}
                    disabled={!inputEnabled || showLanguageSelection} // Disable when input is not enabled
                  >
                    <RiChatNewFill className="text-2xl" />
                  </button>
                </div>
              )}
              {/* Mode Toggle Button */}
              {featureStates.enableDarkMode && (
                <div className="group relative">
                  <button
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d0d0d0] text-white shadow-md hover:bg-[#acabab] dark:bg-[#414141] dark:hover:bg-[#2a2a2a]"
                    onClick={onToggleDarkMode}
                  >
                    {darkMode ? (
                      <FaSun className="h-5 w-5 text-yellow-500" />
                    ) : (
                      <FaMoon className="h-5 w-5 text-neutral-500" />
                    )}
                  </button>
                </div>
              )}
            </div>
            {/* Sidebar Button */}
            {featureStates.enableNewChat ||
            featureStates.enableDarkMode ||
            featureStates.enableLanguages ? (
              <button
                onClick={onToggleSidebar}
                className={`flex h-10 w-10 items-center justify-center bg-[#d0d0d0] text-neutral-500 dark:bg-[#414141] dark:text-neutral-200 md:hidden ${showLanguageSelection ? "pointer-events-none cursor-not-allowed opacity-50" : ""} rounded-lg shadow-md focus:outline-none`}
                disabled={showLanguageSelection}
              >
                <MdMenu className="text-2xl" />
              </button>
            ) : null}
          </div>
        )}
      </div>
    </header>
  );
};

export default AppHeader;

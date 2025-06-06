import { MdMenu } from "react-icons/md";
import AppLogo from "./Logo";
import Title from "./Title";
import FeatureStates from "../../models/FeatureStates";
import { FaLanguage, FaMoon, FaSun } from "react-icons/fa";
import { RiChatNewFill } from "react-icons/ri";
import { Dispatch, SetStateAction, useRef } from "react";
import ButtonLabels from "../../models/ButtonLabels";
import { Language } from "../../models/Language";

interface HeaderComponentProps {
  logo: string;
  tabText: string;
  title: string;
  isConfigLoaded: boolean;
  featureStates: FeatureStates;
  inputEnabled: boolean;
  showLanguageSelection: boolean;
  showLanguageDropdown: boolean;
  setShowLanguageDropdown: Dispatch<SetStateAction<boolean>>;
  buttonLabels: ButtonLabels;
  availableLanguages: Language[];
  language: string;
  handleLanguageChange: (code: string) => void;
  createNewChat: () => void;
  toggleDarkMode: () => void;
  isDarkMode: boolean;
  handleToggleSidebar: () => void;
}

function HeaderComponent({
  logo,
  tabText,
  title,
  isConfigLoaded,
  featureStates,
  inputEnabled,
  showLanguageSelection,
  showLanguageDropdown,
  setShowLanguageDropdown,
  buttonLabels,
  availableLanguages,
  language,
  handleLanguageChange,
  createNewChat,
  toggleDarkMode,
  isDarkMode,
  handleToggleSidebar,
}: HeaderComponentProps) {
  const { enableLanguages, enableNewChat, enableDarkMode } = featureStates;

  const languageDropdownRef = useRef<HTMLDivElement>(null);

  return (
    <header className="bg-white dark:bg-neutral-900 shadow-md p-4 h-20 md:h-24">
      <div className="flex items-center justify-between w-full gap-4">
        {/* Logo */}
        <AppLogo logo={logo} tabText={tabText} />

        {/* Title */}
        <Title textValue={title} />

        {/* Render only after config is loaded */}
        {isConfigLoaded && (
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="hidden md:flex space-x-2">
              {/* Languages Button */}
              {enableLanguages && (
                <div className="relative group">
                  <button
                    className={`flex items-center justify-center w-10 h-10 dark:bg-[#414141] dark:hover:bg-[#2a2a2a] text-neutral-500 dark:text-neutral-200 rounded-lg shadow-md focus:outline-none
                                                    ${
                                                      inputEnabled
                                                        ? "bg-neutral-300 hover:bg-[#acabab]"
                                                        : "cursor-not-allowed bg-neutral-300 hover:bg-neutral-300 dark:hover:bg-[#414141]"
                                                    }
                                                    ${
                                                      !inputEnabled ||
                                                      showLanguageSelection
                                                        ? "cursor-not-allowed bg-neutral-300 hover:bg-neutral-300 dark:hover:bg-[#414141]"
                                                        : ""
                                                    }
                                                `}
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
                  className="z-50 absolute top-20 right-4 bg-white dark:bg-neutral-700 shadow-2xl rounded-lg p-2 flex flex-col space-y-2 overflow-auto max-h-96"
                  ref={languageDropdownRef}
                >
                  <div className="m-2 text-center dark:text-white">
                    {buttonLabels.availableLanguageTitles}
                  </div>
                  {availableLanguages.map(({ code, label, flag }) => (
                    <button
                      key={code}
                      className={`flex items-center w-full px-2 py-1 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-600 
                                                        ${
                                                          language === code
                                                            ? "bg-neutral-300 dark:bg-neutral-500"
                                                            : "bg-transparent"
                                                        }
                                                        rounded-full focus:outline-none`}
                      onClick={() => handleLanguageChange(code)}
                    >
                      <img src={flag} alt={label} className="w-6 h-6 mr-2" />
                      <span className="text-sm text-neutral-800 dark:text-white">
                        {label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
              {/* New Chat Button */}
              {enableNewChat && (
                <div className="relative group">
                  <button
                    className={`flex items-center justify-center w-10 h-10 dark:bg-[#414141] dark:hover:bg-[#2a2a2a] text-neutral-500 dark:text-neutral-200 rounded-lg shadow-md focus:outline-none
                                                    ${
                                                      inputEnabled
                                                        ? "bg-neutral-300 hover:bg-[#acabab]"
                                                        : "cursor-not-allowed hover:bg-neutral-300 dark:hover:bg-[#414141]"
                                                    }
                                                    ${
                                                      !inputEnabled ||
                                                      showLanguageSelection
                                                        ? "cursor-not-allowed bg-neutral-300 hover:bg-neutral-300 dark:hover:bg-[#414141]"
                                                        : "bg-neutral-300 hover:bg-[#acabab]"
                                                    }
                                                `}
                    onClick={createNewChat}
                    disabled={!inputEnabled || showLanguageSelection} // Disable when input is not enabled
                  >
                    <RiChatNewFill className="text-2xl" />
                  </button>
                </div>
              )}
              {/* Mode Toggle Button */}
              {enableDarkMode && (
                <div className="relative group">
                  <button
                    className="flex items-center justify-center w-10 h-10 bg-[#d0d0d0] dark:bg-[#414141] text-white rounded-full shadow-md hover:bg-[#acabab] dark:hover:bg-[#2a2a2a]"
                    onClick={toggleDarkMode}
                  >
                    {isDarkMode ? (
                      <FaSun className="text-yellow-500 w-5 h-5" />
                    ) : (
                      <FaMoon className="text-neutral-500 w-5 h-5" />
                    )}
                  </button>
                </div>
              )}
            </div>

            {
              /* Sidebar Button */
              (enableNewChat || enableDarkMode || enableLanguages) && (
                <button
                  onClick={handleToggleSidebar}
                  className={`md:hidden flex items-center justify-center w-10 h-10 bg-[#d0d0d0] dark:bg-[#414141] text-neutral-500 dark:text-neutral-200 
                                            ${
                                              showLanguageSelection
                                                ? "cursor-not-allowed opacity-50 pointer-events-none"
                                                : ""
                                            }
                                        rounded-lg shadow-md focus:outline-none`}
                  disabled={showLanguageSelection}
                >
                  <MdMenu className="text-2xl" />
                </button>
              )
            }
          </div>
        )}
      </div>
    </header>
  );
}

export default HeaderComponent;

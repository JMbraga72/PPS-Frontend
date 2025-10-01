import { RiChatNewFill } from "react-icons/ri";
import { RiLogoutCircleFill } from "react-icons/ri";
import { useMsal } from '@azure/msal-react';
import { FeatureStates } from "../../models/FeatureStates";
import { FaMoon, FaSun } from "react-icons/fa";
import { MdMenu } from "react-icons/md";
import { Language } from "../../models/Language";
import LanguagesButton from "./LanguagesButton";
import BlackLogo from '../logos/black-the-mutual-system-pilot.svg';
import WhiteLogo from '../logos/white-the-mutual-system-pilot.svg';
 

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
  const { instance } = useMsal();
  const createNewChat = () => {
    if (inputEnabled) {
      window.location.reload(); //Only allow reload if input is enabled
    }
  };
  const handleLogout = () => {
    instance.logoutRedirect();
  };
  const lightLogo = BlackLogo;
  const darkLogo = WhiteLogo;

  return (
    <header className="h-20 bg-white p-6 shadow-md dark:bg-neutral-900 md:h-24">
      <div className="flex w-full items-center justify-between gap-4">
        <div>
          <img
            src={darkMode ? darkLogo : lightLogo}
            alt="The Mutual System Logo"
            className="h-10 md:h-12"
          />
        </div>
        {/* Title */}
        <h1 className="absolute left-1/2 w-40 -translate-x-1/2 transform text-center text-sm font-semibold text-[var(--client-color)] dark:text-[var(--client-color-dark)] md:w-auto md:text-xl">
          {title}
        </h1>
        {/* Render only after config is loaded */}
        {isConfigLoaded && (
          <div className="flex flex-shrink-0 items-center gap-2">
            <div className="hidden space-x-2 md:flex">
              {/* Languages Button */}
              <LanguagesButton
                inputEnabled={inputEnabled}
                showLanguageSelection={showLanguageSelection}
                buttonLabels={buttonLabels}
                featureStates={featureStates}
                language={language}
                availableLanguages={availableLanguages}
                onLanguageChange={onLanguageChange}
              />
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
              {featureStates.enableDarkMode && (
                <div className="group relative">
                  <button
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d0d0d0] text-white shadow-md hover:bg-[#acabab] dark:bg-[#414141] dark:hover:bg-[#2a2a2a]"
                    onClick={handleLogout}
                  >
                    {darkMode ? (
                      <RiLogoutCircleFill className="h-7 w-7 text-yellow-500" />
                    ) : (
                      <RiLogoutCircleFill className="h-7 w-7 text-neutral-500" />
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

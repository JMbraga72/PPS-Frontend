import { FaLanguage } from "react-icons/fa";
import { FeatureStates } from "../../models/FeatureStates";
import { useRef, useState } from "react";
import { Language } from "../../models/Language";

interface LanguagesButtonProps {
  inputEnabled: boolean;
  showLanguageSelection: boolean;
  buttonLabels: any;
  featureStates: FeatureStates;
  language: string | null;
  availableLanguages: Language[];
  onLanguageChange: (code: string) => void;
}

const LanguagesButton = ({
  inputEnabled,
  showLanguageSelection,
  buttonLabels,
  featureStates,
  language,
  availableLanguages,
  onLanguageChange,
}: LanguagesButtonProps) => {
  const languageDropdownRef = useRef<HTMLDivElement>(null);

  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);

  return (
    <>
      {featureStates.enableLanguages && (
        <div className="group relative">
          <button
            className={`flex h-10 w-10 items-center justify-center rounded-lg text-neutral-500 shadow-md focus:outline-none dark:bg-[#414141] dark:text-neutral-200 dark:hover:bg-[#2a2a2a] ${!inputEnabled ? "bg-neutral-300 hover:bg-[#acabab]" : "cursor-not-allowed bg-neutral-300 hover:bg-neutral-300 dark:hover:bg-[#414141]"} ${!inputEnabled || showLanguageSelection ? "cursor-not-allowed bg-neutral-300 hover:bg-neutral-300 dark:hover:bg-[#414141]" : ""} `}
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
    </>
  );
};

export default LanguagesButton;

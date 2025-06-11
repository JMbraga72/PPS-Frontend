import { FaLanguage } from "react-icons/fa";

interface AppLanguagesProps {
  inputEnabled: boolean;
  showLanguageSelection: boolean;
  onLanguageButtonSelected: () => void;
}

function AppLanguages({
  inputEnabled,
  showLanguageSelection,
  onLanguageButtonSelected,
}: AppLanguagesProps) {
  const prop1 = inputEnabled
    ? "bg-neutral-300 hover:bg-[#acabab]"
    : "cursor-not-allowed bg-neutral-300 hover:bg-neutral-300 dark:hover:bg-[#414141]";

  const prop2 =
    !inputEnabled || showLanguageSelection
      ? "cursor-not-allowed bg-neutral-300 hover:bg-neutral-300 dark:hover:bg-[#414141]"
      : "";

  const classNames = `flex 
    items-center 
    justify-center 
    w-10 
    h-10 
    dark:bg-[#414141]
    dark:hover:bg-[#2a2a2a] 
    text-neutral-500
    dark:text-neutral-200 
    rounded-lg shadow-md 
    focus:outline-none
    ${prop1}
    ${prop2}`;

  return (
    <div className="relative group">
      <button
        className={classNames}
        onClick={onLanguageButtonSelected}
        disabled={!inputEnabled || showLanguageSelection} // Disable when input is not enabled
      >
        <FaLanguage className="text-2xl" />
      </button>
    </div>
  );
}

export default AppLanguages;

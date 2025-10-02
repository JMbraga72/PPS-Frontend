import { useMsal } from "@azure/msal-react";
import { useState, useEffect, useRef } from "react";
import { RiLogoutCircleFill } from "react-icons/ri";
import { FaSun, FaMoon } from "react-icons/fa";
import { RiChatNewFill } from "react-icons/ri";
import {
  PluginMeta,
  PluginRequest,
  PluginKeys,
} from "../models/requests/PluginApi";
import axios from "axios";
import ChatComponent from "./ChatComponent";
import FilesProcessing from "./FilesProcessing";
import { fetchAndUpdateCSSVariables } from "./cssUtils";
import AppHeader from "./header/AppHeader";
import { FeatureStates } from "../models/FeatureStates";
import { Language } from "../models/Language";
import { BACKEND_URL } from "../constants";

function AssistenteVirtual({ userEmail = "", token = "" }: { userEmail?: string; token?: string }) {
  const { instance } = useMsal();
  const [inputEnable, setInputEnable] = useState<boolean>(true);
  const [pluginRequestData, setPluginRequest] = useState<PluginRequest | null>(
    null
  );
  const [activedPlugin, setActivedPlugin] = useState<PluginMeta | null>(null);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const savedMode = localStorage.getItem("darkMode");
    return savedMode ? JSON.parse(savedMode).status : false;
  });
  const [showSidebar, setShowSidebar] = useState<boolean>(false); //Chat Component
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // FilesProcessing

  const [language, setLanguage] = useState<string | null>(null); // No default language
  const [showLanguageSelection, setShowLanguageSelection] =
    useState<boolean>(true); // Start with language selection
  const [title, setTitle] = useState<string>("");
  const [tabText, setTabText] = useState<string>("");
  const [pluginsTitle, setPluginsTitle] = useState<string>("");
  const [logo, setLogo] = useState<string>("");
  const [availableLanguages, setAvailableLanguages] = useState<Language[]>([]); // Dynamic languages
  const [isConfigLoaded, setIsConfigLoaded] = useState<boolean>(false); // Track config load state
  const [buttonLabels, setButtonLabels] = useState({
    newChatButton: "New Chat",
    lightModeButton: "Light Mode",
    darkModeButton: "Dark Mode",
    availableLanguagesTitle: "Available Languages",
    logoutButton: "Logout",
  });
  const [pluginType, setPluginType] = useState<string>("");
  const [pluginKeys, setPluginKeys] = useState<PluginKeys | null>(null);
  const [featuresStates, setFeaturesStates] = useState<FeatureStates>({
    enableFiles: false,
    enableImages: false,
    enableNewChat: true, // default values
    enableDarkMode: true,
    enableLanguages: true,
    pluginsTitleOption: true,
    enableExpiredNotification: true,
    enableExpiredPopup: true,
    enableEndedNotification: true,
    enableEndedPopup: true,
    enableFeedback: true,
    displayAgents: true,
    enableAudio: true,
  });
  const [isUnauthorized, setIsUnauthorized] = useState(false);
  const [apiResponse500, setApiResponse500] = useState(false);

  const sidebarRef = useRef<HTMLDivElement>(null);

  // Reload da página para criar novo chata
  const createNewChat = async () => {
    if (inputEnable) {
      window.location.reload(); //Only allow reload if input is enabled
    }
  };

  // Switch entre dark mode e light mode
  const toggleDarkMode = () => {
    setDarkMode((prevMode) => !prevMode);
  };
  // Display da sidebar
  const handleToggleSidebar = () => setShowSidebar(!showSidebar);

  // Atualizar linguagem selecionada nos botões (dropdown e sidebar)
  const handleLanguageChange = (lang: string) => {
    setLanguage((prevLanguage) => {
      if (lang !== prevLanguage) {
        localStorage.setItem("language", lang); // Save selected language to localStorage
        return lang; // Update language state
      }
      return prevLanguage; // No change if the same language is selected
    });
  };

  // Atualizar linguagem selecionada na seleção de línguas (pop-up inicial)
  const handleLanguageSelect = (lang: string) => {
    setLanguage(lang); // Set selected language
    localStorage.setItem("language", lang); // Save language to localStorage
    setShowLanguageSelection(false); // Hide language selection after choosing
  };

  // Fetch dos plugins
  const fetchPlugins = async () => {
    const formData = new FormData();

    formData.append("setup_api_config_id", "100");
    formData.append("setup_api_config_key", "setup-api-conversationalAI-test");
    formData.append("user_email", userEmail);
    try {
      const response = await axios.post(
        `${BACKEND_URL}/setup_api`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      var plugins = response.data;

      setPluginRequest(response.data);

      if (plugins?.NumberOfPlugins === 1) {
        setActivedPlugin(plugins.PluginList[0]);
        setInputEnable(true);
        setPluginType(plugins.PluginList[0].PluginType);
        setPluginKeys(plugins.PluginList[0].PluginKeys);
      }
    } catch (error) {
      const axiosError = error as import('axios').AxiosError;
      if (axiosError.response && axiosError.response.status === 401) {
        setIsUnauthorized(true);
      }
      if (axiosError.response && axiosError.response.status === 500) {
        setApiResponse500(true);
      }
      console.error("Failed to fetch plugins:", error);
    }
  };

  // Fetch dos plugins
  useEffect(() => {
    if (!activedPlugin) {
      fetchPlugins();
    }
  }, []);

  // Update dos valores configuráveis no ficheiro json
  useEffect(() => {
    const updateAppConfig = async () => {
      try {
        const response = await fetch("/client.config.json");
        const data = await response.json();

        // Set general configuration
        if (data.enableFeatures) {
          setFeaturesStates({
            ...data.enableFeatures,
          });
        }
        setInputEnable(data.inputEnable ?? true);
        setLogo(data.logo);
        if (data.languages) {
          setAvailableLanguages(data.languages);
        }
        // Handle browser language setting
        if (
          data.enableFeatures.preferenceLanguage &&
          !data.enableFeatures.browserLanguage
        ) {
          setShowLanguageSelection(false);
          setLanguage(data.preferedLanguage);
        } else if (
          data.enableFeatures.browserLanguage &&
          !data.enableFeatures.preferenceLanguage
        ) {
          const browserLang = navigator.language.split("-")[0]; // Get browser language
          const matchedLanguage = data.languages?.find(
            (lang: any) => lang.code === browserLang
          );
          // Use browser language if match found
          if (matchedLanguage) {
            setLanguage(matchedLanguage.code);
            setShowLanguageSelection(false); // Skip language selection screen
          } else {
            setShowLanguageSelection(true); // Show language selection if no match found
          }
        } else {
          const savedLanguage = localStorage.getItem("language");
          if (savedLanguage) {
            setLanguage(savedLanguage); // Use saved language from localStorage
          } else {
            setShowLanguageSelection(true); // Show selection if no language is saved
          }
        }
      } catch (error) {
        console.error("Error fetching client configuration:", error);
      } finally {
        setIsConfigLoaded(true); // Mark configuration as loaded
      }
    };
    updateAppConfig();
  }, []);

  // Update dos valores configuráveis no ficheiro json
  useEffect(() => {
    const updatedAppConfig = async () => {
      try {
        const response = await fetch("/client.config.json");
        const data = await response.json();
        // Set the language-specific configuration
        if (language) {
          await fetchAndUpdateCSSVariables("/client.config.json", language);
          setTitle(data.title || "Title");
          setTabText(data.tabText || "Logo");
          setPluginsTitle(data.pluginsTitle || "Plugins");
          setButtonLabels({
            newChatButton:
              data.newChatButton[language] || data.newChatButton["en"],
            darkModeButton:
              data.darkModeButton[language] || data.darkModeButton["en"],
            lightModeButton:
              data.lightModeButton[language] || data.lightModeButton["en"],
            logoutButton: 
              data.logoutButton[language] || data.logoutButton["en"],
            availableLanguagesTitle:
              data.availableLanguagesTitle[language] ||
              data.availableLanguagesTitle["en"],
          });
        }
      } catch (error) {
        console.error("Error fetching client configuration:", error);
      } finally {
        setIsConfigLoaded(true); // Mark configuration as loaded
      }
    };
    updatedAppConfig();
  }, [language]);

  // Alternar entre dark mode e light mode
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify({ status: darkMode }));
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Fechar sidebar quando há um click fora da área
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        setShowSidebar(false);
      }
    };
    if (showSidebar) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showSidebar]);

  if (isUnauthorized) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-neutral-100 dark:bg-neutral-900">
        <div className="rounded-lg bg-white p-8 shadow-lg dark:bg-neutral-800 flex flex-col items-center">
          <h1 className="mb-6 text-3xl font-bold text-gray-400 dark:text-gray-200">
            Access Denied
          </h1>
          <p className="mb-4 text-lg text-gray-600 dark:text-gray-300">
            Your session has expired. Please log in again to continue.
          </p>
          <button
            className="mt-4 rounded-lg bg-gray-500 px-6 py-2 text-lg text-white hover:bg-gray-600 dark:bg-gray-600 dark:text-white dark:hover:bg-gray-700"
            onClick={() => instance.logoutRedirect()}
          >
            Login
          </button>
        </div>
      </div>
    );
  }
  if (apiResponse500) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-neutral-100 dark:bg-neutral-900">
        <div className="rounded-lg bg-white p-8 shadow-lg dark:bg-neutral-800 flex flex-col items-center">
          <h1 className="mb-6 text-3xl font-bold text-gray-400 dark:text-gray-200">
            Server Error
          </h1>
          <h2 className="mb-6 text-3xl text-gray-300 dark:text-gray-200">
            An unexpected error occurred
          </h2>
          <p className="mb-4 text-lg text-gray-600 dark:text-gray-300 text-center">
            Please refresh the page or try again later.<br />
            If the problem persists, please contact your IT department.
          </p>
          <button
            className="mt-4 rounded-lg bg-gray-500 px-6 py-2 text-lg text-white hover:bg-gray-600 dark:bg-gray-600 dark:text-white dark:hover:bg-gray-700"
            onClick={() => instance.logoutRedirect()}
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`dark:bg-neutral-950" flex flex-col bg-[#F5F4ED] dark:bg-neutral-900`}
    >
      <AppHeader
        title={title}
        darkMode={darkMode}
        inputEnabled={inputEnable}
        featureStates={featuresStates}
        showLanguageSelection={showLanguageSelection}
        buttonLabels={buttonLabels}
        isConfigLoaded={isConfigLoaded}
        availableLanguages={availableLanguages}
        language={language}
        onToggleDarkMode={toggleDarkMode}
        onLanguageChange={handleLanguageChange}
        onToggleSidebar={handleToggleSidebar}
      />

      {/* Language Selection and Chat Box */}
      {isConfigLoaded && showLanguageSelection ? (
        <div className="flex h-[calc(100vh-5rem)] flex-grow flex-col items-center justify-center border-2 border-neutral-400 p-4 dark:border-neutral-600 dark:bg-neutral-900 md:h-[calc(100vh-6rem)]">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-white md:text-xl">
            Welcome to our chat
          </h2>
          <h2 className="mb-8 text-lg font-semibold text-neutral-900 dark:text-white md:text-xl">
            Choose your language to start
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {availableLanguages.map(({ code, label, flag }) => (
              <button
                key={code}
                onClick={() => handleLanguageSelect(code)}
                className={`flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-lg hover:bg-neutral-300 dark:bg-neutral-800 dark:hover:bg-neutral-700 md:h-16 md:w-16`}
              >
                <img
                  src={flag}
                  alt={label}
                  className="h-10 w-10 md:h-12 md:w-12"
                />
                <span className="sr-only">{label}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        activedPlugin === null && (
          <div className="flex h-[calc(100vh-5rem)] flex-grow flex-col items-center justify-center border-2 border-neutral-400 p-4 dark:border-neutral-600 dark:bg-neutral-900 md:h-[calc(100vh-6rem)] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#d0d0d0] [&::-webkit-scrollbar-thumb]:hover:bg-[#acabab] dark:[&::-webkit-scrollbar-thumb]:bg-[#414141] dark:[&::-webkit-scrollbar-thumb]:hover:bg-[#2a2a2a] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#d0d0d0]/20 dark:[&::-webkit-scrollbar-track]:bg-[#414141]/20 [&::-webkit-scrollbar]:w-2">
            {featuresStates.pluginsTitleOption && (
              <h1 className="mb-6 text-center text-2xl font-bold text-neutral-800 dark:text-neutral-200">
                {pluginsTitle}
              </h1>
            )}
            {/* Display dos plugins */}
            {activedPlugin === null &&
              (pluginRequestData?.NumberOfPlugins ?? 0) > 1 && (
                <div className="flex w-full flex-col items-center justify-center gap-4 md:flex-row">
                  {pluginRequestData?.PluginList.map((plugin, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setActivedPlugin(plugin);
                        setInputEnable(true);
                        setPluginType(plugin.PluginType);
                        setPluginKeys(plugin.PluginKeys);
                      }}
                      className="h-[70px] w-[calc(50%)] max-w-[300px] flex-shrink-0 rounded-lg border border-[var(--client-color)] p-4 text-center text-sm text-[var(--client-color)] dark:border-[var(--client-color-dark)] dark:text-[var(--client-color-dark)] md:h-[100px] md:w-[calc(30%)] md:text-lg"
                    >
                      {plugin.PluginTitle}
                    </button>
                  ))}
                </div>
              )}
          </div>
        )
      )}

      {pluginType === "files" && (
        <div
          className={`flex h-[calc(100vh-5rem)] flex-grow items-center justify-center p-4 md:h-[calc(100vh-6rem)] ${!isSidebarOpen ? "" : "w-full"} `}
        >
          <div
            className={`flex h-full w-full ${isSidebarOpen ? "justify-start" : "justify-center"} `}
          >
            <div
              className={`top-0 flex-grow overflow-hidden bg-white text-center shadow-lg dark:bg-neutral-800 ${isSidebarOpen ? "w-full" : "max-w-4xl"} `}
            >
              <FilesProcessing
                activedPlugin={activedPlugin}
                setActivedPlugin={setActivedPlugin}
                isSidebarOpen={isSidebarOpen}
                setIsSidebarOpen={setIsSidebarOpen}
                selectedLanguage={language || "en"}
              />
            </div>
          </div>
        </div>
      )}

      {pluginType === "chatbot" && activedPlugin && (
        <div
          className={`flex h-[calc(100vh-5rem)] flex-grow items-center justify-center p-4 md:h-[calc(100vh-6rem)]`}
        >
          <div
            className={`flex h-full w-full bg-[#F5F4ED] dark:bg-neutral-900 ${showSidebar ? "justify-start" : "justify-center"} `}
          >
            <div
              className={`flex h-full w-full max-w-4xl flex-col bg-white text-center shadow-lg dark:bg-neutral-900 ${showSidebar ? "w-[calc(100vw-12rem)]" : "w-full max-w-4xl"} `}
            >
              {pluginKeys && (
                <ChatComponent
                  activedPlugin={activedPlugin}
                  setActivedPlugin={setActivedPlugin}
                  pluginKeys={pluginKeys}
                  setPluginKeys={setPluginKeys}
                  inputEnable={inputEnable}
                  setInputEnable={setInputEnable}
                  selectedLanguage={language || "en"}
                  darkMode={darkMode}
                  token={token}
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Sidebar */}
      {showSidebar && (
        <div className="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden" />
      )}
      <div
        ref={sidebarRef}
        className={`fixed right-0 top-20 z-50 h-screen w-52 transform bg-white shadow-lg transition-transform duration-300 dark:bg-neutral-800 md:hidden ${
          showSidebar ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col space-y-4 p-4">
          {/* New Chat Button */}
          {featuresStates.enableNewChat && (
            <button
              className={`flex h-16 w-full items-center space-x-2 px-4 py-2 ${
                inputEnable
                  ? "bg-[#d0d0d0] hover:bg-[#acabab]"
                  : "cursor-not-allowed bg-neutral-300"
              } rounded-lg text-neutral-500 shadow-md focus:outline-none dark:bg-[#414141] dark:text-neutral-200 dark:hover:bg-[#2a2a2a]`}
              onClick={createNewChat}
              disabled={!inputEnable} // Disable when input is not enabled
            >
              <RiChatNewFill className="h-8 w-8" />
              <span>{buttonLabels.newChatButton}</span>
            </button>
          )}
          {/* Mode Toggle Button */}
          {featuresStates.enableDarkMode && (
            <button
              className="flex h-16 w-full items-center space-x-2 rounded-lg bg-[#d0d0d0] px-4 py-2 text-neutral-500 shadow-md hover:bg-[#acabab] dark:bg-[#414141] dark:text-neutral-200 dark:hover:bg-[#2a2a2a]"
              onClick={toggleDarkMode}
            >
              {darkMode ? (
                <FaSun className="h-6 w-6 text-yellow-500" />
              ) : (
                <FaMoon className="h-6 w-6 text-neutral-500" />
              )}
              <span>
                {darkMode
                  ? buttonLabels.lightModeButton
                  : buttonLabels.darkModeButton}
              </span>
            </button>
          )}
          {featuresStates.enableDarkMode && (
            <button
              className="flex h-16 w-full items-center space-x-2 rounded-lg bg-[#d0d0d0] px-4 py-2 text-neutral-500 shadow-md hover:bg-[#acabab] dark:bg-[#414141] dark:text-neutral-200 dark:hover:bg-[#2a2a2a]"
              onClick={() => instance.logoutRedirect()}
            >
              {darkMode ? (
                <RiLogoutCircleFill className="h-7 w-7 text-yellow-500" />
              ) : (
                <RiLogoutCircleFill className="h-7 w-7 text-neutral-500" />
              )}
              <span>
                {darkMode
                  ? buttonLabels.logoutButton
                  : buttonLabels.logoutButton}
              </span>
            </button>
          )}
        </div>
        {/* Language Buttons */}
        {featuresStates.enableLanguages && (
          <div className="m-4 mt-1 border-t-2 border-gray-400">
            <div className="m-3 text-center dark:text-white">
              {buttonLabels.availableLanguagesTitle}
            </div>
            <div
              className="left-4 flex flex-wrap items-center gap-3 overflow-y-auto p-2"
              style={{ width: "100%", maxHeight: "calc(100vh - 320px)" }}
            >
              {availableLanguages.map(({ code, label, flag }) => (
                <button
                  key={code}
                  className={`flex h-11 w-11 items-center justify-center rounded-full focus:outline-none ${language === code ? "bg-neutral-500 dark:bg-neutral-300" : "bg-none text-neutral-500"} `}
                  onClick={() => handleLanguageChange(code)}
                  disabled={!inputEnable}
                >
                  <img
                    src={flag}
                    alt={label}
                    className="h-9 w-9 rounded-full bg-neutral-600"
                  />
                  <span className="sr-only">{label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AssistenteVirtual;

import { useState, useEffect, useRef } from "react";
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
import { Language } from "../models/Language";
import { LocalStorageItems } from "../models/LocalStorageItems";
import FeatureStates from "../models/FeatureStates";
import ButtonLabels from "../models/ButtonLabels";
import HeaderComponent from "./header/HeaderComponent";

interface AssistenteVirtualProps {
  clientConfigData: any;
}

function AssistenteVirtual({ clientConfigData }: AssistenteVirtualProps) {
  const logo = clientConfigData.logo;
  const availableLanguages: Language[] = clientConfigData.languages ?? [];

  const [inputEnable, setInputEnable] = useState<boolean>(
    clientConfigData.inputEnable
  );

  const [pluginRequestData, setPluginRequest] = useState<PluginRequest | null>(
    null
  );
  const [activedPlugin, setActivedPlugin] = useState<PluginMeta | null>(null);
  const [setupApi, setSetupApi] = useState<string>("");
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const savedMode = localStorage.getItem(LocalStorageItems.DARK_MODE);
    return savedMode ? JSON.parse(savedMode).status : false;
  });
  const [showSidebar, setShowSidebar] = useState<boolean>(false); //Chat Component
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // FilesProcessing
  const [showLanguageDropdown, setShowLanguageDropdown] =
    useState<boolean>(false);
  const [language, setLanguage] = useState<string>(""); // No default language
  const [showLanguageSelection, setShowLanguageSelection] =
    useState<boolean>(true); // Start with language selection
  const [title, setTitle] = useState<string>("");
  const [tabText, setTabText] = useState<string>("");
  const [pluginsTitle, setPluginsTitle] = useState<string>("");

  const [isConfigLoaded, setIsConfigLoaded] = useState<boolean>(false); // Track config load state

  const [buttonLabels, setButtonLabels] = useState<ButtonLabels>({
    newChat: "New Chat",
    lightMode: "Light Mode",
    darkMode: "Dark Mode",
    availableLanguageTitles: "Available Languages",
  });

  const [pluginType, setPluginType] = useState<string>("");
  const [pluginKeys, setPluginKeys] = useState<PluginKeys | null>(null);

  const [featuresStates, setFeaturesStates] = useState<FeatureStates>({
    enableNewChat: true, // default values
    enableDarkMode: true,
    enableLanguages: true,
    pluginsTitleOption: true,
  });

  const sidebarRef = useRef<HTMLDivElement>(null);

  // Reload da página para criar novo chat
  const createNewChat = () => {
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
        localStorage.setItem(LocalStorageItems.LANGUAGE, lang); // Save selected language to localStorage
        return lang; // Update language state
      }

      return prevLanguage; // No change if the same language is selected
    });

    setShowLanguageDropdown(false); // Close dropdown after selection
  };

  // Atualizar linguagem selecionada na seleção de línguas (pop-up inicial)
  const handleLanguageSelect = (lang: string) => {
    setLanguage(lang); // Set selected language
    localStorage.setItem(LocalStorageItems.LANGUAGE, lang); // Save language to localStorage
    setShowLanguageSelection(false); // Hide language selection after choosing
  };

  // Fetch dos plugins
  const fetchPlugins = async () => {
    try {
      const response = await axios.get(setupApi, {
        headers: {
          mode: "no-cors",
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      });
      const plugins = response.data;
      console.log("Plugins", response);
      console.log(setupApi);
      setPluginRequest(response.data);

      if (plugins?.NumberOfPlugins === 1) {
        setActivedPlugin(plugins.PluginList[0]);
        console.log(plugins.PluginList[0]); // new for seeing what the plugin contains
        setInputEnable(true);
        plugins.PluginList[0].PluginType = "chatbot";
        setPluginType(plugins.PluginList[0].PluginType);
        setPluginKeys(plugins.PluginList[0].PluginKeys);
      }
    } catch (error) {
      console.error("Failed to fetch plugins:", error);
    }
  };

  // Fetch dos plugins
  useEffect(() => {
    if (!activedPlugin) {
      fetchPlugins();
    }
  }, [setupApi]);

  // Update dos valores configuráveis no ficheiro json
  useEffect(() => {
    const updateAppConfig = async () => {
      try {
        const { setupApi, enableFeatures, languages, preferedLanguage } =
          clientConfigData;

        // Set general configuration
        if (clientConfigData.enableFeatures) {
          setFeaturesStates({
            enableNewChat: enableFeatures.enableNewChat ?? true,
            enableDarkMode: enableFeatures.enableDarkMode ?? true,
            enableLanguages: enableFeatures.enableLanguages ?? true,
            pluginsTitleOption: enableFeatures.pluginsTitleOption ?? true,
          });
        }

        setSetupApi(setupApi || "");

        // Handle browser language setting
        if (
          enableFeatures.preferenceLanguage &&
          !enableFeatures.browserLanguage
        ) {
          setShowLanguageSelection(false);
          setLanguage(preferedLanguage);
        } else if (
          enableFeatures.browserLanguage &&
          !enableFeatures.preferenceLanguage
        ) {
          const browserLang = navigator.language.split("-")[0]; // Get browser language
          const matchedLanguage = languages?.find(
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
          const savedLanguage = localStorage.getItem(
            LocalStorageItems.LANGUAGE
          );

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
      const {
        title,
        tabText,
        pluginsTitle,
        lightModeButton,
        darkModeButton,
        newChatButton,
        availableLanguagesTitle,
      } = clientConfigData;

      try {
        // Set the language-specific configuration
        if (language) {
          await fetchAndUpdateCSSVariables("/client.config.json", language);
          setTitle(title || "Title");
          setTabText(tabText || "Logo");
          setPluginsTitle(pluginsTitle || "Plugins");
          setButtonLabels({
            newChat: newChatButton[language] || newChatButton["en"],
            darkMode: darkModeButton[language] || darkModeButton["en"],
            lightMode: lightModeButton[language] || lightModeButton["en"],
            availableLanguageTitles:
              availableLanguagesTitle[language] ||
              availableLanguagesTitle["en"],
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
    localStorage.setItem(
      LocalStorageItems.DARK_MODE,
      JSON.stringify({ status: darkMode })
    );

    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem(LocalStorageItems.THEME, "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem(LocalStorageItems.THEME, "light");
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

  return (
    <div className="flex flex-col bg-neutral-100 dark:bg-neutral-950">
      {/* Header */}
      <HeaderComponent
        logo={logo}
        tabText={tabText}
        title={title}
        isConfigLoaded={isConfigLoaded}
        featureStates={featuresStates}
        inputEnabled={inputEnable}
        showLanguageSelection={showLanguageSelection}
        showLanguageDropdown={showLanguageDropdown}
        setShowLanguageDropdown={setShowLanguageDropdown}
        buttonLabels={buttonLabels}
        availableLanguages={availableLanguages}
        language={language}
        handleLanguageChange={handleLanguageChange}
        createNewChat={createNewChat}
        toggleDarkMode={toggleDarkMode}
        isDarkMode={darkMode}
        handleToggleSidebar={handleToggleSidebar}
      />

      {/* Language Selection and Chat Box */}
      {isConfigLoaded && showLanguageSelection ? (
        <div
          className="flex-grow h-[calc(100vh-5rem)] md:h-[calc(100vh-6rem)] p-4 flex flex-col items-center justify-center border-2
					bg-neutral-100 dark:bg-neutral-900 border-neutral-400 dark:border-neutral-600"
        >
          <h2 className="text-lg md:text-xl font-semibold text-neutral-900 dark:text-white">
            Welcome to our chat
          </h2>
          <h2 className="text-lg md:text-xl font-semibold mb-8 text-neutral-900 dark:text-white">
            Choose your language to start
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {availableLanguages.map(({ code, label, flag }) => (
              <button
                key={code}
                onClick={() => handleLanguageSelect(code)}
                className={`flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-white dark:bg-neutral-800 rounded-full shadow-lg hover:bg-neutral-300 dark:hover:bg-neutral-700`}
              >
                <img
                  src={flag}
                  alt={label}
                  className="w-10 h-10 md:w-12 md:h-12"
                />
                <span className="sr-only">{label}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        activedPlugin === null && (
          <div
            className="flex-grow h-[calc(100vh-5rem)] md:h-[calc(100vh-6rem)] p-4 flex flex-col items-center justify-center border-2
					bg-neutral-100 dark:bg-neutral-900 border-neutral-400 dark:border-neutral-600
					[&::-webkit-scrollbar]:w-2
					[&::-webkit-scrollbar-track]:rounded-full
					[&::-webkit-scrollbar-track]:bg-[#d0d0d0]/20
					dark:[&::-webkit-scrollbar-track]:bg-[#414141]/20
					[&::-webkit-scrollbar-thumb]:rounded-full
					[&::-webkit-scrollbar-thumb]:bg-[#d0d0d0]
					dark:[&::-webkit-scrollbar-thumb]:bg-[#414141]
					[&::-webkit-scrollbar-thumb]:hover:bg-[#acabab]
					dark:[&::-webkit-scrollbar-thumb]:hover:bg-[#2a2a2a]"
          >
            {featuresStates.pluginsTitleOption && (
              <h1 className="text-center mb-6 text-2xl font-bold text-neutral-800 dark:text-neutral-200">
                {pluginsTitle}
              </h1>
            )}
            {/* Display dos plugins */}
            {activedPlugin === null &&
              (pluginRequestData?.NumberOfPlugins ?? 0) > 1 && (
                <div className="flex flex-col md:flex-row gap-4 justify-center items-center w-full">
                  {pluginRequestData?.PluginList.map((plugin, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setActivedPlugin(plugin);
                        setInputEnable(true);
                        setPluginType(plugin.PluginType);
                      }}
                      className="border border-[var(--client-color)] text-[var(--client-color)] dark:border-[var(--client-color-dark)] dark:text-[var(--client-color-dark)] 
									rounded-lg p-4 text-sm md:text-lg text-center w-[calc(50%)] md:w-[calc(30%)] max-w-[300px] h-[70px] md:h-[100px] flex-shrink-0"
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
          className={`flex-grow h-[calc(100vh-5rem)] md:h-[calc(100vh-6rem)] p-4 flex items-center justify-center 
					${!isSidebarOpen ? "" : "w-full"}
					`}
        >
          <div
            className={`flex w-full h-full
						${isSidebarOpen ? "justify-start" : "justify-center"}
						`}
          >
            <div
              className={`bg-white dark:bg-neutral-800 shadow-lg text-center flex-grow top-0 overflow-hidden 
							${isSidebarOpen ? "w-full" : "max-w-4xl"}
							`}
            >
              <FilesProcessing
                activedPlugin={activedPlugin}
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
          className={`flex-grow h-[calc(100vh-5rem)] md:h-[calc(100vh-6rem)] p-4 flex items-center justify-center 
					${!showSidebar}
					`}
        >
          <div
            className={`flex w-full h-full 
						${showSidebar ? "justify-start" : "justify-center"}
						`}
          >
            <div
              className={`bg-white dark:bg-black shadow-lg w-full max-w-4xl text-center h-full flex flex-col
							${showSidebar ? "w-[calc(100vw-12rem)]" : "max-w-4xl w-full"}
							`}
            >
              <ChatComponent
                activedPlugin={activedPlugin}
                setActivedPlugin={setActivedPlugin}
                pluginKeys={pluginKeys}
                setPluginKeys={setPluginKeys}
                inputEnable={inputEnable}
                setInputEnable={setInputEnable}
                selectedLanguage={language || "en"}
              />
            </div>
          </div>
        </div>
      )}

      {/* Sidebar */}
      {showSidebar && (
        <div className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40" />
      )}
      <div
        ref={sidebarRef}
        className={`md:hidden fixed right-0 top-20 h-screen w-52 bg-white dark:bg-neutral-800 shadow-lg transform transition-transform duration-300 z-50 ${
          showSidebar ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 flex flex-col space-y-4">
          {/* New Chat Button */}
          {featuresStates.enableNewChat && (
            <button
              className={`flex items-center space-x-2 w-full h-16 px-4 py-2 ${
                inputEnable
                  ? "bg-[#d0d0d0] hover:bg-[#acabab]"
                  : "bg-neutral-300 cursor-not-allowed"
              } dark:bg-[#414141] text-neutral-500 dark:text-neutral-200 dark:hover:bg-[#2a2a2a] rounded-lg shadow-md focus:outline-none`}
              onClick={createNewChat}
              disabled={!inputEnable} // Disable when input is not enabled
            >
              <RiChatNewFill className="w-8 h-8" />
              <span>{buttonLabels.newChat}</span>
            </button>
          )}
          {/* Mode Toggle Button */}
          {featuresStates.enableDarkMode && (
            <button
              className="flex items-center space-x-2 w-full h-16 px-4 py-2 bg-[#d0d0d0] dark:bg-[#414141] text-neutral-500 dark:text-neutral-200 hover:bg-[#acabab] dark:hover:bg-[#2a2a2a] rounded-lg shadow-md"
              onClick={toggleDarkMode}
            >
              {darkMode ? (
                <FaSun className="text-yellow-500 w-6 h-6" />
              ) : (
                <FaMoon className="text-neutral-500 w-6 h-6" />
              )}
              <span>
                {darkMode ? buttonLabels.lightMode : buttonLabels.darkMode}
              </span>
            </button>
          )}
        </div>
        {/* Language Buttons */}
        {featuresStates.enableLanguages && (
          <div className="border-t-2 border-gray-400 m-4 mt-1">
            <div className="text-center dark:text-white m-3">
              {buttonLabels.availableLanguageTitles}
            </div>
            <div
              className="left-4 items-center flex flex-wrap gap-3 p-2 overflow-y-auto"
              style={{ width: "100%", maxHeight: "calc(100vh - 320px)" }}
            >
              {availableLanguages.map(({ code, label, flag }) => (
                <button
                  key={code}
                  className={`flex items-center justify-center w-11 h-11 rounded-full focus:outline-none
										${
                      language === code
                        ? "bg-neutral-500 dark:bg-neutral-300"
                        : "bg-none text-neutral-500"
                    }
									`}
                  onClick={() => handleLanguageChange(code)}
                  disabled={!inputEnable}
                >
                  <img
                    src={flag}
                    alt={label}
                    className="w-9 h-9 rounded-full bg-neutral-600"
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

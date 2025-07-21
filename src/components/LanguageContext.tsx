import React, { createContext, useState, useEffect, useContext } from "react";

type LanguageContextType = {
    language: string;
    setLanguage: (lang: string) => void;
    languageData: Record<string, any>;
    speechKey: string;
    speechEndpoint: string;
    voices: Record<string, string>;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguage] = useState(localStorage.getItem("language") || "en");
    const [languageData, setLanguageData] = useState<Record<string, any>>({});
    const [speechKey, setSpeechKey] = useState<string>("");
    const [speechEndpoint, setSpeechEndpoint] = useState<string>("");
    const [voices, setVoices] = useState<Record<string, string>>({});

    useEffect(() => {
        const fetchLanguageData = async () => {
            try {
                const response = await fetch("/client.config.json");
                const data = await response.json();
                setLanguageData(data);
                setSpeechKey(data.speechKey || "");
                setSpeechEndpoint(data.speechEndpoint || "");
                setVoices(data.voices || {}); // Load voices dynamically
            } catch (error) {
                console.error("Failed to fetch language data:", error);
            }
        };
        fetchLanguageData();
    }, []);

    useEffect(() => {
        localStorage.setItem("language", language);
    }, [language]);

    return (
        <LanguageContext.Provider value={{ language, setLanguage, languageData, speechKey, speechEndpoint, voices }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguageContext = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error("useLanguageContext must be used within a LanguageProvider");
    }
    return context;
};

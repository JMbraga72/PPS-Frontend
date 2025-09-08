import { useEffect } from "react";
import AssistenteVirtual from "./components/AssistenteVirtual";
import { LanguageProvider } from "./components/LanguageContext";

function App() {
  useEffect(() => {
    console.log("App version: 1.0.2");

    const fetchApiData = async () => {
      try {
        const response = await fetch("/client.config.json");
        const config = await response.json();

        if (config.title) {
          document.title = config.tabText; // Set the document title
        }
      } catch (error) {
        console.error("Failed to get client config:", error);
      }
    };

    fetchApiData();
  }, []);

  return (
    <LanguageProvider>
      <AssistenteVirtual />
    </LanguageProvider>
  );
}

export default App;

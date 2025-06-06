import { useEffect, useState } from "react";
import AssistenteVirtual from "./components/AssistenteVirtual";
import { LanguageProvider } from "./components/LanguageContext";

function App() {
  const [data, setData] = useState<any>({});

  useEffect(() => {
    // Fetch the title from client.config.json
    const fetchConfig = async () => {
      try {
        const response = await fetch("/client.config.json");
        const configData = await response.json();

        setData(configData);

        if (configData.title) {
          document.title = configData.tabText; // Set the document title
        }
      } catch (error) {
        console.error("Error fetching config file:", error);
      }
    };

    fetchConfig();
  }, []);

  return (
    <LanguageProvider>
      {Object.keys(data).length > 0 && (
        <AssistenteVirtual clientConfigData={data} />
      )}
    </LanguageProvider>
  );
}

export default App;

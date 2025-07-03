import { useEffect } from "react";
import AssistenteVirtual from "./components/AssistenteVirtual";
import { LanguageProvider } from "./components/LanguageContext";
import clientConfig from "../public/client.config.json";

function App() {
  useEffect(() => {
    if (clientConfig.title) {
      document.title = clientConfig.tabText; // Set the document title
    }
  }, []);

  return (
    <LanguageProvider>
      <AssistenteVirtual />
    </LanguageProvider>
  );
}

export default App;

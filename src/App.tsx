import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AssistenteVirtual from "./pages/AssistenteVirtual";
import { LanguageProvider } from "./components/LanguageContext";
import { APP_ROUTES } from "./models/AppRoutes";
import DocumentsPage from "./pages/DocumentsPage";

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
      <Router>
        <Routes>
          <Route
            path={APP_ROUTES.HOME_PATH}
            element={
              Object.keys(data).length > 0 && (
                <AssistenteVirtual clientConfigData={data} />
              )
            }
          />

          <Route
            path={APP_ROUTES.DOCUMENTS_PATH}
            element={<DocumentsPage />}
          ></Route>
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;

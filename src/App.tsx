import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./components/LanguageContext";
import { APP_ROUTES } from "./models/AppRoutes";
import DocumentsPage from "./pages/DocumentsPage";
import DocumentsDetailsPage from "./pages/DocumentsDetailsPage";
import PageLayout from "./common/PageLayout";

function App() {
  return (
    <LanguageProvider>
      <PageLayout>
        <Router>
          <Routes>
            <Route
              path={APP_ROUTES.HOME_PATH}
              element={<DocumentsPage />}
            ></Route>
            <Route
              path={APP_ROUTES.DOCUMENTS_DETAILS_PATH}
              element={<DocumentsDetailsPage />}
            ></Route>
          </Routes>
        </Router>
      </PageLayout>
    </LanguageProvider>
  );
}

export default App;

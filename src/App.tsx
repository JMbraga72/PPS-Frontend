import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { APP_ROUTES } from "./models/AppRoutes";
import DocumentsPage from "./pages/homePage/DocumentsPage";
import DocumentsDetailsPage from "./pages/details/DocumentsDetailsPage";
import PageLayout from "./common/PageLayout";
import Header from "./components/header/Header";

function App() {
  console.log("Env:" + import.meta.env.MODE);

  return (
    <>
      <Header />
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
    </>
  );
}

export default App;

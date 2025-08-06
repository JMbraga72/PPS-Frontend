import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { APP_ROUTES } from "./models/AppRoutes";
import DocumentsPage from "./pages/homePage/DocumentsPage";
import DocumentsDetailsPage from "./pages/details/DocumentsDetailsPage";
import PageLayout from "./common/PageLayout";
import Header from "./components/header/Header";
import { ToastContainer } from "react-toastify";
import { useEffect } from "react";
import { fetchClientConfig } from "./redux/api/fetchClientConfig";
import { useAppDispatch } from "./hooks";
import packageJson from "../package.json";

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    console.log("App Version:", packageJson.version);
    dispatch(fetchClientConfig());
  }, []);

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
        <ToastContainer />
      </PageLayout>
    </>
  );
}

export default App;

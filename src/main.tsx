import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { Provider } from "react-redux";
import { appStore } from "./redux/store/app.redux.store";
import { MsalProvider } from "@azure/msal-react";
import { PublicClientApplication } from "@azure/msal-browser";
import { msalConfig } from "./auth.config";
import AuthWrapper from "./components/AuthWrapper";

export const msalInstance = new PublicClientApplication(msalConfig);

const authentication = import.meta.env.VITE_AUTHENTICATION;
const authWrapper = authentication === undefined || authentication === "true";

// Function to update favicon dynamically
const updateFavicon = async () => {
  try {
    // Fetch the configuration JSON
    const response = await fetch("/client.config.json");
    const config = await response.json();

    // Extract the favicon URL from the JSON
    const faviconUrl = config.favicon || "/favicon.ico";

    // Update the favicon in the document head
    const link = document.querySelector("link[rel~='icon']") as HTMLLinkElement;
    if (link) {
      link.href = faviconUrl; // Update the href dynamically
    } else {
      // If no <link> tag exists, create one
      const newLink = document.createElement("link");
      newLink.rel = "icon";
      newLink.href = faviconUrl;
      document.head.appendChild(newLink);
    }
  } catch (error) {
    console.error("Failed to update favicon:", error);
  }
};

// Call the function to update the favicon
updateFavicon();

// Initialize the React application
const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(
  <MsalProvider instance={msalInstance}>
    <Provider store={appStore}>
      {authWrapper && (
        <AuthWrapper>
          <App />
        </AuthWrapper>
      )}
      {!authWrapper && <App />}
    </Provider>
  </MsalProvider>,
);

import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import AuthWrapper from "./components/AuthWrapper";
import { msalConfig } from "./auth.config";
import { PublicClientApplication } from "@azure/msal-browser";
import { MsalProvider } from "@azure/msal-react";

export const msalInstance = new PublicClientApplication(msalConfig);


/*
import React from 'react';
import { createRoot } from 'react-dom/client';
import { EventType } from '@azure/msal-browser';


// Default to using the first account if no account is active on page load
if (!msalInstance.getActiveAccount() && msalInstance.getAllAccounts().length > 0) {
    // Account selection logic is app dependent. Adjust as needed for different use cases.
    msalInstance.setActiveAccount(msalInstance.getAllAccounts()[0]);
}

// Listen for sign-in event and set active account
msalInstance.addEventCallback((event) => {
    if (event.eventType === EventType.LOGIN_SUCCESS && event.payload.account) {
        const account = event.payload.account;
        msalInstance.setActiveAccount(account);
    }
});

const root = createRoot(document.getElementById('root'));
root.render(
    <App instance={msalInstance}/>
);
*/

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

msalInstance.initialize()
  .then(() => {
    msalInstance.handleRedirectPromise()
      .then((response) => {
        if (response) {
          console.log("Login redirect successful:", response);
        }
      })
      .catch((error) => {
        console.error("Redirect error:", error);
      })
      .finally(() => {
        // Atualizar favicon
        updateFavicon();

        // Renderizar aplicação
        const root = ReactDOM.createRoot(document.getElementById("root")!);
        root.render(
          <MsalProvider instance={msalInstance}>
            {authWrapper && (
              <AuthWrapper>
                <App />
              </AuthWrapper>
            )}
            {!authWrapper && <App />}
          </MsalProvider>
        );
      });
  })
  .catch((error) => {
    console.error("MSAL initialization error:", error);
  });

// Call the function to update the favicon
//updateFavicon();

// Initialize the React application
//const root = ReactDOM.createRoot(document.getElementById("root")!);
//root.render(
//  <MsalProvider instance={msalInstance}>
//    {authWrapper && (
//      <AuthWrapper>
//        <App />
//      </AuthWrapper>
//    )}
//    {!authWrapper && <App />}
//  </MsalProvider>
//);
import { useMsal } from "@azure/msal-react";
import { useEffect, useState } from "react";
import { loginRequest } from "../auth.config";
import { msalInstance } from "../main";
import {
  AuthenticationResult,
  InteractionRequiredAuthError,
  SilentRequest,
} from "@azure/msal-browser";

interface AuthWrapperProps {
  children: React.ReactElement;
}

const AuthWrapper = ({ children }: AuthWrapperProps) => {
  const { instance, accounts } = useMsal();

  const [authToken, setAuthToken] = useState("");

  useEffect(() => {
    if (accounts.length > 0 || authToken) {
      setAuthToken(accounts[0].idToken ?? "");
      return;
    }

    debugger;

    console.log("Logging in...");

    const timer = setTimeout(() => {
      instance.loginRedirect(loginRequest);
    }, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, [accounts, authToken]);

  useEffect(() => {
    if (accounts.length === 0) {
      return;
    }

    const ref = setTimeout(
      () => {
        console.log("Refreshing authentication...");

        const request: SilentRequest = {
          scopes: ["User.Read"],
          account: accounts[0],
        };

        // Try to refresh authentication silently
        msalInstance
          .acquireTokenSilent(request)
          .then((response: AuthenticationResult) => {
            console.log("Authentication refreshed with success.");

            setAuthToken(response.accessToken);
          })
          .catch((error) => {
            if (error instanceof InteractionRequiredAuthError) {
              console.log("Error while trying to refresh authentication...");
              console.log("Starting authentication via popup.");

              // Request user credentials to refresh authentication
              msalInstance
                .acquireTokenPopup(request)
                .then((response: AuthenticationResult) => {
                  setAuthToken(response.accessToken);
                });
              return;
            }

            console.error(error);
          });
      },
      55 * 60 * 1000 // 55 minutes
    );

    return () => {
      clearTimeout(ref);
    };
  }, [authToken]);

  if (accounts.length === 0) {
    return <div className="m-1">Redirecting...</div>;
  }

  return children;
};

export default AuthWrapper;

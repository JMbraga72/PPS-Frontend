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

  const [authToken, setAuthToken] = useState<string>("");

  // useEffect(() => {
  //   if (accounts.length > 0 || authToken) {
  //     setAuthToken(accounts[0].idToken ?? "");
  //     return;
  //   }

  //   const timer = setTimeout(() => {
  //     instance.loginRedirect(loginRequest);
  //   }, 1000);

  //   return () => {
  //     clearTimeout(timer);
  //   };
  // }, [accounts, authToken]);

  // useEffect(() => {
  //   if (accounts.length === 0) {
  //     return;
  //   }

  //   const ref = setTimeout(
  //     () => {
  //       console.log("Refreshing authentication...");

  //       const request: SilentRequest = {
  //         scopes: ["User.Read"],
  //         account: accounts[0],
  //       };

  //       // Try to refresh authentication silently
  //       msalInstance
  //         .acquireTokenSilent(request)
  //         .then((response: AuthenticationResult) => {
  //           console.log("Authentication refreshed with success.");

  //           setAuthToken(response.accessToken);
  //         })
  //         .catch((error) => {
  //           if (error instanceof InteractionRequiredAuthError) {
  //             console.log("Error while trying to refresh authentication...");
  //             console.log("Starting authentication via popup.");

  //             // Request user credentials to refresh authentication
  //             msalInstance
  //               .acquireTokenPopup(request)
  //               .then((response: AuthenticationResult) => {
  //                 setAuthToken(response.accessToken);
  //               });
  //             return;
  //           }

  //           console.error(error);
  //         });
  //     },
  //     55 * 60 * 1000 // 55 minutes
  //   );

  //   return () => {
  //     clearTimeout(ref);
  //   };
  // }, [authToken]);



  // Login inicial se não houver conta
  useEffect(() => {
    if (accounts.length === 0) {
      instance.loginRedirect(loginRequest).catch((error) => {
        console.error("Erro no login:", error);
      });
    }
  }, [accounts, instance]);

  // Obter token quando já houver conta
  useEffect(() => {
    if (accounts.length === 0) return;

    const request: SilentRequest = {
      ...loginRequest,
      account: accounts[0],
    };

    const getToken = async () => {
      try {
        const response: AuthenticationResult =
          await msalInstance.acquireTokenSilent(request);
        console.log("Access token recebido:", response.accessToken);
        setAuthToken(response.accessToken);
      } catch (error) {
        if (error instanceof InteractionRequiredAuthError) {
          console.warn("Silent falhou, pedindo token via popup...");
          const response: AuthenticationResult =
            await msalInstance.acquireTokenPopup(request);
          console.log("Access token via popup:", response.accessToken);
          setAuthToken(response.accessToken);
        } else {
          console.error("Erro ao obter token:", error);
        }
      }
    };

    getToken();
  }, [accounts]);

  // Refresh automático a cada 55min
  useEffect(() => {
    if (accounts.length === 0) return;

    const request: SilentRequest = {
      ...loginRequest,
      account: accounts[0],
    };

    const ref = setInterval(() => {
      console.log("Refreshing authentication...");

      msalInstance
        .acquireTokenSilent(request)
        .then((response: AuthenticationResult) => {
          console.log("Authentication refreshed.");
          setAuthToken(response.accessToken);
        })
        .catch((error) => {
          console.error("Erro no refresh:", error);
        });
    }, 55 * 60 * 1000);

    return () => clearInterval(ref);
  }, [accounts]);

  if (accounts.length === 0 || !authToken) {
    return <div className="m-1">Redirecting...</div>;
  }

  return children;
};

export default AuthWrapper;

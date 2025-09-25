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
  const [isAuthorized, setIsAuthorized] = useState<boolean>(false);

  const ARL_REQUIRED = "SH8HMEMMCY7BERiB"; // Claim necessária para autorização

  // Login inicial se não houver conta
  useEffect(() => {
    if (accounts.length === 0) {
      console.log("Nenhuma conta encontrada, iniciando login...");
      instance.loginRedirect(loginRequest).catch((error) => {
        console.error("Erro no login:", error);
      });
    }
  }, [accounts, instance]);

  // Obter token e validar claim ARL quando já houver conta
  useEffect(() => {
    if (accounts.length === 0) return;

    const request: SilentRequest = {
      ...loginRequest,
      account: accounts[0],
    };

    const getTokenAndValidate = async () => {
      try {
        const response: AuthenticationResult =
          await msalInstance.acquireTokenSilent(request);
        
        console.log("Access token recebido:", response.accessToken);
        
        
        const idTokenClaims = response.idTokenClaims as any;
        console.log("Claims do token:", idTokenClaims);
        
        const arlClaim = 
          idTokenClaims?.arl || 
          idTokenClaims?.extension_arl || 
          idTokenClaims?.custom_arl;
        
        console.log("ARL claim encontrada:", arlClaim);
        
        if (arlClaim !== ARL_REQUIRED) {
          console.error("Usuário não autorizado - claim ARL inválida ou ausente");
          alert("Acesso negado: você não tem permissão para acessar este sistema.");
          msalInstance.logoutRedirect();
          return;
        }
        
        console.log("Usuário autorizado - claim ARL válida");
        setAuthToken(response.accessToken);
        setIsAuthorized(true);
        
      } catch (error) {
        if (error instanceof InteractionRequiredAuthError) {
          console.warn("Silent falhou, pedindo token via popup...");
          try {
            const response: AuthenticationResult =
              await msalInstance.acquireTokenPopup(request);
            
            console.log("Access token via popup:", response.accessToken);
            
            const idTokenClaims = response.idTokenClaims as any;
            const arlClaim = 
              idTokenClaims?.arl || 
              idTokenClaims?.extension_arl || 
              idTokenClaims?.custom_arl;
            
            if (arlClaim !== ARL_REQUIRED) {
              console.error("Usuário não autorizado");
              alert("Acesso negado: você não tem permissão para acessar este sistema.");
              msalInstance.logoutRedirect();
              return;
            }
            
            setAuthToken(response.accessToken);
            setIsAuthorized(true);
          } catch (popupError) {
            console.error("Erro no popup:", popupError);
          }
        } else {
          console.error("Erro ao obter token:", error);
        }
      }
    };

    getTokenAndValidate();
  }, [accounts]);

  // Refresh automático a cada 55min
  useEffect(() => {
    if (accounts.length === 0 || !isAuthorized) return;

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
    }, 55 * 60 * 1000); // 55 minutos

    return () => clearInterval(ref);
  }, [accounts, isAuthorized]);

  // Mostrar loading enquanto não tiver conta OU não estiver autorizado
  if (accounts.length === 0 || !authToken || !isAuthorized) {
    return <div className="m-1">Redirecting...</div>;
  }

  return children;
};

export default AuthWrapper;
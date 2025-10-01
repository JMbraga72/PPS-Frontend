// src/components/AuthWrapper.tsx
import React, { useEffect, useMemo, useState } from "react";
import { useMsal } from "@azure/msal-react";
import {
  AuthenticationResult,
  InteractionRequiredAuthError,
  InteractionStatus,
  SilentRequest,
} from "@azure/msal-browser";
import { loginRequest } from "../auth.config";

type AuthWrapperProps = { children: React.ReactNode };

// Claim necessária para autorização
// JB TESTES COlocar isto na variavel de ambiente **********************************************************
//const ARL_REQUIRED = "SH8HMEMMCY7BERiB";
const ARL_REQUIRED = import.meta.env.VITE_ARL_REQUIRED


export default function AuthWrapper({ children }: AuthWrapperProps) {
  const { instance, accounts, inProgress } = useMsal();
  const [authToken, setAuthToken] = useState<string>("");
  const [isAuthorized, setIsAuthorized] = useState<boolean>(false);

  // Inicia login só quando o MSAL está ocioso (evita loops de redirect)
  useEffect(() => {
    if (inProgress === InteractionStatus.None && accounts.length === 0) {
      instance.loginRedirect(loginRequest).catch((error) => {
        console.error("Erro no login:", error);
      });
    }
  }, [inProgress, accounts.length, instance]);

  // Constrói um SilentRequest tipado corretamente
  const silentRequest: SilentRequest | null = useMemo(() => {
  if (accounts.length === 0) return null;
    return {
      scopes: loginRequest.scopes, // garanta que loginRequest tem .scopes: string[]
      account: accounts[0],
    };
  }, [accounts]);

  // Utilitário: extrai a claim ARL de diferentes nomes possíveis
  function getArlClaim(claims: any): string | undefined {
    if (!claims) return undefined;
    return (
      claims.arl ??
      claims.extension_arl ??
      claims.custom_arl ??
      // procura "extension_...arl"
      (Object.entries(claims).find(([k]) => /^extension_.hum*arl$/i.test(k))?.[1] as string | undefined)
    );
  }

  function validateArlOrLogout(res: AuthenticationResult) {
    const arl = getArlClaim(res.idTokenClaims as any);
    if (arl !== ARL_REQUIRED) {
      console.error("Usuário não autorizado - claim ARL inválida ou ausente");
      alert("Acesso negado: você não tem permissão para acessar este sistema.");
      instance.logoutRedirect();
      return;
    }
    setAuthToken(res.accessToken);
    setIsAuthorized(true);
  }


/*    function validateTokenArlOrLogout(arl) {
    if (arl !== ARL_REQUIRED) {
      console.error("Usuário não autorizado - claim ARL inválida ou ausente");
      alert("Acesso negado: você não tem permissão para acessar este sistema.");
      instance.logoutRedirect();
      return;
    }
    setAuthToken(res.accessToken);
    setIsAuthorized(true);
  }
*/
  // Obtém token e valida ARL
  useEffect(() => {
    if (!silentRequest) return;

    const run = async () => {
      try {
        const res = await instance.acquireTokenSilent(silentRequest);
        validateArlOrLogout(res);
      } catch (error) {
        if (error instanceof InteractionRequiredAuthError) {
          console.warn("Silent falhou, pedindo token via popup...");
          try {
            const res = await instance.acquireTokenPopup({ scopes: silentRequest.scopes });
            validateArlOrLogout(res);
          } catch (popupError) {
            console.error("Erro no popup:", popupError);
          }
        } else {
          console.error("Erro ao obter token:", error);
        }
      }
    };

    run();
  }, [silentRequest, instance]);

  // Refresh automático (simples) ~50min
  useEffect(() => {
    if (!isAuthorized || !silentRequest) return;
    const ref = setInterval(async () => {
      try {
        const res = await instance.acquireTokenSilent(silentRequest);
        setAuthToken(res.accessToken);
      } catch (err) {
        console.error("Erro no refresh:", err);
      }
    }, 50 * 60 * 1000);
    return () => clearInterval(ref);
  }, [isAuthorized, silentRequest, instance]);

  // Loading enquanto não autenticado/validado
  if (accounts.length === 0 || !authToken || !isAuthorized) {
    return <div className="m-1">Redirecting...</div>;
  }

  // Inject token and userEmail props into children
  return React.cloneElement(children as React.ReactElement, {
    token: authToken,
    userEmail: accounts[0]?.username ?? "",
  });
}

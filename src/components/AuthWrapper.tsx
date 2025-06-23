import { useMsal } from "@azure/msal-react";
import { useEffect } from "react";
import { loginRequest } from "../auth.config";

interface AuthWrapperProps {
  children: React.ReactElement;
}

const AuthWrapper = ({ children }: AuthWrapperProps) => {
  const { instance, accounts } = useMsal();

  useEffect(() => {
    if (accounts.length > 0) {
      return;
    }

    const timer = setTimeout(() => {
      instance.loginRedirect(loginRequest);
    }, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, [accounts]);

  if (accounts.length === 0) {
    return <div className="m-1">Redirecting...</div>;
  }

  return children;
};

export default AuthWrapper;

import { useMsal } from "@azure/msal-react";

const AuthButton = () => {
  const { instance, accounts } = useMsal();

  const handleLogin = () => {
    instance.loginRedirect();
  };

  const handleLogout = () => {
    instance.logoutRedirect();
  };

  return (
    <div className="flex w-full justify-end">
      {accounts.length > 0 ? (
        <button
          className="rounded-3xl bg-gray-500 px-4 py-2 text-white hover:font-bold"
          onClick={handleLogout}
        >
          Logout
        </button>
      ) : (
        <button
          className="rounded-3xl bg-gray-500 px-4 py-2 text-white hover:font-bold"
          onClick={handleLogin}
        >
          Login
        </button>
      )}
    </div>
  );
};

export default AuthButton;

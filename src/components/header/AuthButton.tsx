import { useMsal } from "@azure/msal-react";

const AuthButton = () => {
  const { instance, accounts } = useMsal();

  const handleLogout = () => {
    instance.logoutRedirect();
  };

  if (accounts.length === 0) {
    return <></>;
  }

  return (
    <button
      className="rounded-3xl bg-gray-500 px-4 py-2 text-white hover:font-bold"
      onClick={handleLogout}
    >
      Logout
    </button>
  );
};

export default AuthButton;

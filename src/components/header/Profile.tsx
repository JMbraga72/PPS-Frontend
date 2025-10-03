import { useMsal } from "@azure/msal-react";

const Profile = () => {
  const { accounts } = useMsal();

  const username = accounts.length > 0 ? accounts[0].username : "Dev";

  return <div>Signed in as: {username}</div>;
};

export default Profile;

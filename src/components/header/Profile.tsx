import { useMsal } from "@azure/msal-react";

const Profile = () => {
  const { accounts } = useMsal();
  const username = accounts[0]?.username;

  return <div>Signed in as: {username}</div>;
};

export default Profile;

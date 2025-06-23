import AuthButton from "./AuthButton";
import Profile from "./Profile";

const Header = () => {
  return (
    <div className="flex w-full justify-between rounded-sm border-b-2 border-b-gray-300 p-2">
      <Profile />
      <AuthButton />
    </div>
  );
};

export default Header;

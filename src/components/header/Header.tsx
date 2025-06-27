import AuthButton from "./AuthButton";
import Profile from "./Profile";

const Header = () => {
  return (
    <header className="h-20 bg-white p-4 shadow-md">
      <div className="flex w-full items-center justify-between">
        <Profile />
        <AuthButton />
      </div>
    </header>
  );
};

export default Header;

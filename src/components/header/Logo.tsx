interface AppLogoProps {
  logo: string;
  tabText: string;
}

function AppLogo({ logo, tabText }: AppLogoProps) {
  return (
    <div className="flex items-center min-w-0">
      <img
        src={logo}
        alt={tabText}
        className="h-[var(--logo-mobile-width)] md:h-[var(--logo-width)] flex-shrink-0"
      />
    </div>
  );
}

export default AppLogo;

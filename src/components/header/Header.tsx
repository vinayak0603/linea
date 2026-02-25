import StatusBar from "./StatusBar";
import Navigation from "./Navigation";

const Header = () => {
  return (
    <header className="w-full relative z-50">
      {/* <StatusBar /> */}
      <Navigation />
    </header>
  );
};

export default Header;
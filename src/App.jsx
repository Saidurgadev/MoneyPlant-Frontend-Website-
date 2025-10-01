import "./App.css";
import Analytics from "./components/Analytics";
import FeatureStats from "./components/FeatureStats";
import HeroComponent from "./components/HeroComponent";
import Navbar from "./components/Navbar";
import Ticker from "./components/Ticker";
import ThemeSelector from "./themeSelector/ThemeSelector";
import { useTheme } from "./context/ThemeContext";
import AboutUs from "./components/AboutUs";
import NewToTrading from "./components/NewToTrading";
import BestPlan from "./components/BestPlan";
import Traders from "./components/Traders";
import Marketing from "./components/Marketing";
import Investment from "./components/Investment";
import License from "./components/License";
import Footer from "./components/Footer";
// import Analytics1 from "./components/Analytics1";

function App() {
  const { theme } = useTheme();
  return (
    <>
      <ThemeSelector />
      <div
        className="min-h-screen w-full"
        style={{ background: theme.backgroundGradient }}
      >
        <Navbar />
        <HeroComponent />
        {/* <FeatureStats /> */}
        <Ticker />
        <Analytics />
        {/* <Analytics1 /> */}
        <AboutUs />
        <NewToTrading />
        <BestPlan />
        <Traders />
        <Marketing />
        <Investment />
        <License />
        <Footer />
      </div>
    </>
  );
}

export default App;

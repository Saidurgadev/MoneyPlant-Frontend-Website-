import Navbar from "@/components/Navbar";
import { AboutUsSection } from "@/components/Section/AboutUsSection";
import { AnalyticSection } from "@/components/Section/AnalyticSection";
import Footer from "@/components/Section/Footer";
import { HeroSection } from "@/components/Section/HeroSection";
import { InvestmentSection } from "@/components/Section/InvestmentSection";
import { LicenseSection } from "@/components/Section/LicenseSection";
import { MarketingSection } from "@/components/Section/MarketingSection";
import { NewToTradingSection } from "@/components/Section/NewToTradingSection";
import { TraderSection } from "@/components/Section/TraderSection";
import TickerTape from "@/components/trading-view/ticker-tape";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500">
      <Navbar />
      <HeroSection />
      <TickerTape />
      <AnalyticSection />
      <AboutUsSection />
      <NewToTradingSection />
      <TraderSection />
      <MarketingSection />
      <InvestmentSection />
      <LicenseSection />
      <Footer />
    </div>
  );
}

import { AboutUsSection } from "@/components/Section/Dashboard/AboutUsSection";
import { AnalyticSection } from "@/components/Section/Dashboard/AnalyticSection";
import { HeroSection } from "@/components/Section/Dashboard/HeroSection";
import { InvestmentSection } from "@/components/Section/Dashboard/InvestmentSection";
import { LicenseSection } from "@/components/Section/Dashboard/LicenseSection";
import { MarketingSection } from "@/components/Section/Dashboard/MarketingSection";
import { NewToTradingSection } from "@/components/Section/Dashboard/NewToTradingSection";
import { TraderSection } from "@/components/Section/Dashboard/TraderSection";
import TickerTape from "@/components/trading-view/ticker-tape";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TickerTape />
      <AnalyticSection />
      <AboutUsSection />
      <NewToTradingSection />
      <TraderSection />
      <MarketingSection />
      <InvestmentSection />
      <LicenseSection />
    </>
  );
}

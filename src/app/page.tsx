import { Hero } from "@/components/home/Hero";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { Introduction } from "@/components/home/Introduction";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Stats } from "@/components/home/Stats";
import { Clients } from "@/components/home/Clients";
import { LatestInsights } from "@/components/home/LatestInsights";
import { ContactCta } from "@/components/home/ContactCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <Introduction />
      <WhyChooseUs />
      <Stats />
      <Clients />
      <LatestInsights />
      <ContactCta />
    </>
  );
}

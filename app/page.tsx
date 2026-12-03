import { Header } from "@/components/header";
import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { Specialties } from "@/components/sections/specialties";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Waitlist } from "@/components/sections/waitlist";
import { Footer } from "@/components/footer";
import { CookieConsent } from "@/components/cookie-consent";
import { EarlyJoiners } from "@/components/ui/EarlyJoiners";
export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <EarlyJoiners />
        <TrustBar />
        <Specialties />
        <HowItWorks />
        <Waitlist />
      </main>
      <Footer />
      <CookieConsent />
    </>
  );
}

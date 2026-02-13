import { EventGlimpses } from "../components/EventGlimps";
import { EventsWeCater } from "../components/EventWeCreate";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { LandingHero } from "../components/LandingHero";
import { SignatureCreations } from "../components/SignatureCreation";
import { WhatWeDo } from "../components/WhatWeDo";


import { WhyUs } from "../components/WhyUs";

const App = () => {
  return (
    <main className="relative w-full min-h-screen bg-white">
      <Header/>
      <LandingHero/>
      <WhatWeDo/>
      <SignatureCreations />
      <EventsWeCater />
      <EventGlimpses />
      <WhyUs />
      <Footer />
      {/* Additional sections would go here */}
    </main>
  );
};

export default App;
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Services } from "@/components/Services";
import { Runtimes } from "@/components/Runtimes";
import { Orchestration } from "@/components/Orchestration";
import { Platforms } from "@/components/Platforms";
import { CTA } from "@/components/CTA";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <Services />
        <Runtimes />
        <Orchestration />
        <Platforms />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

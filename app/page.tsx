import { Hero } from "@/components/sections/Hero";
import { Proof } from "@/components/sections/Proof";
import { Gallery } from "@/components/sections/Gallery";
import { HowIWork } from "@/components/sections/HowIWork";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Proof />
      <Gallery />
      <div className="rule" />
      <HowIWork />
      <div className="rule" />
      <Contact />
    </main>
  );
}

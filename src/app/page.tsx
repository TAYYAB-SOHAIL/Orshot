import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import TrustedBy from "@/components/TrustedBy";
import { Band } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Band tone="dark" id="product">
          <Hero />
        </Band>
        <Band tone="dark">
          <TrustedBy />
        </Band>
        <Band tone="light" id="integrations">
          <Features />
        </Band>
      </main>
    </>
  );
}

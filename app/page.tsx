import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import { Projects, Research, About, FooterContact } from "@/components/Sections";
import { profile } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Nav cv={profile.cv} />
      <main>
        <Hero />
        <Projects />
        <Research />
        <About />
      </main>
      <FooterContact />
    </>
  );
}

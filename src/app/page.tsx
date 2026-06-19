import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-black w-full overflow-x-hidden">
      <ScrollyCanvas>
        <Overlay />
      </ScrollyCanvas>
      <Skills />
      <Projects />
      <Timeline />
      <Footer />
    </main>
  );
}

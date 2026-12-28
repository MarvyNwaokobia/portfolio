import Nav from "@/components/Nav";
import MotionProvider from "@/components/MotionProvider";
import Hero from "@/components/home/Hero";
import Work from "@/components/home/Work";
import More from "@/components/home/More";
import About from "@/components/home/About";
import Stack from "@/components/home/Stack";
import Contact from "@/components/home/Contact";

export default function Home() {
  return (
    <MotionProvider>
      <Nav />
      {/* clip (not hidden) so the tilted ribbon cannot widen the page and sticky cards keep working */}
      <main className="overflow-x-clip">
        <Hero />
        <Work />
        <More />
        <About />
        <Stack />
        <Contact />
      </main>
    </MotionProvider>
  );
}

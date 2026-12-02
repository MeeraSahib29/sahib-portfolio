import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Certificates from "@/components/Certificates";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import {
  CustomCursor,
  PageLoader,
  ScrollProgressBar,
} from "@/components/MotionPrimitives";
import { MessageSquare } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <PageLoader />
      <ScrollProgressBar />
      <CustomCursor />
      <Navbar />
      <main id="main-content" className="relative overflow-x-clip">
        <Hero />
        <About />
        <Skills />
        <Education />
        <Experience />
        <Projects />
        <Certificates />
        <Services />
        <Contact />
      </main>
      <Footer />

      {/* Reference-style Floating Quick Contact Button */}
      <div className="fixed right-6 bottom-6 z-40">
        <a
          href="#contact"
          aria-label="Jump to contact section"
          className="group relative flex h-13 w-13 items-center justify-center rounded-full border border-neutral-200 bg-neutral-950 text-white shadow-2xl transition-all hover:scale-105 active:scale-95 dark:border-[#27272A] dark:bg-white dark:text-neutral-950"
        >
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
            <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-white bg-orange-500 dark:border-neutral-900" />
          </span>
          <MessageSquare
            className="h-5 w-5 transition-transform group-hover:rotate-6"
            aria-hidden="true"
          />
        </a>
      </div>
    </>
  );
}

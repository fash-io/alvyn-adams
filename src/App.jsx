import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { WHITE, BLACK } from "./constants/index.ts";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import EducationSection from "./components/EducationSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsSection from "./components/SkillsSection";
import ContactSection from "./components/ContactSection";
import { ScrollSmoother, ScrollTrigger } from "gsap/all";
import Loader from "./components/Loader.jsx";
import { useRef } from "react";
import { ScrambleTextPlugin } from "gsap/all";
import ContactButton from "./components/ContactButton.jsx";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrambleTextPlugin);

const App = () => {
  const load = true;
  const heroReady = useRef(null);
  const contactReady = useRef(null);

  useGSAP(() => {
    ScrollSmoother.create({
      smooth: 3,
      effects: true,
    });
    if (typeof window !== "undefined" && load) {
      document.body.style.overflow = "hidden";
    }
  });

  return (
    <>
      {/* {!isMobile && <CustomCursor />} */}
      {load && (
        <Loader
          onComplete={() => {
            document.body.style.overflow = "";
            heroReady.current?.();
            contactReady.current?.();
          }}
        />
      )}
      <div id="smooth-wrapper" style={{ zIndex: 2 }}>
        <div id="smooth-content">
          <main
            style={{
              background: WHITE,
              color: BLACK,
              overflow: "hidden",
              position: "relative",
              zIndex: 20,
            }}
          >
            <HeroSection
              onReadyRegister={(fn) => (heroReady.current = fn)}
              load={load}
            />
            <AboutSection />
            <EducationSection />
            <ProjectsSection />
            <SkillsSection />
          </main>
          <ContactSection />
        </div>
      </div>
      <ContactButton
        onReadyRegister={(fn) => (contactReady.current = fn)}
        load={load}
      />
    </>
  );
};

export default App;

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BLACK, MID } from "../constants";
import { useMobile } from "./MobileContext";

export default function AboutSection() {
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const isMobile = useMobile();

  useGSAP(() => {
    gsap.from(contentRef.current?.querySelectorAll("p"), {
      opacity: 0,
      y: 20,
      duration: 0.6,
      stagger: 0.2,
      scrollTrigger: {
        trigger: contentRef.current,
        start: isMobile ? "top 70%" : "top 40%",
        once: true,
      },
    });
    gsap.from(titleRef.current?.querySelectorAll(".letter"), {
      opacity: 0,
      y: 30,
      duration: 0.6,
      stagger: 0.1,
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 70%",
        once: true,
      },
    });
  }, []);

  return (
    <section
      id="about"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        borderBottom: `1px solid ${BLACK}`,
      }}
    >
      <div
        style={{
          padding: "6rem 3rem",
          borderRight: `1px solid ${BLACK}`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "start",
        }}
      >
        <div
          className="pix"
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: MID,
            marginBottom: "4rem",
          }}
        >
          02 / About.tsx
        </div>
        <div
          ref={titleRef}
          style={{
            position: "relative",
            fontSize: "clamp(4rem, 8vw, 9rem)",
            lineHeight: 0.9,
            textTransform: "uppercase",
          }}
          className="font-heading"
        >
          <div className="letter">WHO</div>
          <div className="mx-auto flex flex-col items-center letter">
            <div className="border-black border-2 size-10 lg:size-15 rounded-full mb-2"></div>
            <div className="border-black border-2 size-20 lg:size-30 h-30 lg:h-40 rounded-2xl"></div>
          </div>
          <span className="absolute opacity-0">I</span>
          <div className="text-right letter">AM.</div>
        </div>
      </div>
      <div
        ref={contentRef}
        style={{
          padding: isMobile ? "3rem 3rem 6rem" : "6rem 3rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          gap: "2rem",
        }}
      >
        <p
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(1.1rem, 1.8vw, 1.6rem)",
            lineHeight: 1.7,
            color: "#2a2a2a",
            maxWidth: "65ch",
          }}
        >
          I design and build digital experiences that feel clean, intentional,
          and alive — from polished interfaces to the systems powering them
          underneath.
        </p>

        <p
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(1.1rem, 1.8vw, 1.6rem)",
            lineHeight: 1.7,
            color: "#2a2a2a",
            maxWidth: "65ch",
          }}
        >
          My work sits between{" "}
          <em style={{ color: MID }}>
            frontend engineering, visual design, branding, and product thinking
          </em>
          . I care deeply about motion, structure, usability, and crafting
          experiences that people actually remember.
        </p>

        <p
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: "clamp(1.1rem, 1.8vw, 1.6rem)",
            lineHeight: 1.7,
            color: "#2a2a2a",
            maxWidth: "65ch",
          }}
        >
          Whether I’m building a backend architecture, designing a brand system,
          or experimenting with interaction design, I approach every project
          with curiosity, precision, and a strong attention to detail.
        </p>
      </div>
    </section>
  );
}

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BLACK, BORDER, educationData, MID, WHITE_HOVER } from "../constants";
import { useMobile } from "./MobileContext";

export default function EducationSection() {
  const containerRef = useRef(null);
  const isMobile = useMobile();

  useGSAP(() => {
    gsap.from(containerRef.current?.querySelectorAll("[data-education-card]"), {
      opacity: 0,
      y: 40,
      duration: 0.6,
      stagger: 0.2,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 60%",
        once: true,
      },
    });
  }, []);

  return (
    <section>
      <div
        ref={containerRef}
        style={{
          borderBottom: `1px solid ${BLACK}`,
        }}
        className="grid grid-cols-2 md:grid-cols-3"
      >
        {educationData.map((edu, i) => (
          <div
            key={i}
            data-education-card
            style={{
              padding: "6rem 3rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              borderColor: BLACK,
              borderRight: i !== 2 ? `1px solid ${BLACK}` : "none",
              position: "relative",
              overflow: "hidden",
              transition: "background 0.3s ease",
            }}
            className={
              i === 2 && isMobile ? "max-md:col-span-2 max-md:border-t" : ""
            }
            onMouseEnter={(e) => {
              gsap.to(e.currentTarget, {
                backgroundColor: WHITE_HOVER,
                duration: 0.3,
              });
            }}
            onMouseLeave={(e) => {
              gsap.to(e.currentTarget, {
                backgroundColor: "transparent",
                duration: 0.3,
              });
            }}
          >
            <div
              style={{
                position: "absolute",
                bottom: "-1rem",
                left: "-0.5rem",
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(8rem, 16vw, 18rem)",
                color: "transparent",
                WebkitTextStroke: "1px #ddd",
                pointerEvents: "none",
                whiteSpace: "nowrap",
                lineHeight: 1,
                opacity: 0.5,
              }}
            >
              {edu.bg}
            </div>
            <div
              className="pix"
              style={{
                fontSize: "0.65rem",
                letterSpacing: "0.2em",
                color: MID,
                marginBottom: "1.5rem",
                textTransform: "uppercase",
              }}
            >
              {edu.label}
            </div>
            <div
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(2rem, 4vw, 4.5rem)",
                lineHeight: 0.95,
                textTransform: "uppercase",
                marginBottom: "1rem",
              }}
            >
              {edu.name.split("\n").map((l, j) => (
                <span key={j} style={{ display: "block" }}>
                  {l}
                </span>
              ))}
            </div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.75rem",
                lineHeight: 1.6,
                color: MID,
              }}
            >
              {edu.detail.map((d, j) => (
                <span key={j} style={{ display: "block" }}>
                  {d}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Marquee from "./Marquee";
import { BLACK, MID, navLinks } from "../constants";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import { useMobile } from "./MobileContext";

export default function HeroSection({ onReadyRegister, load }) {
  const containerRef = useRef(null);
  const nameRef = useRef(null);
  const textRef = useRef(null);
  const descRef = useRef(null);
  const navlinksRef = useRef(null);
  const imageRef = useRef(null);
  const scrollPositions = useRef([]);
  const isMobile = useMobile();

  useEffect(() => {
    navLinks.map((link, i) => {
      let s = link.replace(".tsx", "");
      const el = document.querySelector(`#${s}`);
      const rect = el.getBoundingClientRect();
      scrollPositions.current[i] = rect.y;
    });
  }, []);

  const handleEnter = (e) => {
    const l = e.target;
    gsap.to(l, {
      yPercent: -50,
      ease: "expo.out",
    });
  };
  const handleLeave = (e) => {
    const l = e.target;
    gsap.to(l, {
      yPercent: 0,
      ease: "bounce.out",
      delay: 0.2,
    });
  };

  useGSAP(() => {
    if (!containerRef.current) return;

    const tl = gsap.timeline({ paused: load });
    const titleSplit = SplitText.create(nameRef.current, {
      type: "chars",
    });

    gsap.utils
      .toArray(nameRef.current.querySelectorAll("span"))
      .forEach((ref) => {
        ref.addEventListener("mouseenter", handleEnter);
        ref.addEventListener("mouseleave", handleLeave);
      });

    tl.from(
      textRef.current,
      { opacity: 0, y: 30, duration: 0.8, ease: "power2.out" },
      0,
    )
      .from(
        titleSplit.chars,
        {
          yPercent: 200,
          stagger: 0.05,
          duration: 0.8,
          ease: "power2.out",
          onComplete: () => {
            nameRef.current.style.overflow = "";
            nameRef.current.querySelectorAll("div").forEach((ref) => {
              ref.style.overflow = "";
            });
          },
        },
        0.2,
      )
      .from(
        descRef.current,
        { opacity: 0, x: 30, duration: 0.8, ease: "power2.out" },
        0.4,
      )
      .from(
        imageRef.current,
        { opacity: 0, scale: 1.1, duration: 1.2, ease: "power3.out" },
        0.3,
      )
      .from(
        navlinksRef.current?.querySelectorAll("li"),
        {
          opacity: 0,
          xPercent: 100,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.1,
        },
        0.4,
      );

    onReadyRegister?.(() => tl.play());

    gsap.to(nameRef.current, {
      scale: 1.2,
      stagger: 0.2,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    if (!isMobile) {
      const heroTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current.querySelector("section"),
          start: "1% top",
          end: "bottom top",
          scrub: true,
        },
      });

      heroTl.to(containerRef.current.querySelector("section"), {
        rotate: 4,
        scale: 0.8,
        yPercent: 30,
        ease: "power1.inOut",
      });
    }

    const container = imageRef.current;
    const frames = container.querySelectorAll("img");
    const hoverTl = gsap.timeline({ paused: true, repeat: -1 });

    frames.forEach((frame, index) => {
      if (index < frames.length - 1) {
        hoverTl.set(frame, { display: "none" }, "+=0.12").set(
          frames[index + 1],
          {
            display: "block",
            x: () => gsap.utils.random(-20, 20),
            y: () => gsap.utils.random(-20, 20),
            skewX: () => gsap.utils.random(-5, 5),
            skewY: () => gsap.utils.random(-5, 5),
          },
          "<",
        );
      }
    });

    container.addEventListener("mouseenter", () => hoverTl.play());
    container.addEventListener("mouseleave", () => hoverTl.pause());
  }, []);

  return (
    <section
      ref={containerRef}
      style={{
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <section
        style={{
          minHeight: "100dvh",
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          position: "relative",
          borderBottom: `1px solid ${BLACK}`,
          overflow: "hidden",
          padding: "3rem 3rem 4rem",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            position: "relative",
            order: isMobile ? "2" : "1",
          }}
        >
          <div
            ref={textRef}
            style={{
              fontSize: "0.85rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: MID,
              marginBottom: "1rem",
              marginTop: "1rem",
            }}
            className="pix"
          >
            Creative Developer
          </div>

          <div
            ref={nameRef}
            className="font-heading"
            style={{
              fontSize: "clamp(4rem, 15vw, 11rem)",
              lineHeight: 0.88,
              letterSpacing: "-0.01em",
              textTransform: "uppercase",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ display: "block", overflow: "hidden" }}>
              <span>A</span>
              <span>D</span>
              <span>A</span>
              <span>M</span>
              <span>S</span>
            </div>
            <div style={{ display: "block", overflow: "hidden" }}>
              <span>A</span>
              <span>K</span>
              <span>I</span>
              <span>S</span>
              <span>I</span>
              <span>N</span>
            </div>
            <div
              style={{
                display: "block",
                color: "transparent",
                WebkitTextStroke: `${isMobile ? "1" : "2"}px ${BLACK}99`,
                overflow: "hidden",
              }}
            >
              <span>A</span>
              <span>L</span>
              <span>V</span>
              <span>Y</span>
              <span>N</span>
            </div>
          </div>

          <div
            ref={descRef}
            style={{
              marginTop: "2rem",
              display: "grid",
              gridTemplateColumns: "1fr auto",
              gap: "3rem",
              alignItems: "flex-end",
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontStyle: "italic",
                  fontSize: "clamp(1rem, 2vw, 1.5rem)",
                  lineHeight: 1.4,
                  maxWidth: 420,
                  color: MID,
                }}
              >
                Designing, Building
                <br />
                <em style={{ color: MID }}>and Scaling digital experinces.</em>
              </p>
            </div>
          </div>
        </div>

        <div
          style={{
            order: isMobile ? "1" : "2",
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: "space-between",
            minWidth: "40%",
          }}
        >
          <div
            ref={imageRef}
            style={{
              order: isMobile ? "2" : "1",
              width: "clamp(150px, 20vw, 500px)",
              aspectRatio: "1",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.85rem",
              color: MID,
              textAlign: "center",
              padding: "1rem",
            }}
          >
            <img
              src={"hero.png"}
              alt="Portfolio"
              loading="eager"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "inline",
                maskImage:
                  "linear-gradient(to left, black 99%, transparent 100%)",
              }}
            />
          </div>
          <div
            className="flex flex-col h-full justify-between"
            style={{ order: isMobile ? "1" : "2" }}
          >
            <div
              className="pix"
              style={{
                fontSize: "0.7rem",
                letterSpacing: "0.15em",
                color: MID,
              }}
            >
              01 / PORTFOLIO
            </div>
            <ul
              style={{
                display: "flex",
                flexDirection: "column",
                gap: isMobile ? "1.5rem" : "2.5rem",
                listStyle: "none",
                overflow: "hidden",
                paddingBottom: "2rem",
              }}
              ref={navlinksRef}
            >
              {navLinks.map((s, i) => (
                <li
                  key={s}
                  style={{
                    textAlign: "right",
                    position: "relative",
                  }}
                >
                  <a
                    className="pix"
                    style={{
                      fontSize: "1rem",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      textDecoration: "none",
                      color: BLACK,
                      transition: "opacity 0.2s",
                      position: "relative",
                    }}
                    onClick={() => {
                      window.scrollTo({
                        behavior: "smooth",
                        top: scrollPositions.current[i],
                      });
                    }}
                    onMouseEnter={(e) => {
                      gsap.to(e.target.querySelector(".dot"), {
                        opacity: 1,
                        marginTop: 0,
                        scale: 1,
                        duration: 0.3,
                        ease: "power2.out",
                      });
                    }}
                    onMouseLeave={(e) => {
                      gsap.to(e.target.querySelector(".dot"), {
                        opacity: 0,
                        marginTop: "0.5rem",
                        scale: 0,
                        duration: 0.3,
                        ease: "power2.out",
                      });
                    }}
                  >
                    {s}
                    <div
                      style={{
                        height: "0.5rem",
                        left: "50%",
                        position: "absolute",
                        translate: "-50% 0rem",
                        overflow: "hidden",
                        bottom: "-1rem",
                      }}
                    >
                      <div
                        className="dot"
                        style={{
                          backgroundColor: MID,
                          height: "0.5rem",
                          width: "0.5rem",
                          marginTop: "0.5rem",
                          borderRadius: "50%",
                          opacity: "0",
                          scale: 0,
                        }}
                      ></div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>

            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "0.65rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: MID,
                opacity: 0,
                visibility: "hidden",
              }}
            >
              Scroll Down
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </section>
  );
}

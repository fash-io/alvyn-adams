import { useRef, useState } from "react";
import gsap from "gsap";
import {
  BLACK,
  WHITE,
  MID,
  projects,
  ACCENT,
  WHITE_HOVER,
  BLACK_HOVER,
  BORDER,
} from "../constants";
import { useGSAP } from "@gsap/react";
import { useMobile } from "./MobileContext";

export default function ProjectsSection() {
  const [active, setActive] = useState(0);
  const isMobile = useMobile();

  const screenRef = useRef(null);
  const desktopRef = useRef(null);
  const phoneWrapRef = useRef(null);
  const prevHasMobileRef = useRef(!!projects[0]?.mobile_image);

  const hasMobileImage = !!projects[active]?.mobile_image;

  useGSAP(() => {
    const prevHad = prevHasMobileRef.current;
    const nowHas = hasMobileImage;
    prevHasMobileRef.current = nowHas;

    const tl = gsap.timeline();

    gsap.set(desktopRef.current, {
      transform: isMobile
        ? "perspective(900px) rotateY(-10deg) rotateX(2deg)"
        : "perspective(1400px) rotateY(-28deg) rotateX(-2deg)",
    });

    tl.fromTo(
      screenRef.current,
      { opacity: 0, scale: 1.05, y: isMobile ? 20 : 0 },
      { opacity: 1, scale: 1, y: 0, duration: 0.65, ease: "power3.out" },
      0,
    );

    if (phoneWrapRef.current) {
      if (!nowHas && prevHad) {
        tl.to(
          phoneWrapRef.current,
          { opacity: 0, scale: 0.8, x: 30, duration: 0.3, ease: "power2.in" },
          0,
        );
      } else if (nowHas && !prevHad) {
        tl.fromTo(
          phoneWrapRef.current,
          { opacity: 0, scale: 0.82, x: 30 },
          { opacity: 1, scale: 1, x: 0, duration: 0.42, ease: "power3.out" },
          0.22,
        );
      } else if (nowHas) {
        tl.fromTo(
          phoneWrapRef.current,
          { opacity: 0, scale: 1.04 },
          { opacity: 1, scale: 1, duration: 0.55, ease: "power3.out" },
          0.06,
        );
      }
    }
  }, [active, isMobile]);

  return (
    <section
      id="projects"
      style={{
        fontFamily: "'Bebas Neue', sans-serif",
        minHeight: "100dvh",
        color: BLACK,
        overflow: "hidden",
        borderBottom: isMobile ? "none" : "1px solid",
        borderColor: BLACK,
      }}
    >
      <div
        style={{
          padding: "5rem 3rem",
          borderBottom: isMobile ? "none" : `1px solid ${BLACK}`,
        }}
      >
        <div
          className="pix"
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: MID,
            marginBottom: "1.2rem",
          }}
        >
          03 / Projects
        </div>
        <h1
          style={{
            fontSize: isMobile
              ? "clamp(3.5rem, 14vw, 6rem)"
              : "clamp(4rem, 9vw, 8rem)",
            lineHeight: 0.9,
            textTransform: "uppercase",
            fontWeight: 400,
            color: BLACK,
            margin: 0,
          }}
        >
          SELECTED
          <br />
          <span
            style={{ color: "transparent", WebkitTextStroke: `1.5px ${BLACK}` }}
          >
            WORK.
          </span>
        </h1>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          minHeight: isMobile ? "auto" : "calc(100dvh - 14rem)",
        }}
      >
        <div
          style={{
            order: isMobile ? 0 : 1,
            position: "relative",
            width: isMobile ? "100%" : "50%",
            flexShrink: 0,
            padding: isMobile ? "3rem 1.5rem 5rem" : "0",
            display: "flex",
            alignItems: isMobile ? "flex-start" : "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "relative",
              maxWidth: isMobile ? "none" : hasMobileImage ? "480px" : "560px",
              transition: "max-width 0.55s cubic-bezier(0.4,0,0.2,1)",
            }}
            className={`${isMobile ? "w-full md:w-3/4" : "w-[78%]"}`}
          >
            <div
              ref={desktopRef}
              style={{
                borderRadius: isMobile ? "12px" : "14px",
                border: `${isMobile ? 7 : 9}px solid #1a1a1a`,
                outline: "1px solid #2e2e2e",
                aspectRatio: "16/10",
                overflow: "hidden",
                background: "#161616",
                transformOrigin: "center",
                boxShadow: isMobile
                  ? "-8px 16px 50px rgba(0,0,0,.45)"
                  : "-24px 28px 70px rgba(0,0,0,.55)",
              }}
            >
              <div
                ref={screenRef}
                key={active + "-desktop"}
                style={{ width: "100%", height: "100%" }}
              >
                {projects[active].desktop_image ? (
                  <img
                    src={projects[active].desktop_image}
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      background: "#181818",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: WHITE,
                      opacity: 0.12,
                      fontSize: "2rem",
                    }}
                  >
                    ◼
                  </div>
                )}
              </div>
            </div>

            <div
              ref={phoneWrapRef}
              style={{
                position: "absolute",
                left: isMobile ? "0" : "-2rem",
                bottom: isMobile ? "-2.5rem" : "-1rem",
                width: isMobile ? "26%" : "28%",
                aspectRatio: "9/19",
                borderRadius: isMobile ? "18px" : "22px",
                border: "6px solid #1a1a1a",
                outline: "1px solid #2e2e2e",
                overflow: "hidden",
                background: "#161616",
                boxShadow: "-8px 16px 42px rgba(0,0,0,.55)",
                opacity: hasMobileImage ? 1 : 0,
                pointerEvents: "none",
              }}
            >
              <div
                key={active + "-phone"}
                style={{ width: "100%", height: "100%" }}
              >
                {projects[active].mobile_image ? (
                  <img
                    src={projects[active].mobile_image}
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      background: "#181818",
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            borderRight: isMobile ? "none" : `1px solid ${BLACK}`,
          }}
        >
          {projects.map((p, i) => {
            const isActive = active === i;
            return (
              <div
                key={p.title}
                onClick={() => setActive(i)}
                onMouseEnter={() => !isMobile && setActive(i)}
                style={{
                  flex: isMobile ? "none" : 1,
                  padding: isMobile ? "1.6rem 3rem" : "0 2.5rem",
                  borderBottom:
                    i + 1 === projects.length ? "none" : `1px solid ${BORDER}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  position: "relative",
                  overflow: "hidden",
                  background: isActive ? WHITE_HOVER : "transparent",
                  transition: "background 0.25s ease",
                  minHeight: isMobile ? "auto" : "0",
                }}
              >
                {/* Active accent bar */}
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: "3px",
                    background: ACCENT,
                    transform: isActive ? "scaleY(1)" : "scaleY(0)",
                    transformOrigin: "bottom",
                    transition: "transform 0.25s ease",
                  }}
                />

                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: "1rem",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.65rem",
                      fontFamily: "monospace",
                      color: MID,
                      letterSpacing: "0.1em",
                    }}
                  >
                    {p.num}
                  </span>
                  <span
                    style={{
                      fontSize: isMobile
                        ? "clamp(1.6rem, 6vw, 2.4rem)"
                        : "clamp(1.5rem, 2.2vw, 3rem)",
                      textTransform: "uppercase",
                      color: isActive ? BLACK_HOVER : BLACK,
                      letterSpacing: "0.02em",
                      lineHeight: 1,
                      transition: "color 0.2s ease",
                    }}
                  >
                    {p.title}
                  </span>
                </div>

                <span
                  style={{
                    fontSize: "1rem",
                    color: ACCENT,
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? "translateX(0)" : "translateX(-6px)",
                    transition: "opacity 0.2s ease, transform 0.2s ease",
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    color="currentColor"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  >
                    <path d="M16.5 7.5L6 18"></path>
                    <path
                      d="M8 6.18791C8 6.18791 16.0479 5.50949 17.2692 6.73079C18.4906 7.95209 17.812 16 17.812 16"
                      strokeLinejoin="round"
                    ></path>
                  </svg>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

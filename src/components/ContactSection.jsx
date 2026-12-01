import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BLACK, MID, socialLinks, WHITE } from "../constants";
import { SplitText } from "gsap/all";
import { LiveClock } from "./LiveClock";
import { useMobile } from "./MobileContext";

export default function ContactSection() {
  const footerRef = useRef(null);
  const containerRef = useRef(null);
  const headingRef = useRef(null);
  const bottomRef = useRef(null);
  const dockRef = useRef(null);
  const spotifyRef = useRef(null);
  const isMobile = useMobile();

  useGSAP(() => {
    const split = SplitText.create(headingRef.current, { type: "chars" });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 45%",
        end: "top top",
      },
    });

    tl.from(split.chars, {
      yPercent: 100,
      duration: 1,
      stagger: 0.12,
      ease: "power3.out",
    })
      .from(dockRef.current.querySelectorAll("a"), {
        yPercent: 100,
        opacity: 0,
        ease: "power3.out",
        stagger: 0.2,
        onComplete: () => {
          dockRef.current.querySelectorAll("li").forEach((ref) => {
            ref.style.overflow = "";
          });
        },
      })
      .from(
        spotifyRef.current,
        {
          rotate: 0,
          opacity: 0,
          scale: 1.1,
          duration: 1.3,
          ease: "power3.out",
        },
        "+=2",
      );

    gsap.from(bottomRef.current?.children, {
      opacity: 0,
      y: 16,
      duration: 0.8,
      stagger: 0.1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 55%",
        once: true,
      },
    });
  }, []);

  return (
    <div ref={footerRef} style={{ height: "100dvh" }}>
      <section
        ref={containerRef}
        id="contact"
        style={{
          height: "100%",
          padding: "3rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: BLACK,
          position: "relative",
          overflow: "hidden",
          zIndex: 200,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: "50%",
            height: "0.5px",
            backgroundColor: "#1a1a1a",
            pointerEvents: "none",
          }}
        ></div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              fontSize: "0.6rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: MID,
            }}
            className="pix"
          >
            05 / Get In Touch
          </div>
          <LiveClock />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexDirection: isMobile ? "column" : "row",
            flex: 1,
            alignItems: isMobile ? "" : "center",
            padding: isMobile ? "2rem 0 0" : "2rem 5rem 2rem 0",
          }}
        >
          <div
            ref={headingRef}
            className="font-heading"
            style={{
              fontSize: "clamp(3.5rem, 7vw, 8rem)",
              lineHeight: 1.5,
              letterSpacing: "-0.02em",
              color: WHITE,
            }}
          >
            <div style={{ overflow: "hidden", lineHeight: 0.92 }}>Let's</div>
            <h1
              style={{
                color: "transparent",
                WebkitTextStroke: "1.5px rgba(255,255,255,0.35)",
                fontStyle: "italic",
                overflow: "hidden",
                lineHeight: 0.92,
              }}
            >
              make
            </h1>
            <div style={{ overflow: "hidden " }}>something.</div>
          </div>

          {/* <iframe
            ref={spotifyRef}
            style={{
              borderRadius: "12px",
              aspectRatio: "auto",
              rotate: "6deg",
            }}
            src="https://open.spotify.com/embed/album/07iqzVICrgPFOpXem6MEpU?utm_source=generator"
            height={isMobile ? "250" : "352"}
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          ></iframe> */}
        </div>

        <div
          ref={bottomRef}
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "space-between",
            borderTop: "0.5px solid #1f1f1f",
            paddingTop: "1.5rem",
            flexDirection: isMobile ? "column" : "row",
          }}
        >
          <a
            href="mailto:alvynadams3@gmail.com"
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontStyle: "italic",
              fontSize: "clamp(1rem, 2vw, 1.6rem)",
              color: "#aaa",
              textDecoration: "none",
              borderBottom: "0.5px solid #444",
              paddingBottom: "0.25rem",
              transition: "color 0.2s, border-color 0.2s",
            }}
            onMouseEnter={(e) =>
              gsap.to(e.currentTarget, {
                color: WHITE,
                borderColor: WHITE,
                duration: 0.2,
              })
            }
            onMouseLeave={(e) =>
              gsap.to(e.currentTarget, {
                color: "#aaa",
                borderColor: "#444",
                duration: 0.2,
              })
            }
          >
            alvynadams3@gmail.com
          </a>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <ul
              ref={dockRef}
              style={{
                display: "inline-flex",
                justifyContent: "center",
                alignItems: "flex-end",
                listStyle: "none",
                gap: "1rem",
              }}
            >
              {socialLinks.map(({ image, link }) => (
                <a
                  key={link}
                  style={{
                    width: 40,
                    height: 40,
                    overflow: "hidden",
                  }}
                  onMouseEnter={(e) => {
                    gsap.to(e.currentTarget, {
                      y: -15,
                      scale: 1.5,
                      ease: "power2.out",
                    });
                  }}
                  onMouseLeave={(e) => {
                    gsap.to(e.currentTarget, {
                      y: 0,
                      scale: 1,
                      ease: "power2.out",
                    });
                  }}
                  href={link}
                >
                  <img
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "contain",
                    }}
                    src={image}
                  />
                </a>
              ))}
            </ul>
          </div>
        </div>

        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.35; }
          }
        `}</style>
      </section>
    </div>
  );
}

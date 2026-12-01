import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BLACK, WHITE } from "../constants";

gsap.registerPlugin(ScrollTrigger);

// The ring text — swap for whatever registration line fits.
// Repeated 3x so the loop around the circle reads continuously.
const RING_TEXT = "ALVYN · FULL-STACK DEVELOPER · ABUJA NG · ";
const STAMP_WORD = "VERIFIED";
const REG_LINE = "REG. NO. 2026-0830 · EST. ABUJA";

const Filler = () => {
  const sectionRef = useRef(null);
  const stampRef = useRef(null);
  const ringRef = useRef(null);
  const grungeRef = useRef(null);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // Slow continuous drift on the ring text — independent of the
      // slam, just keeps the mark feeling alive once it's landed.
      gsap.to(ringRef.current, {
        rotate: 360,
        duration: 40,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });

      if (reduceMotion) {
        gsap.set(stampRef.current, { scale: 1, rotate: -8, opacity: 1 });
        return;
      }

      gsap.set(stampRef.current, { scale: 3, rotate: -32, opacity: 0 });
      gsap.set(grungeRef.current, { opacity: 0 });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 65%",
        once: true,
        onEnter: () => {
          const tl = gsap.timeline();

          tl.to(stampRef.current, {
            scale: 1,
            rotate: -8,
            opacity: 1,
            duration: 0.5,
            ease: "back.out(2.4)",
          })
            .to(grungeRef.current, { opacity: 0.5, duration: 0.05 }, "<")
            .to(grungeRef.current, { opacity: 0, duration: 0.6 }, ">-0.1")
            // impact shake on the whole section, not just the stamp
            .to(
              sectionRef.current,
              {
                x: -6,
                duration: 0.05,
                ease: "power1.inOut",
                repeat: 5,
                yoyo: true,
              },
              "<",
            )
            .set(sectionRef.current, { x: 0 });
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <div
      ref={sectionRef}
      style={{
        position: "relative",
        borderTop: `1px solid ${BLACK}`,
        borderBottom: `1px solid ${BLACK}`,
        minHeight: "70dvh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        backgroundColor: WHITE,
      }}
    >
      {/* grunge flash sold as the moment of impact */}
      <svg
        ref={grungeRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          mixBlendMode: "multiply",
        }}
      >
        <filter id="fillerGrunge">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            seed="7"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#fillerGrunge)" />
      </svg>

      <div
        ref={stampRef}
        style={{
          position: "relative",
          width: "clamp(18rem, 32vw, 26rem)",
          aspectRatio: "1 / 1",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg
          viewBox="0 0 300 300"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
          }}
        >
          <circle
            cx="150"
            cy="150"
            r="144"
            fill="none"
            stroke={BLACK}
            strokeWidth="2"
          />
          <circle
            cx="150"
            cy="150"
            r="132"
            fill="none"
            stroke={BLACK}
            strokeWidth="1"
          />
        </svg>

        <svg
          ref={ringRef}
          viewBox="0 0 300 300"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
          }}
        >
          <defs>
            <path
              id="fillerRingPath"
              fill="none"
              d="M 150,150 m -108,0 a 108,108 0 1,1 216,0 a 108,108 0 1,1 -216,0"
            />
          </defs>
          <text
            fill={BLACK}
            fontFamily="'Space Mono', monospace"
            fontSize="12"
            letterSpacing="2"
          >
            <textPath href="#fillerRingPath" startOffset="0%">
              {RING_TEXT.repeat(3)}
            </textPath>
          </text>
        </svg>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.4rem",
            zIndex: 1,
          }}
        >
          <span
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(2.4rem, 5vw, 4rem)",
              letterSpacing: "0.04em",
              color: BLACK,
              lineHeight: 1,
            }}
          >
            {STAMP_WORD}
          </span>
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "0.65rem",
              letterSpacing: "0.08em",
              color: BLACK,
              opacity: 0.65,
            }}
          >
            {REG_LINE}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Filler;

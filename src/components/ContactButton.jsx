import { useRef } from "react";
import { BLACK, ACCENT2 } from "../constants";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useMobile } from "./MobileContext";

export default function ContactButton({ onReadyRegister, load }) {
  const ringRef = useRef(null);
  const planeRef = useRef(null);
  const velRef = useRef(0);
  const rotRef = useRef(0);
  const contactYRef = useRef(0);
  const isVisible = useRef(false);
  const isMobile = useMobile();

  useGSAP(() => {
    const el = document.querySelector(`#contact`);
    const rect = el.getBoundingClientRect();
    contactYRef.current = rect.y;

    const tl = gsap.timeline({ paused: load });
    gsap.set("button", { opacity: 0, scale: 1.1 });
    tl.to(
      "button",
      {
        opacity: 1,
        scale: 1,
        ease: "power2.out",
        duration: 0.5,
        onStart: () => {
          isVisible.current = true;
        },
      },
      "+=2",
    );

    onReadyRegister?.(() => tl.play());

    let last = window.scrollY;
    const onScroll = () => {
      velRef.current = window.scrollY - last;
      last = window.scrollY;
      if (contactYRef.current - window.innerHeight / 2 < last) {
        gsap.to("button", {
          opacity: 0,
          xPercent: 100,
          scale: 0.4,
          ease: "power2.out",
          onStart: () => {
            isVisible.current = false;
          },
        });
      } else if (!isVisible.current) {
        gsap.to("button", {
          opacity: 1,
          xPercent: 0,
          scale: 1,
          ease: "power2.out",
          onStart: () => {
            isVisible.current = true;
          },
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    let raf;
    const tick = () => {
      rotRef.current += velRef.current * 0.25;
      velRef.current *= 0.4;

      if (ringRef.current)
        ringRef.current.style.transform = `rotate(${rotRef.current}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [load, onReadyRegister]);

  const onClick = () => {
    window.scrollTo({
      behavior: "smooth",
      top: contactYRef.current,
    });
  };

  return (
    <div style={{ opacity: isMobile ? 0.5 : 1 }}>
      <button
        aria-label="Contact me"
        style={{
          position: "fixed",
          bottom: "3rem",
          right: "3rem",
          zIndex: 10000,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "7rem",
          height: "7rem",
          borderRadius: "50%",
          backgroundColor: ACCENT2,
          textDecoration: "none",
          flexShrink: 0,
          transition: "transform 0.25s ease",
        }}
        onClick={onClick}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        <svg
          ref={ringRef}
          viewBox="0 0 128 128"
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            willChange: "transform",
          }}
        >
          <defs>
            <path id="cp" d="M 64,20 a 44,44 0 1,1 -0.001,0" />
          </defs>
          <text
            style={{
              fontSize: "1.3rem",
              fill: BLACK,
            }}
            className="pix"
          >
            <textPath href="#cp" startOffset="0%">
              GET IN TOUCH • CONTACT ME •{" "}
            </textPath>
          </text>
        </svg>

        <div
          ref={planeRef}
          style={{
            width: "4rem",
            height: "4rem",
            position: "relative",
            zIndex: 1,
            willChange: "transform",
          }}
        >
          <img
            src="/icons/paper_plane.webp"
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>
      </button>
    </div>
  );
}

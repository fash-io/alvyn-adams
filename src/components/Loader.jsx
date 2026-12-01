import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { BLACK, WHITE } from "../constants";
import { useMobile } from "./MobileContext";

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null);
  const wrapperRef = useRef(null);
  const tlRef = useRef(null);
  const readyRef = useRef(false);
  const ua = navigator.userAgent;

  const isSafari =
    /Safari/.test(ua) &&
    !/Chrome/.test(ua) &&
    !/CriOS/.test(ua) &&
    !/FxiOS/.test(ua) &&
    !/EdgiOS/.test(ua);

  const isMobile = useMobile();

  const cols = isMobile ? 2 : 4;
  const numSize = isMobile
    ? "clamp(10rem, 25vw, 8rem)"
    : "clamp(8rem, 30vw, 16rem)";
  const numHeight = isMobile ? "12rem" : "15rem";
  const numPad = isMobile ? "0 1rem 5rem 0" : "5rem 2rem";

  const [ready, setReady] = useState(false);

  // Preload assets exactly once.
  useEffect(() => {
    let cancelled = false;

    const loadImage = (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = resolve;
        img.src = src;
      });

    Promise.all([document.fonts.ready, loadImage("hero/main_img_1.webp")]).then(
      () => {
        if (!cancelled) setReady(true);
      },
    );

    return () => {
      cancelled = true;
    };
  }, []);

  // Once assets are ready, resume the timeline if it's currently
  // sitting paused at the "wait" label. If it hasn't reached that
  // point yet, readyRef just gets checked when it gets there.
  useEffect(() => {
    if (ready) {
      readyRef.current = true;
      tlRef.current?.play();
    }
  }, [ready]);

  useGSAP(() => {
    const numbers = loaderRef.current;
    const wrapper = wrapperRef.current;

    const tl = gsap.timeline({ paused: true }).delay(0.5);
    tlRef.current = tl;

    gsap.delayedCall(0.05, () => {
      const itemHeight = numbers.children[0].getBoundingClientRect().height;

      // Intro: bring "LOADING" up into view.
      tl.from(numbers, {
        y: itemHeight,
        ease: "power2.out",
      });
      tl.addLabel("wait");

      // When playback reaches "wait", GSAP pauses automatically.
      // If assets already finished loading by then, immediately
      // resume instead of sitting on a pointless pause.
      tl.addPause("wait", () => {
        if (readyRef.current) {
          tl.play();
        }
      });

      // Swap from "LOADING" to "READY".
      tl.to(numbers, {
        y: -itemHeight,
        duration: 0.8,
        ease: "expo.inOut",
      });

      tl.to(
        wrapper.querySelectorAll(".line"),
        {
          yPercent: -100,
          duration: 0.85,
          ease: "power2.inOut",
          stagger: 0.1,
          onComplete: () => {
            wrapper.style.display = "none";
            onComplete?.();
          },
        },
        "+=0.6",
      );

      // Now that the whole sequence exists, kick it off. It'll run
      // the intro, then genuinely wait at "wait" for real asset load
      // unless already ready.
      tl.play();
    });
  });

  return (
    <div
      ref={wrapperRef}
      style={{
        zIndex: 100,
        position: "fixed",
        inset: 0,
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        height: isSafari && isMobile ? "120dvh" : "100dvh",
        overflow: "hidden",
      }}
    >
      {Array.from({ length: cols - 1 }, (_, i) => (
        <div
          key={i}
          className="line"
          style={{
            backgroundColor: BLACK,
            height: "100%",
            width: "100%",
            zIndex: 0,
          }}
        />
      ))}

      <div
        className="line"
        style={{
          overflow: "hidden",
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "flex-end",
          padding: numPad,
          backgroundColor: BLACK,
          zIndex: 1001,
        }}
      >
        <div
          style={{
            height: numHeight,
            overflow: "hidden",
            position: "absolute",
            bottom: isMobile && isSafari ? "8rem" : "2rem",
            display: "flex",
            zIndex: 1001,
          }}
        >
          <div
            className="pix"
            ref={loaderRef}
            style={{
              fontSize: numSize,
              height: numHeight,
              color: WHITE,
              lineHeight: "10%",
              textAlign: "right",
              willChange: "transform",
              backgroundColor: BLACK,
              zIndex: 1001,
            }}
          >
            <div
              style={{
                height: numHeight,
                lineHeight: numHeight,
                zIndex: 1001,
              }}
            >
              LOADING
            </div>
            <div
              style={{
                height: numHeight,
                lineHeight: numHeight,
                fontSize: isMobile
                  ? "clamp(7rem, 15vw, 8rem)"
                  : "clamp(8rem, 30vw, 16rem)",
                zIndex: 1001,
              }}
            >
              READY
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
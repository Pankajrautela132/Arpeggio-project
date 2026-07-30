import React, { useLayoutEffect } from "react";
import { Bounce, gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function Logo({ scrollY }) {
  const maxScroll = 300;

  let progress = Math.min(scrollY / maxScroll, 1);
  const ease = progress * progress;

  // scale from 1 → 0.4
  const finalScale = 0.12;

  const scale =
    progress >= 1
      ? finalScale
      : 1 - ease * (1 - finalScale);
const startY = 385; // start from bottom
  const translateY =
   progress >= 1
    ? 0
    : startY * (1 - ease);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // initial state (prevents flicker)
    gsap.set(".logo span", {
      y: 80,
      opacity: 0,
      filter: "blur(12px)"
    });

    gsap.to(".logo span", {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 1,
      ease: "power4.out",
      stagger: 0.06,
      scrollTrigger: {
        trigger: ".logo",
        start: "top 85%",
        end: +500,

        toggleActions: "play none none reverse"
      }
    });

  }, [])
  return (
    <div
      style={{
     position: "fixed",   // important (not relative)
  top: "10%",
  left: "50%",
  transform: `
    translate(-50%, -40%)
    translateY(${translateY}px)
    scale(${scale})
  `,
        transition: "transform 1s linear, top 0.7s ease",
        fontSize: "260px",
        fontWeight: "bold",
        // fontFamily:'Alegreya Sans SC',
        fontFamily: "sans-serif",
        fontWeight: '800',
        letterSpacing: '0px',
        color: "#ff4d00",
        pointerEvents: "none",
        fontVariant: "normal",
        
        // whiteSpace: "nowrap",
      }}
    >
      <span>A</span>
      <span>r</span>
      <span>p</span>
      <span>e</span>
      <span>g</span>
      <span>g</span>
      <span>i</span>
      <span>o</span>

    </div>
  );
}
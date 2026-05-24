"use client";
import { useEffect, useRef } from "react";

export default function MouseFollower() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const handleMouseMove = (e) => {
      if (containerRef.current) {
        containerRef.current.style.setProperty("--x", `${e.clientX}px`);
        containerRef.current.style.setProperty("--y", `${e.clientY}px`);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-30 transition-none md:block hidden"
      style={{
        background: `radial-gradient(1000px circle at var(--x) var(--y), rgba(29, 78, 216, 0.15), transparent 80%)`,
        width: "100%",
        height: "100%",
      }}
    />
  );
}
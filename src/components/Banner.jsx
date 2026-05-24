"use client"; // <--- ADD THIS LINE RIGHT HERE

import React from "react";

function Banner({ setIsOpen }) {
  const handleScroll = (e, targetId) => {
    if (e && typeof e.preventDefault === "function") {
      e.preventDefault();
    }
    
    if (typeof setIsOpen === "function") {
      setIsOpen(false); 
    }

    const targetElement = document.getElementById(targetId);
    if (!targetElement) return;

    if (window.lenis) {
      window.lenis.scrollTo(targetElement, {
        offset: -80,
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <div id="home" className="flex items-center px-6 md:px-16 xl:px-35 py-32 md:py-48 lg:py-60 min-h-screen pt-32">
      <div>
        <p className="sub-text font2 font-semibold">Hi, my name is</p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mt-4 mb-3">Khan Anamul Haque.</h1>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-400">I build things for the web.</h1>
        <p className="text-gray-400 mt-7 text-base md:text-lg font-semibold leading-relaxed max-w-2xl">
          I&apos;m a Full-Stack MERN Developer specializing in building exceptional digital experiences. Currently, I&apos;m exploring <span className="text-[#10B981]">TypeScript</span> and <span className="text-[#10B981]">PostgreSQL</span> and focusing on building accessible, human-centered products.
        </p>

        <a href="#contact" onClick={(e) => handleScroll(e, "contact")}>
          <button className="font2 border-2 border-[#10B981] text-[#10B981] font-semibold px-5 py-3 rounded-sm mt-9 button">
            Get in Touch
          </button>
        </a>
      </div>
    </div>
  );
}

export default Banner;
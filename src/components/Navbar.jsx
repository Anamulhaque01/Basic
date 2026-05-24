"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef(null);

  // Unified scroll handler for clicks
  const handleScroll = (e, targetId) => {
    if (e && typeof e.preventDefault === "function") {
      e.preventDefault();
    }
    
    setIsOpen(false); // Instantly collapse the mobile dropdown drawer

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

  // Direct Mobile Touch Listener to bypass smooth-scroll hijacking
  useEffect(() => {
    const button = toggleRef.current;
    if (!button) return;

    const handleTouchStart = (e) => {
      // Stops the event from traveling up to Lenis / Scroll wrappers
      e.stopPropagation(); 
      setIsOpen((prev) => !prev);
    };

    button.addEventListener("touchstart", handleTouchStart, { passive: false });
    
    return () => {
      button.removeEventListener("touchstart", handleTouchStart);
    };
  }, []);

  return (
    <div 
      style={{ pointerEvents: "auto", isolation: "isolate" }}
      className="fixed top-0 left-0 right-0 w-full border-b bg-slate-800/80 backdrop-blur-md border-slate-700/50 shadow-md z-[99999]"
    >
      <div className="flex items-center justify-between p-5 max-w-[1600px] mx-auto px-6 md:px-16 xl:px-35">
        <a 
          href="#home" 
          onClick={(e) => handleScroll(e, "home")}
          className="text-[#10B981] font-bold text-lg cursor-pointer"
        >
          AH.
        </a>
        
        {/* Desktop Navigation View */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#work" onClick={(e) => handleScroll(e, "work")} className="text-white">
            <p className="nav-links">Work</p>
          </a>
          <a href="#skills" onClick={(e) => handleScroll(e, "skills")} className="text-white">
            <p className="nav-links">Skills</p>
          </a>
          <a href="#about" onClick={(e) => handleScroll(e, "about")} className="text-white">
            <p className="nav-links">About</p>
          </a>
          <a href="#contact" onClick={(e) => handleScroll(e, "contact")} className="text-white">
            <p className="nav-links">Contact</p>
          </a>
        </div>

        <div className="hidden md:block">
          <Link 
            href="https://drive.google.com/file/d/1hNuOX-tADd6B2FxQa_k9tgw669DBUUm8/view?usp=sharing" 
            className="mt-2 block font2 w-full border border-[#10B981] bg-[#10B981] text-[#0F172A] px-3 py-3 rounded-sm text-center font-semibold no-underline"
          >
            Resume
          </Link>
        </div>

        {/* Mobile Hamburger Toggle button */}
        <button 
          ref={toggleRef}
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden text-white focus:outline-none cursor-pointer p-4 block relative z-[999999]"
          style={{ touchAction: "manipulation", pointerEvents: "auto" }}
          aria-label="Toggle Menu"
        >
          <div className="w-6 h-6 relative pointer-events-none">
            {/* Close Icon (X) */}
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={2.5} 
              stroke="currentColor" 
              className={`w-6 h-6 absolute inset-0 transition-all duration-200 ${
                isOpen ? "scale-100 opacity-100 rotate-0" : "scale-0 opacity-0 rotate-90"
              }`}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
            
            {/* Hamburger Icon */}
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={2.5} 
              stroke="currentColor" 
              className={`w-6 h-6 absolute inset-0 transition-all duration-200 ${
                isOpen ? "scale-0 opacity-0 -rotate-90" : "scale-100 opacity-100 rotate-0"
              }`}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </div>
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {isOpen && (
        <div 
          data-lenis-prevent
          className="md:hidden bg-slate-900/98 backdrop-blur-lg border-b border-slate-700/50 px-6 py-6 flex flex-col gap-4 absolute top-full left-0 w-full shadow-2xl z-[99999]"
          style={{ pointerEvents: "auto" }}
        >
          <a href="#work" onClick={(e) => handleScroll(e, "work")} className="text-white text-lg font-medium hover:text-[#10B981] py-2 border-b border-slate-800/50 cursor-pointer">Work</a>
          <a href="#skills" onClick={(e) => handleScroll(e, "skills")} className="text-white text-lg font-medium hover:text-[#10B981] py-2 border-b border-slate-800/50 cursor-pointer">Skills</a>
          <a href="#about" onClick={(e) => handleScroll(e, "about")} className="text-white text-lg font-medium hover:text-[#10B981] py-2 border-b border-slate-800/50 cursor-pointer">About</a>
          <a href="#contact" onClick={(e) => handleScroll(e, "contact")} className="text-white text-lg font-medium hover:text-[#10B981] py-2 border-b border-slate-800/50 cursor-pointer">Contact</a>
          <Link 
            href="https://drive.google.com/file/d/1hNuOX-tADd6B2FxQa_k9tgw669DBUUm8/view?usp=sharing" 
            onClick={() => setIsOpen(false)}
            className="mt-2 block font2 w-full border border-[#10B981] bg-[#10B981] text-[#0F172A] px-3 py-3 rounded-sm text-center font-semibold no-underline"
          >
            Resume
          </Link>
        </div>
      )}
    </div>
  );
}

export default Navbar;
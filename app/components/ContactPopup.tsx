"use client";

import { useEffect, useState } from "react";
import ContactForm from "./ContactForm";

export default function ContactPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#join") {
        setIsOpen(true);
        // Prevent background scrolling when open
        document.body.style.overflow = "hidden";
      } else {
        setIsOpen(false);
        document.body.style.overflow = "auto";
      }
    };

    // Check initial hash on mount
    handleHashChange();

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      document.body.style.overflow = "auto"; // Clean up
    };
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0e0e0e]/95 backdrop-blur-sm px-4">
      <div className="relative w-full max-w-lg animate-in fade-in zoom-in duration-300">
        <button
          onClick={() => {
            window.location.hash = "";
          }}
          className="absolute -top-14 right-0 text-[#e4e2e1] hover:text-[#f4c430] transition-colors flex items-center gap-2 font-bold uppercase tracking-widest text-[14px]"
          style={{ fontFamily: "Lexend, sans-serif" }}
        >
          Close <span className="material-symbols-outlined text-[24px]">close</span>
        </button>
        <ContactForm
          onSuccess={() => {
            // Close the popup shortly after success message
            setTimeout(() => {
              window.location.hash = "";
            }, 1000);
          }}
        />
      </div>
    </div>
  );
}

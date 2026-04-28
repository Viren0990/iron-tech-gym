"use client";

import React, { useState } from "react";

export default function ContactForm({ onSuccess }: { onSuccess?: () => void }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitted(false);
      if (onSuccess) onSuccess();
    }, 2500);
  };

  if (submitted) {
    return (
      <div className="bg-[#1b1c1c] p-8 border border-[#2a2a2a] text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center justify-center h-full min-h-[400px]">
        <span className="material-symbols-outlined text-[64px] text-[#f4c430] mb-6">check_circle</span>
        <h3
          className="text-[28px] font-bold text-[#e4e2e1] mb-2 uppercase"
          style={{ fontFamily: "Lexend, sans-serif" }}
        >
          Application Received
        </h3>
        <p className="text-[#d1c5ad] text-lg" style={{ fontFamily: "Inter, sans-serif" }}>
          An elite coach will contact you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[#1b1c1c] p-8 border border-[#2a2a2a] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] w-full">
      <h3
        className="text-[32px] font-bold text-[#e4e2e1] uppercase mb-2"
        style={{ fontFamily: "Lexend, sans-serif" }}
      >
        Step Into The <span className="text-[#f4c430]">Iron</span>
      </h3>
      <p
        className="text-[#d1c5ad] mb-8 text-[16px]"
        style={{ fontFamily: "Inter, sans-serif" }}
      >
        Leave your details below. We'll set up your free trial and consultation.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div>
          <label
            className="block text-[12px] font-bold text-[#f4c430] uppercase tracking-widest mb-2"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Full Name
          </label>
          <input
            required
            type="text"
            className="w-full bg-[#131313] border border-[#2a2a2a] text-[#e4e2e1] p-4 focus:outline-none focus:border-[#f4c430] transition-colors"
            placeholder="Rahul Sharma"
            style={{ fontFamily: "Inter, sans-serif" }}
          />
        </div>
        <div>
          <label
            className="block text-[12px] font-bold text-[#f4c430] uppercase tracking-widest mb-2"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Phone Number
          </label>
          <input
            required
            type="tel"
            className="w-full bg-[#131313] border border-[#2a2a2a] text-[#e4e2e1] p-4 focus:outline-none focus:border-[#f4c430] transition-colors"
            placeholder="+91 98765 43210"
            style={{ fontFamily: "Inter, sans-serif" }}
          />
        </div>
        <div>
          <label
            className="block text-[12px] font-bold text-[#f4c430] uppercase tracking-widest mb-2"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Primary Goal
          </label>
          <div className="relative">
            <select
              required
              className="w-full bg-[#131313] border border-[#2a2a2a] text-[#e4e2e1] p-4 focus:outline-none focus:border-[#f4c430] transition-colors appearance-none"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              <option value="">Select a goal</option>
              <option value="fat_loss">Fat Loss</option>
              <option value="muscle_gain">Muscle Gain / Hypertrophy</option>
              <option value="strength">Raw Strength / Powerlifting</option>
              <option value="conditioning">Athletic Conditioning</option>
            </select>
            <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-[#f4c430] pointer-events-none">
              expand_more
            </span>
          </div>
        </div>
        <button
          type="submit"
          className="mt-6 w-full text-[14px] font-bold bg-[#f4c430] text-[#695200] px-6 py-5 uppercase tracking-wider hover:brightness-110 transition-all shadow-[4px_4px_0px_0px_#000]"
          style={{
            fontFamily: "Lexend, sans-serif",
            clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)",
          }}
        >
          Submit Application
        </button>
      </form>
    </div>
  );
}

export default function ProgramsSection() {
  return (
    <section className="py-[128px] w-full max-w-[1280px] mx-auto px-16" id="programs">
      <div className="flex justify-between items-end mb-16">
        <div>
          <h2
            className="text-[48px] font-bold leading-[1.1] tracking-[-0.02em] text-[#e4e2e1] uppercase mb-4"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Training <span className="text-[#9a907a]">Programs</span>
          </h2>
          <p
            className="text-[18px] leading-[1.6] text-[#d1c5ad] max-w-2xl"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Disciplined regimens designed to break plateaus and build ultimate athletic capacity.
          </p>
        </div>
        <a
          href="#programs"
          className="hidden md:flex text-[14px] font-bold bg-[#131313] text-[#f4c430] px-6 py-3 uppercase tracking-widest hover:bg-[#2a2a2a] transition-all border border-[#2a2a2a] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          style={{ fontFamily: "Lexend, sans-serif" }}
        >
          Explore All Programs
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Large Feature Card */}
        <div className="md:col-span-8 group relative bg-[#1b1c1c] border border-[#2a2a2a] overflow-hidden min-h-[400px] flex flex-col justify-end p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform duration-300">
          <img
            alt="Intense strength training session with a barbell in a moody, industrial gym setting"
            className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity mix-blend-luminosity group-hover:scale-105 duration-700"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDV7boug7AazSlUlJV2Q6L3MhXaDirJMffUmmoMljtnaun0ibBPqi5gUNDSO7QbC47Lryu4aKlpxNrd60_7Lp4Prav6-C4DXVsc3ctziqTY7HWTXFwA4kSKYa1thaU5aPOPNvJ8hUy1etwZ8wM0USP1mfHw7mZJ9lA92izdFOg0JwEbFFFxb3oRm0rls47uLq7iVW72o-9BLukXosLdo4EeJiEvdFU7efFttAgSq5zZIbZWz4SAua6HOA2PaDw47xtBJTrW-3mllmQ"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131313]/90 via-[#131313]/40 to-transparent"></div>
          <div className="relative z-10">
            <span
              className="inline-block text-[#f4c430] text-[14px] font-semibold leading-none uppercase tracking-widest mb-3"
              style={{ fontFamily: "Lexend, sans-serif" }}
            >
              Powerlifting
            </span>
            <h3
              className="text-[32px] font-bold leading-[1.2] text-[#e4e2e1] uppercase mb-3"
              style={{ fontFamily: "Lexend, sans-serif" }}
            >
              Raw Strength Protocol
            </h3>
            <p
              className="text-[16px] leading-[1.6] text-[#d1c5ad] max-w-md mb-6"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Build foundational power through progressive overload on the big three: Squat, Bench, and Deadlift.
            </p>
            <a 
              href="#join"
              className="mt-2 w-fit inline-flex text-[14px] font-bold bg-[#f4c430] text-[#695200] px-6 py-3 uppercase tracking-wider hover:brightness-110 transition-all shadow-[4px_4px_0px_0px_#000] items-center gap-2" 
              style={{ fontFamily: "Lexend, sans-serif", clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)" }}
            >
              Join Powerlifting
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </a>
          </div>
        </div>

        {/* Small Stacked Cards */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <div className="flex-1 group relative bg-[#1b1c1c] border border-[#2a2a2a] overflow-hidden p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform duration-300 flex flex-col justify-between">
            <img
              alt="Close up of battle ropes on a dark gym floor with dramatic side lighting"
              className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGmvhJGQb70PTRQl6fu1ewIA-8DNHw4XmZUmp1znnyXQFtIH48nP-P1lyUnR420zPzbNBgCemxvW_wgO43YjBA4zLWU9DPD4-hAa_XtrDuOUL-SBGvX2KNujbVBS4xfcHmF7FTOE0xEpjwaZD2jO2rYR0L9Kj6aH6A3iJOgIyP6a3RqqzUYcxhiyIVKelzHsyymiaU4xpyJvsES80x1kyMDi2VRTZCxzIsAxF9BOzqBDLoYP3wO0G0_RpTZC7WumSECShDHlmyu9w"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131313]/90 to-[#131313]/20"></div>
            <div className="relative z-10">
              <span
                className="inline-block text-[#f4c430] text-[14px] font-semibold leading-none uppercase tracking-widest mb-2"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                Conditioning
              </span>
              <h3
                className="text-xl font-bold text-[#e4e2e1] uppercase mb-2"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                Engine Builder
              </h3>
              <p
                className="text-sm text-[#d1c5ad] mb-4"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                High-intensity interval work to maximize VO2 max.
              </p>
              <a href="#join" className="inline-flex items-center gap-2 text-[12px] font-bold text-[#f4c430] uppercase tracking-widest hover:text-[#ffe3a1] transition-colors" style={{ fontFamily: "Lexend, sans-serif" }}>
                Start Conditioning <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
          </div>

          <div className="flex-1 group relative bg-[#1b1c1c] border border-[#2a2a2a] overflow-hidden p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform duration-300 flex flex-col justify-between">
            <img
              alt="Gymnastic rings hanging in a dark, modern functional fitness facility"
              className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-luminosity"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrrl0QH_RErfAddmDcNdL3iub0sGee51lnwzh5xFLUfIqmdhHsw8sbA2mPYqgL5bLzT03QwFiPJ9oNzgQz6AkY9CZhWU6DxUAbc5zFP11hEnx_K6YwXjxi1oMTm4WVmW-65nzYigYpxia-xIqTTyVooS_aYmnxYYCD7YrjzFYf3ABJyUGK8hl3Btmt7oVhAZ7bJt0A5vLQHVocydEtmoT5Q89CNPIwi_xzuQP3fH1NI9GOS7DwntDY2IhzN6UzGs4Qd00pv23fnv4"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131313]/90 to-[#131313]/20"></div>
            <div className="relative z-10">
              <span
                className="inline-block text-[#f4c430] text-[14px] font-semibold leading-none uppercase tracking-widest mb-2"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                Mobility
              </span>
              <h3
                className="text-xl font-bold text-[#e4e2e1] uppercase mb-2"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                Tactical Recovery
              </h3>
              <p
                className="text-sm text-[#d1c5ad] mb-4"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Active recovery and joint prep for peak performance.
              </p>
              <a href="#join" className="inline-flex items-center gap-2 text-[12px] font-bold text-[#f4c430] uppercase tracking-widest hover:text-[#ffe3a1] transition-colors" style={{ fontFamily: "Lexend, sans-serif" }}>
                Start Mobility <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

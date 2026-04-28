export default function MembershipPlansSection() {
  return (
    <section className="py-[128px] w-full max-w-[1280px] mx-auto px-16" id="memberships">
      <div className="text-center mb-16">
        <h2
          className="text-[48px] font-bold leading-[1.1] tracking-[-0.02em] text-[#e4e2e1] uppercase mb-4"
          style={{ fontFamily: "Lexend, sans-serif" }}
        >
          Join The <span className="text-[#9a907a]">Ranks</span>
        </h2>
        <p
          className="text-[18px] leading-[1.6] text-[#d1c5ad] max-w-2xl mx-auto"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Select your level of commitment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {/* Basic Plan */}
        <div className="bg-[#1b1c1c] border border-[#2a2a2a] p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col">
          <h3
            className="text-[32px] font-bold leading-[1.2] text-[#e4e2e1] uppercase mb-1"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Base Camp
          </h3>
          <p className="text-[12px] font-bold text-[#f4c430] tracking-widest uppercase mb-4" style={{ fontFamily: "Lexend, sans-serif" }}>Monthly</p>
          <div className="flex items-baseline gap-1 mb-6">
            <span
              className="text-[48px] font-extrabold tracking-[-0.04em] text-[#e4e2e1] leading-none"
              style={{ fontFamily: "Lexend, sans-serif" }}
            >
              ₹1,500
            </span>
            <span
              className="text-[16px] leading-[1.6] text-[#d1c5ad]"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              /month
            </span>
          </div>
          <ul
            className="text-[16px] leading-[1.6] text-[#d1c5ad] space-y-4 mb-8 flex-grow"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#f4c430]">check</span> Full facility access
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#f4c430]">check</span> Open gym hours
            </li>
            <li className="flex items-center gap-3 text-[#d1c5ad]/50">
              <span className="material-symbols-outlined">close</span> Group classes
            </li>
          </ul>
          <a
            href="#join"
            className="w-full inline-block text-center text-[14px] font-semibold leading-[1.0] border border-[#2a2a2a] bg-[#1b1c1c] text-[#e4e2e1] px-6 py-4 uppercase tracking-wider hover:bg-[#1f2020] transition-all [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,0_100%)]"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Select Base
          </a>
        </div>

        {/* Elite Plan (Highlighted) */}
        <div className="bg-[#131313] border-2 border-[#f4c430] p-8 shadow-[8px_8px_0px_0px_#f4c430] flex flex-col relative -translate-y-4">
          <div
            className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#f4c430] text-[#695200] px-4 py-1 text-xs font-semibold uppercase tracking-widest"
            style={{ fontFamily: "Lexend, sans-serif", lineHeight: "1.0" }}
          >
            Most Popular
          </div>
          <h3
            className="text-[32px] font-bold leading-[1.2] text-[#f4c430] uppercase mb-1"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Elite Access
          </h3>
          <p className="text-[12px] font-bold text-[#e4e2e1] tracking-widest uppercase mb-4" style={{ fontFamily: "Lexend, sans-serif" }}>Half Yearly</p>
          <div className="flex items-baseline gap-1 mb-6">
            <span
              className="text-[48px] font-extrabold tracking-[-0.04em] text-[#e4e2e1] leading-none"
              style={{ fontFamily: "Lexend, sans-serif" }}
            >
              ₹4,500
            </span>
            <span
              className="text-[16px] leading-[1.6] text-[#d1c5ad]"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              /half year
            </span>
          </div>
          <ul
            className="text-[16px] leading-[1.6] text-[#d1c5ad] space-y-4 mb-8 flex-grow"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#f4c430]">check</span> Full facility access
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#f4c430]">check</span> Unlimited group classes
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#f4c430]">check</span> 1 PT session / month
            </li>
          </ul>
          <a
            href="#join"
            className="w-full inline-block text-center text-[14px] font-semibold leading-[1.0] bg-[#f4c430] text-[#695200] px-6 py-4 uppercase tracking-wider hover:brightness-110 transition-all [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,0_100%)]"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Join Elite
          </a>
        </div>

        {/* Pro Plan */}
        <div className="bg-[#1b1c1c] border border-[#2a2a2a] p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col">
          <h3
            className="text-[32px] font-bold leading-[1.2] text-[#e4e2e1] uppercase mb-1"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Ironclad
          </h3>
          <p className="text-[12px] font-bold text-[#f4c430] tracking-widest uppercase mb-4" style={{ fontFamily: "Lexend, sans-serif" }}>Yearly</p>
          <div className="flex items-baseline gap-1 mb-6">
            <span
              className="text-[48px] font-extrabold tracking-[-0.04em] text-[#e4e2e1] leading-none"
              style={{ fontFamily: "Lexend, sans-serif" }}
            >
              ₹9,000
            </span>
            <span
              className="text-[16px] leading-[1.6] text-[#d1c5ad]"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              /year
            </span>
          </div>
          <ul
            className="text-[16px] leading-[1.6] text-[#d1c5ad] space-y-4 mb-8 flex-grow"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#f4c430]">check</span> Everything in Elite
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#f4c430]">check</span> Dedicated locker
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#f4c430]">check</span> Weekly PT sessions
            </li>
          </ul>
          <a
            href="#join"
            className="w-full inline-block text-center text-[14px] font-semibold leading-[1.0] border border-[#2a2a2a] bg-[#1b1c1c] text-[#e4e2e1] px-6 py-4 uppercase tracking-wider hover:bg-[#1f2020] transition-all [clip-path:polygon(0_0,calc(100%-12px)_0,100%_12px,100%_100%,0_100%)]"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Select Ironclad
          </a>
        </div>
      </div>
    </section>
  );
}

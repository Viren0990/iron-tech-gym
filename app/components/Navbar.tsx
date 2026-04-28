export default function Navbar() {
  return (
    <nav className="bg-zinc-950 flex justify-between items-center w-full px-8 h-20 shadow-[0px_4px_0px_0px_rgba(0,0,0,1)] z-50 sticky top-0 border-b border-zinc-800">
      {/* Logo */}
      <div className="text-2xl font-black text-yellow-500 tracking-widest"
           style={{ fontFamily: "Lexend, sans-serif" }}>
        IRON &amp; ELITE
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex gap-8 items-center h-full">
        {["Programs", "Trainers", "Memberships", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="font-black uppercase tracking-tighter text-zinc-400 hover:text-white hover:bg-zinc-900 transition-all duration-150 h-full flex items-center px-4 hover:-translate-y-0.5"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            {item}
          </a>
        ))}
      </div>

      {/* CTA Button */}
      <div>
        <a
          href="#join"
          className="inline-block text-sm font-semibold bg-[#f4c430] text-[#695200] px-6 py-3 uppercase tracking-wider hover:brightness-110 transition-all shadow-[4px_4px_0px_0px_#000]"
          style={{
            fontFamily: "Lexend, sans-serif",
            clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)",
          }}
        >
          JOIN NOW
        </a>
      </div>
    </nav>
  );
}

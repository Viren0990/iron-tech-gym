export default function Footer() {
  return (
    <footer className="bg-zinc-950 flex flex-col md:flex-row justify-between items-center w-full px-12 py-12 gap-8 border-t border-zinc-800">
      <div
        className="text-lg font-black text-yellow-500"
        style={{ fontFamily: "Lexend, sans-serif" }}
      >
        IRON &amp; ELITE
      </div>
      <div className="flex flex-wrap justify-center gap-6">
        {["Privacy Policy", "Terms of Service", "Affiliates", "Careers"].map((link) => (
          <a
            key={link}
            href="#"
            className="text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-yellow-400 hover:scale-105 transition-all"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            {link}
          </a>
        ))}
      </div>
      <div className="flex flex-col items-center md:items-end gap-2">
        <div
          className="text-xs font-bold uppercase tracking-widest text-zinc-400"
          style={{ fontFamily: "Lexend, sans-serif" }}
        >
          Contact Us: +91 98765 43210 | info@ironandelite.in
        </div>
        <div
          className="text-xs font-bold uppercase tracking-widest text-zinc-500"
          style={{ fontFamily: "Lexend, sans-serif" }}
        >
          © 2024 IRON &amp; ELITE. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}

export default function HeroSection() {
  return (
    <header
      className="relative w-full flex items-end pb-24 border-b border-[#2a2a2a] overflow-hidden"
      style={{ height: "calc(100dvh - 80px)" }}
    >
      {/* Background Image + Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          alt="Athlete performing a heavy deadlift in a dark, gritty gym with dramatic lighting highlighting chalk dust in the air"
          className="w-full h-full object-cover object-[center_35%] opacity-40 mix-blend-luminosity"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-BVU2jYIAb9N8r78BWI3UHIWext_jN9OIJkrrwNpgVOJb9avvoP9HjPg6aOoIpkd74duB2DkksxHf2BTXuaeWn_O_gIXaqbX1ZJJiEwYHHQDTsPEHnmf7rjZeMabiLowPpdYb_8IZ2-l7PxrusyrDgeWRMlBJzSV5qSff65-opcCjVsX_-PMRXk6LMsTFgWNAcE2P-eSe9YEllomOjIzEPwx9fbVdhpoPjdpWKrXxnZY-goQoSdXNzhNTaS_6Z2ib1lJ0BmvKHmY"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-[#131313cc] to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <span
            className="inline-block px-3 py-1 border border-[#f4c430] text-[#f4c430] text-xs font-semibold uppercase tracking-widest mb-6 bg-[#131313]/50 backdrop-blur-sm"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Elite Performance
          </span>

          {/* Headline */}
          <h1
            className="text-[clamp(48px,6vw,80px)] leading-none tracking-[-0.04em] font-extrabold text-[#e4e2e1] mb-6 uppercase"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Forge Your <br />
            <span className="text-[#f4c430]">Legacy</span>
          </h1>

          {/* Subtext */}
          <p
            className="text-lg leading-relaxed text-[#d1c5ad] max-w-xl mb-10"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Lose fat. Build muscle. Get real results in 90 days.
          </p>

          {/* CTAs */}
          <div className="flex gap-4 flex-wrap">
            <a
              href="#join"
              className="inline-block text-sm font-semibold bg-[#f4c430] text-[#695200] px-8 py-4 uppercase tracking-wider hover:brightness-110 transition-all shadow-[4px_4px_0px_0px_#000]"
              style={{
                fontFamily: "Lexend, sans-serif",
                clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)",
              }}
            >
              Start Free Trial
            </a>
            <a
              href="#programs"
              className="text-sm font-semibold border border-[#2a2a2a] bg-[#1b1c1c]/50 backdrop-blur text-[#e4e2e1] px-8 py-4 uppercase tracking-wider hover:bg-[#2a2a2a] transition-all"
              style={{
                fontFamily: "Lexend, sans-serif",
                clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)",
              }}
            >
              Explore Programs
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

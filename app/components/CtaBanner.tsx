export default function CtaBanner({
  headline,
  subtext,
  buttonText,
}: {
  headline: string;
  subtext: string;
  buttonText: string;
}) {
  return (
    <section className="py-20 w-full bg-[#f4c430] border-y border-[#2a2a2a] text-center px-8 relative overflow-hidden">
      {/* Background texture/pattern overlay for grit */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>
      
      <div className="max-w-3xl mx-auto flex flex-col items-center relative z-10">
        <h2
          className="text-[40px] md:text-[56px] font-extrabold leading-[1.0] tracking-[-0.04em] text-[#131313] uppercase mb-4"
          style={{ fontFamily: "Lexend, sans-serif" }}
        >
          {headline}
        </h2>
        <p
          className="text-[18px] md:text-[20px] font-semibold leading-[1.6] text-[#3d2e00] mb-8 max-w-2xl"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          {subtext}
        </p>
        <a
          href="#join"
          className="inline-block text-sm font-bold bg-[#131313] text-[#f4c430] px-12 py-5 uppercase tracking-widest hover:bg-[#2a2a2a] transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,0.3)]"
          style={{
            fontFamily: "Lexend, sans-serif",
            clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)",
          }}
        >
          {buttonText}
        </a>
      </div>
    </section>
  );
}

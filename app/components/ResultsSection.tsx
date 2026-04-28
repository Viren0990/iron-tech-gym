export default function ResultsSection() {
  return (
    <section className="py-[128px] w-full max-w-[1280px] mx-auto px-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Image */}
        <div className="relative w-full aspect-square border border-[#2a2a2a] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-[#1b1c1c] overflow-hidden group">
          <img
            alt="Dramatic transformation and training result showcasing elite fitness"
            className="w-full h-full object-cover mix-blend-luminosity opacity-80 group-hover:opacity-100 transition-opacity duration-500"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9DXnEypjEVv4I5a81y4jzBcUEEMGfTEvbrvqf4ZDYoyhbbFMkz6_KRjGSpw1T8SF31ya2nvDN7NT3kfxA5aOfq5sh_vb9zaaJloCAHssMZ2Qg547snRIEnFCWV-qbc_-qXqyf8CV36Swq-rJ5eVpBVh3Y49cNY3PnFSTGb9NOnvNvZbp_2Vz__rNC_afqMnjLKYVOutIlpEbIlVJypakcElLMh53jO8KcKX7su3CKQY9Oe50DPqPREV5CPqSpmc1Rzo_1y3tpP3w"
          />
          <div className="absolute bottom-6 left-6 flex gap-4">
            <span
              className="bg-[#0e0e0e] text-[#e4e2e1] text-[14px] font-semibold leading-[1.0] px-6 py-3 uppercase tracking-widest border border-[#2a2a2a] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              style={{ fontFamily: "Lexend, sans-serif" }}
            >
              Before
            </span>
            <span
              className="bg-[#f4c430] text-[#695200] text-[14px] font-semibold leading-[1.0] px-6 py-3 uppercase tracking-widest shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              style={{ fontFamily: "Lexend, sans-serif" }}
            >
              After
            </span>
          </div>
        </div>

        {/* Right: Stats */}
        <div className="flex flex-col justify-center">
          <span
            className="inline-block text-[#f4c430] text-[14px] font-semibold leading-[1.0] uppercase tracking-widest mb-4"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Proven Results
          </span>
          <h2
            className="text-[48px] font-bold leading-[1.1] tracking-[-0.02em] text-[#e4e2e1] uppercase mb-6"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Numbers That <br />
            <span className="text-[#f4c430]">Speak</span>
          </h2>
          <p
            className="text-[18px] leading-[1.6] text-[#d1c5ad] mb-12 max-w-lg"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            We don't just promise results; we engineer them. Our community of dedicated athletes proves that the Iron &amp; Elite methodology creates undeniable transformations.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="border-l-4 border-[#f4c430] pl-6">
              <div
                className="text-[64px] font-extrabold tracking-[-0.04em] text-[#e4e2e1] mb-2 leading-none"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                500<span className="text-[#f4c430]">+</span>
              </div>
              <div
                className="text-[14px] font-semibold leading-[1.0] text-[#d1c5ad] uppercase tracking-widest mt-2"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                Members
              </div>
            </div>

            <div className="border-l-4 border-[#f4c430] pl-6">
              <div
                className="text-[64px] font-extrabold tracking-[-0.04em] text-[#e4e2e1] mb-2 leading-none"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                4.8<span className="text-[#f4c430] text-4xl align-top">⭐</span>
              </div>
              <div
                className="text-[14px] font-semibold leading-[1.0] text-[#d1c5ad] uppercase tracking-widest mt-2"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                Rating
              </div>
            </div>

            <div className="border-l-4 border-[#f4c430] pl-6">
              <div
                className="text-[64px] font-extrabold tracking-[-0.04em] text-[#e4e2e1] mb-2 leading-none"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                10<span className="text-[#f4c430]">+</span>
              </div>
              <div
                className="text-[14px] font-semibold leading-[1.0] text-[#d1c5ad] uppercase tracking-widest mt-2"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                Trainers
              </div>
            </div>

            <div className="border-l-4 border-[#f4c430] pl-6">
              <div
                className="text-[64px] font-extrabold tracking-[-0.04em] text-[#e4e2e1] mb-2 leading-none"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                100<span className="text-[#f4c430]">%</span>
              </div>
              <div
                className="text-[14px] font-semibold leading-[1.0] text-[#d1c5ad] uppercase tracking-widest mt-2"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                Commitment
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

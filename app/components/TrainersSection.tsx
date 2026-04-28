export default function TrainersSection() {
  return (
    <section className="py-[128px] w-full bg-[#0e0e0e] border-y border-[#2a2a2a]" id="trainers">
      <div className="max-w-[1280px] mx-auto px-16">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span
            className="inline-block text-[#f4c430] text-[14px] font-semibold uppercase tracking-widest mb-4"
            style={{ fontFamily: "Lexend, sans-serif", lineHeight: "1.0" }}
          >
            Elite Coaching Staff
          </span>
          <h2
            className="text-[48px] font-bold leading-[1.1] tracking-[-0.02em] text-[#e4e2e1] uppercase mb-6"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Meet Our <span className="text-[#f4c430]">Trainers</span>
          </h2>
          <p
            className="text-[18px] leading-[1.6] text-[#d1c5ad]"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Industry veterans, former athletes, and discipline specialists dedicated to pushing you beyond your perceived limits.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Trainer 1 */}
          <div className="bg-[#131313] border border-[#2a2a2a] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group">
            <div className="relative h-[400px] w-full overflow-hidden border-b border-[#2a2a2a]">
              <img
                alt="Portrait of a muscular Indian male fitness trainer in a dark gym environment looking intensely at the camera"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                src="/trainers/indian_trainer_1_1777368111497.png"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131313]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="p-6">
              <h3
                className="text-[32px] font-bold leading-[1.2] text-[#e4e2e1] uppercase mb-1"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                Arjun Singh
              </h3>
              <p
                className="text-[14px] font-semibold leading-[1.0] text-[#f4c430] uppercase tracking-widest mb-3 mt-2"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                Strength &amp; Conditioning
              </p>
              <div className="flex flex-col gap-2 mb-4 border-b border-[#2a2a2a] pb-4">
                <span className="text-[13px] font-medium text-[#e4e2e1] flex items-center gap-2" style={{ fontFamily: "Inter, sans-serif" }}>
                  <span className="material-symbols-outlined text-[16px] text-[#f4c430]">verified</span>
                  Certified Strength Coach
                </span>
                <span className="text-[13px] font-medium text-[#e4e2e1] flex items-center gap-2" style={{ fontFamily: "Inter, sans-serif" }}>
                  <span className="material-symbols-outlined text-[16px] text-[#f4c430]">schedule</span>
                  8+ Years Experience
                </span>
              </div>
              <p
                className="text-[16px] leading-[1.6] text-[#d1c5ad] line-clamp-3"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Former competitive powerlifter specializing in absolute strength development and structural mechanics. Arjun builds unbreakable foundations.
              </p>
            </div>
          </div>

          {/* Trainer 2 */}
          <div className="bg-[#131313] border border-[#2a2a2a] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group">
            <div className="relative h-[400px] w-full overflow-hidden border-b border-[#2a2a2a]">
              <img
                alt="Portrait of a focused Indian female trainer with braided hair in a dimly lit industrial gym setting"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                src="/trainers/indian_trainer_2_1777368131085.png"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131313]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="p-6">
              <h3
                className="text-[32px] font-bold leading-[1.2] text-[#e4e2e1] uppercase mb-1"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                Priya Sharma
              </h3>
              <p
                className="text-[14px] font-semibold leading-[1.0] text-[#f4c430] uppercase tracking-widest mb-3 mt-2"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                Hypertrophy &amp; Aesthetics
              </p>
              <div className="flex flex-col gap-2 mb-4 border-b border-[#2a2a2a] pb-4">
                <span className="text-[13px] font-medium text-[#e4e2e1] flex items-center gap-2" style={{ fontFamily: "Inter, sans-serif" }}>
                  <span className="material-symbols-outlined text-[16px] text-[#f4c430]">verified</span>
                  Elite Hypertrophy Specialist
                </span>
                <span className="text-[13px] font-medium text-[#e4e2e1] flex items-center gap-2" style={{ fontFamily: "Inter, sans-serif" }}>
                  <span className="material-symbols-outlined text-[16px] text-[#f4c430]">schedule</span>
                  6+ Years Experience
                </span>
              </div>
              <p
                className="text-[16px] leading-[1.6] text-[#d1c5ad] line-clamp-3"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Expert in metabolic conditioning and muscle architecture. Priya's programming is brutal but precise, designed for maximum adaptation.
              </p>
            </div>
          </div>

          {/* Trainer 3 */}
          <div className="bg-[#131313] border border-[#2a2a2a] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group">
            <div className="relative h-[400px] w-full overflow-hidden border-b border-[#2a2a2a]">
              <img
                alt="Portrait of a male athletic coach standing confidently in front of gym equipment with dramatic lighting"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                src="/trainers/indian_trainer_3_1777368152559.png"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131313]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="p-6">
              <h3
                className="text-[32px] font-bold leading-[1.2] text-[#e4e2e1] uppercase mb-1"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                Vikram Reddy
              </h3>
              <p
                className="text-[14px] font-semibold leading-[1.0] text-[#f4c430] uppercase tracking-widest mb-3 mt-2"
                style={{ fontFamily: "Lexend, sans-serif" }}
              >
                Tactical Fitness
              </p>
              <div className="flex flex-col gap-2 mb-4 border-b border-[#2a2a2a] pb-4">
                <span className="text-[13px] font-medium text-[#e4e2e1] flex items-center gap-2" style={{ fontFamily: "Inter, sans-serif" }}>
                  <span className="material-symbols-outlined text-[16px] text-[#f4c430]">verified</span>
                  Tactical Conditioning Expert
                </span>
                <span className="text-[13px] font-medium text-[#e4e2e1] flex items-center gap-2" style={{ fontFamily: "Inter, sans-serif" }}>
                  <span className="material-symbols-outlined text-[16px] text-[#f4c430]">schedule</span>
                  10+ Years Experience
                </span>
              </div>
              <p
                className="text-[16px] leading-[1.6] text-[#d1c5ad] line-clamp-3"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                Special operations veteran bringing military-grade conditioning to the civilian world. Focuses on functional capacity under extreme stress.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

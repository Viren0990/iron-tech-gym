import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section className="py-[128px] w-full max-w-[1280px] mx-auto px-16" id="contact">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Info */}
        <div>
          <span
            className="inline-block text-[#f4c430] text-[14px] font-semibold leading-[1.0] uppercase tracking-widest mb-4"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Take Action
          </span>
          <h2
            className="text-[48px] font-bold leading-[1.1] tracking-[-0.02em] text-[#e4e2e1] uppercase mb-6"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Ready To <br />
            <span className="text-[#f4c430]">Commit?</span>
          </h2>
          <p
            className="text-[18px] leading-[1.6] text-[#d1c5ad] mb-12"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Stop making excuses. The only thing standing between you and your elite self is action. Fill out the form, and let's get to work.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-6 text-[#e4e2e1]">
              <div className="w-12 h-12 flex items-center justify-center bg-[#1b1c1c] border border-[#2a2a2a] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <span className="material-symbols-outlined text-[#f4c430]">location_on</span>
              </div>
              <span className="text-[18px]" style={{ fontFamily: "Inter, sans-serif" }}>
                123 Iron Avenue, Koregaon Park, Pune
              </span>
            </div>
            <div className="flex items-center gap-6 text-[#e4e2e1]">
              <div className="w-12 h-12 flex items-center justify-center bg-[#1b1c1c] border border-[#2a2a2a] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <span className="material-symbols-outlined text-[#f4c430]">phone</span>
              </div>
              <span className="text-[18px]" style={{ fontFamily: "Inter, sans-serif" }}>
                +91 98765 43210
              </span>
            </div>
            <div className="flex items-center gap-6 text-[#e4e2e1]">
              <div className="w-12 h-12 flex items-center justify-center bg-[#1b1c1c] border border-[#2a2a2a] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <span className="material-symbols-outlined text-[#f4c430]">mail</span>
              </div>
              <span className="text-[18px]" style={{ fontFamily: "Inter, sans-serif" }}>
                train@ironandelite.com
              </span>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

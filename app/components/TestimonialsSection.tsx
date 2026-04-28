export default function TestimonialsSection() {
  return (
    <section className="py-[128px] w-full bg-[#0e0e0e] border-y border-[#2a2a2a]">
      <div className="max-w-[1280px] mx-auto px-16">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span
            className="inline-block text-[#f4c430] text-[14px] font-semibold leading-[1.0] uppercase tracking-widest mb-4"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Member Stories
          </span>
          <h2
            className="text-[48px] font-bold leading-[1.1] tracking-[-0.02em] text-[#e4e2e1] uppercase mb-6"
            style={{ fontFamily: "Lexend, sans-serif" }}
          >
            Built By <span className="text-[#f4c430]">Iron</span>
          </h2>
          <p
            className="text-[18px] leading-[1.6] text-[#d1c5ad]"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Real results from our dedicated community of athletes who put in the work.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Testimonial 1 */}
          <div className="bg-[#131313] border border-[#2a2a2a] p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full overflow-hidden mb-6 border-2 border-[#f4c430]">
              <img
                alt="Portrait of Rahul K., a member of Iron & Elite"
                className="w-full h-full object-cover grayscale"
                src="/members/indian_member_1_1777368775463.png"
              />
            </div>
            <p
              className="text-[16px] leading-[1.6] text-[#d1c5ad] mb-6 italic flex-grow"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              "Lost 8kg in 3 months. The community here is unmatched and the programming actually works."
            </p>
            <h3
              className="text-xl font-bold leading-[1.2] text-[#e4e2e1] uppercase"
              style={{ fontFamily: "Lexend, sans-serif" }}
            >
              - Rahul K.
            </h3>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-[#131313] border border-[#2a2a2a] p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full overflow-hidden mb-6 border-2 border-[#f4c430]">
              <img
                alt="Portrait of Neha V., a member of Iron & Elite"
                className="w-full h-full object-cover grayscale"
                src="/members/indian_member_2_1777368791019.png"
              />
            </div>
            <p
              className="text-[16px] leading-[1.6] text-[#d1c5ad] mb-6 italic flex-grow"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              "Stronger than I've ever been. The coaches at Iron & Elite pushed me past my limits."
            </p>
            <h3
              className="text-xl font-bold leading-[1.2] text-[#e4e2e1] uppercase"
              style={{ fontFamily: "Lexend, sans-serif" }}
            >
              - Neha V.
            </h3>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-[#131313] border border-[#2a2a2a] p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full overflow-hidden mb-6 border-2 border-[#f4c430]">
              <img
                alt="Portrait of Rohan D., a member of Iron & Elite"
                className="w-full h-full object-cover grayscale"
                src="/members/indian_member_3_1777368810151.png"
              />
            </div>
            <p
              className="text-[16px] leading-[1.6] text-[#d1c5ad] mb-6 italic flex-grow"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              "The best investment I've made for my health. Elite facility and elite coaching."
            </p>
            <h3
              className="text-xl font-bold leading-[1.2] text-[#e4e2e1] uppercase"
              style={{ fontFamily: "Lexend, sans-serif" }}
            >
              - Rohan D.
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}

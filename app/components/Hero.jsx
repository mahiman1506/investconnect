export default function HeroSection() {
  return (
    <section className="w-full bg-[#0A0F1F] text-white py-24">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        {/* ---------- LEFT CONTENT ---------- */}
        <div className="md:w-1/2 space-y-6">
          <h1
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
            data-testid="text-hero-title"
          >
            Bridge the Gap Between{" "}
            <span className="text-[#FFE27A]">Investors</span> and{" "}
            <span className="text-[#FFE27A]">Entrepreneurs</span>
          </h1>

          <div className="flex gap-4 pt-2">
            {/* Investor Button (Gold) */}
            <button
              className="px-6 py-3 rounded-lg bg-[#D4AF37] text-black font-semibold 
      hover:bg-[#F0D675] transition-all duration-200 shadow-[0_0_10px_#D4AF37AA]"
            >
              I'm an Investor
            </button>

            {/* Entrepreneur Button (Blue) */}
            <button
              className="px-6 py-3 rounded-lg bg-[#0A4D9B] text-white font-semibold 
      hover:bg-[#2F77C7] transition-all duration-200 shadow-[0_0_10px_#2F77C7AA]"
            >
              I'm an Entrepreneur
            </button>
          </div>
        </div>

        {/* ---------- RIGHT IMAGE ---------- */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="/Hero-Section.png"
            alt="Investment Deal"
            className="w-full rounded-xl shadow-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
}

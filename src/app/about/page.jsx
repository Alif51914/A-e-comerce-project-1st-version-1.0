export default function About() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] py-8 xs:py-10 md:py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Heading with underline */}
        <div className="text-center mb-8 xs:mb-10">
          <h1 className="text-2xl xs:text-3xl md:text-4xl font-bold text-[#D4AF37] inline-block border-b-2 border-[#D4AF37] pb-2">
            About Us
          </h1>
        </div>

        {/* Content Card */}
        <div className="bg-[#1A1A1A] border border-[#333333] rounded-2xl p-6 xs:p-8 md:p-10 shadow-xl">
          <p className="text-[#C0C0C0] text-base xs:text-lg md:text-xl leading-relaxed">
            <span className="font-semibold text-[#D4AF37]">Ari-j</span> is a trusted perfume and attar brand dedicated to
            enhancing your personality through premium fragrances. We carefully select high-quality perfumes and attars
            to ensure long-lasting scent, exceptional quality, and customer satisfaction. Our mission is to make premium
            fragrances accessible at affordable prices while helping our customers create memorable impressions wherever
            they go.
          </p>
          <p className="text-[#D4AF37] text-base xs:text-lg md:text-xl font-medium mt-4 text-center italic">
            Ari-j — Fragrance That Leaves a Lasting Impression.
          </p>
        </div>
      </div>
    </div>
  );
}
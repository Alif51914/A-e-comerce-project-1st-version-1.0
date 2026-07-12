"use client";

export default function Banner() {
  return (
    <section className="w-full">
      <div
        className="relative w-full h-[180px] xs:h-[220px] sm:h-[280px] md:h-[360px] lg:h-[520px] flex items-center justify-center"
        style={{
          backgroundImage: "url('/images/banner2.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Text */}
        <div className="relative z-10 text-center px-2">
          <p className="text-white text-[10px] xs:text-xs sm:text-sm md:text-base tracking-[0.2em] xs:tracking-[0.3em] uppercase mb-1 xs:mb-2 opacity-80">
            Welcome to
          </p>
          <h1
            className="text-white font-bold"
            style={{
              fontFamily: "Georgia, serif",
              fontStyle: "italic",
              fontSize: "clamp(40px, 10vw, 150px)",
            }}
          >
            Ari-j
          </h1>
          <p className="text-white text-[10px] xs:text-xs sm:text-sm md:text-base tracking-[0.2em] xs:tracking-[0.3em] md:tracking-[0.4em] uppercase mt-1 xs:mt-2 opacity-80">
            Follow the Sunnah
          </p>
        </div>
      </div>
    </section>
  );
}
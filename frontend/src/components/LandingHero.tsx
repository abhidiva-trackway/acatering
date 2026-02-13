
export const LandingHero = () => {
  return (
    // min-h-screen and w-full ensures the section takes up the whole viewport
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      
      {/* Background Image: No margins, absolute positioning to all corners */}
      <div className="absolute inset-0 w-full h-full z-0 p-0 m-0">
        <img 
          src="landinghero.png" 
          alt="Culinary Background" 
          // object-cover is vital: it fills the space without gaps
          className="w-full h-full object-cover object-center block"
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* Centered Content */}
      <div className="relative z-10 w-full px-4 md:px-30">
        <div className="bg-black/30 backdrop-blur-md border border-white/10 rounded-[10px] md:rounded-[0px] p-8 md:p-20 shadow-2xl text-center mx-auto">
          <h1 className="text-white text-3xl md:text-5xl font-bold mb-6 tracking-tight leading-tight">
            Crafting Exceptional  Culinary Experiences
          </h1>
          <p className="text-gray-200 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
            Premium catering services for weddings, corporate events, and celebrations that deserve nothing but the finest.
          </p>
        </div>
      </div>
    </section>
  );
};
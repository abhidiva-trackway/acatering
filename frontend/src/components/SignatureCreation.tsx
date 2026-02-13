export const SignatureCreations = () => {
  return (
    <section className="w-full py-16 md:py-20 px-4 md:px-6 bg-[#1A1A1A] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 md:gap-16">
        
        {/* Left Side: Text Content */}
        <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">
          <h2 className="text-[#FFC145] text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight">
            Our Signature Creations
          </h2>

          <div className="space-y-4">
            <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed font-light">
              A dummy paragraph just for a reference. A dummy paragraph just for 
              a reference. A dummy paragraph just for a reference.
            </p>
            <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed font-light">
              A dummy paragraph just for a reference. A dummy paragraph just for 
              a reference.
            </p>
          </div>
        </div>

        {/* Right Side: Circular Image Collage */}
        <div className="w-full lg:w-1/2 relative h-[320px] sm:h-[400px] md:h-[500px] flex items-center justify-center">
          
          {/* Top Left Circle */}
          <div className="absolute top-0 left-4 sm:left-10 w-28 h-28 sm:w-40 sm:h-40 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-[#2A2A2A] shadow-2xl z-20">
            <img 
              src="scone.png" 
              alt="Scone" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Top Right Circle */}
          <div className="absolute top-6 right-4 sm:right-0 w-32 h-32 sm:w-44 sm:h-44 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-[#2A2A2A] shadow-2xl z-10">
            <img 
              src="sctwo.png" 
              alt="Scone Two" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Bottom Large Circle */}
          <div className="absolute bottom-0 w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-[#2A2A2A] shadow-2xl z-30">
            <img 
              src="scthree.png" 
              alt="Scone Three" 
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

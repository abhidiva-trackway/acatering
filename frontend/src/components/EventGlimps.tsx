

export const EventGlimpses = () => {
  return (
    <section className="w-full py-12 md:py-20 px-4 md:px-6 bg-[#1A1A1A] text-white">
      <div className="max-w-7xl mx-auto">
        {/* Header Content */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <h2 className="text-[#FFC145] text-2xl md:text-4xl font-bold mb-4 md:mb-6 uppercase tracking-wider">
            Event Glimpses
          </h2>
          <p className="text-gray-400 text-xs md:text-lg leading-relaxed font-light px-2 italic">
            A dummy paragraph just for a reference. A dummy paragraph just for 
            a reference. A dummy paragraph just for a reference.
          </p>
        </div>

        {/* THE RESPONSIVE FIX: 
            We use a forced 12-column grid that maintains its shape on mobile.
            Aspect-square or a fixed aspect ratio on the container keeps the "bento" look.
        */}
        <div className="grid grid-cols-12 gap-2 md:gap-4 aspect-[10/6] md:aspect-[16/9] lg:aspect-[22/9]">
          
          {/* 1. Large Tall Image (Left) */}
          <div className="col-span-4 h-full border border-[#D4AF37]/40 rounded-sm overflow-hidden group relative">
            <img 
              src="egone.png" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              alt="Buffet Setup" 
            />
          </div>

          {/* Middle Stack */}
          <div className="col-span-5 flex flex-col gap-2 md:gap-4 h-full">
            {/* 2. Middle Top (Wide) */}
            <div className="flex-[3] border border-[#D4AF37]/40 rounded-sm overflow-hidden group relative">
              <img 
                src="egtwo.png" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt="Event Lighting" 
              />
            </div>
            {/* 3. Middle Bottom (Square-ish) */}
            <div className="flex-[2] border border-[#D4AF37]/40 rounded-sm overflow-hidden group relative">
              <img 
                src="egthree.png" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt="Traditional Cuisine" 
              />
            </div>
          </div>

          {/* Right Stack */}
          <div className="col-span-3 flex flex-col gap-2 md:gap-4 h-full">
             {/* 4. Right Top */}
             <div className="flex-1 border border-[#D4AF37]/40 rounded-sm overflow-hidden group relative">
              <img 
                src="egfour.png" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt="Appetizers" 
              />
            </div>
            {/* 5. Right Bottom */}
            <div className="flex-1 border border-[#D4AF37]/40 rounded-sm overflow-hidden group relative">
              <img 
                src="egfive.png" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt="Gourmet Platter" 
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
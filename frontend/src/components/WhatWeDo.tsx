

export const WhatWeDo = () => {
  return (
    <section className="w-full py-20 px-6 bg-[#FCF9EE]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-20">
        
        {/* Left Side: Image with Rounded Corners */}
        <div className="w-full md:w-1/2">
          <div className="relative aspect-[4/3] overflow-hidden  shadow-lg">
            <img 
              src="whatwedo.png" // Replace with your image path
              alt="Catering Table Setup" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="w-full md:w-1/2 space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight">
            What We Do
          </h2>
          <p className="text-gray-700 text-lg md:text-xl leading-relaxed font-light max-w-xl">
            We are a premium catering service provider known for exquisite 
            flavours, refined presentation, and seamless event execution. 
            From intimate gatherings to grand celebrations, we curate menus 
            that leave lasting impressions.
          </p>
        </div>

      </div>
    </section>
  );
};
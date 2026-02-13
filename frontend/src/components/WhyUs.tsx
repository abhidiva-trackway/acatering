export const WhyUs = () => {
  const features = [
    { title: "Premium Quality Ingredients", icon: "whyusimg.png" },
    { title: "Customizable Menus", icon: "whyusimg.png" },
    { title: "Elegant Food Presentation", icon: "whyusimg.png" }
  ];

  return (
    <section className="w-full py-12 md:py-20 px-4 bg-[#FCF9EE]">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-center text-gray-900 mb-8 md:mb-12">
          Why Us
        </h2>

        {/* Mobile: Horizontal Scroll | Desktop: Grid */}
        <div className="
          flex md:grid md:grid-cols-3 gap-5
          overflow-x-auto md:overflow-visible
          snap-x snap-mandatory
          scrollbar-hide
        ">
          {features.map((feature, index) => (
            <div
              key={index}
              className="
                min-w-[220px] sm:min-w-[250px] md:min-w-0
                snap-center
                bg-[#212121]
                rounded-2xl
                p-5 sm:p-6
                flex flex-col items-center justify-center text-center
                shadow-lg
                transition-transform duration-300 hover:md:-translate-y-2
              "
            >
              <div className="mb-4">
                <div className="relative border-2 border-[#FFC145] rounded-full p-3">
                  <img
                    src={feature.icon}
                    alt={feature.title}
                    className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                  />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#FFC145] rounded-full animate-pulse"></div>
                </div>
              </div>

              <h3 className="text-[#FFC145] text-sm sm:text-base md:text-lg font-medium leading-snug">
                {feature.title}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

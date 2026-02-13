export const EventsWeCater = () => {
  const events = [
    { title: "Weddings & Receptions", img: "eventwecreate.png" },
    { title: "Corporate Events", img: "eventwecreate.png" },
    { title: "Cultural Events", img: "eventwecreate.png" },
    { title: "Private Parties", img: "eventwecreate.png" },
  ];

  return (
    <section className="w-full py-12 md:py-32 px-3 md:px-10 bg-[#FCF9EE]">
      <div className="max-w-[1400px] mx-auto">

     {/* Header */}
            <div className="w-full md:max-w-2xl mb-10 md:mb-20 text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-900 mb-5 md:mb-6 leading-tight">
                Events We Cater
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed font-light">
                A dummy paragraph just for a reference. A dummy paragraph just for
                a reference. A dummy paragraph just for a reference.
            </p>
            </div>


        {/* 4 Columns Always */}
        <div className="grid grid-cols-4 gap-3 md:gap-8 items-end">

          {events.map((event, index) => (
            <div
              key={index}
            //   className={`flex flex-col transition-transform duration-500 hover:-translate-y-2 ${
            //     index === 0
            //       ? "translate-y-4 md:translate-y-20"
            //       : index === 1
            //       ? "-translate-y-6 md:-translate-y-4"
            //       : index === 2
            //       ? "-translate-y-20 md:-translate-y-16"
            //       : "-translate-y-40 md:-translate-y-50"
            //   }`}
            className={`flex flex-col transition-transform duration-500 hover:-translate-y-2 ${
            index === 0
                ? "translate-y-8 md:translate-y-20"
                : index === 1
                ? "translate-y-2 md:-translate-y-4"
                : index === 2
                ? "-translate-y-4 md:-translate-y-28"
                : "-translate-y-10 md:-translate-y-50"
            }`}
       >
              
              {/* Smaller Image for Mobile */}
              <div className="relative aspect-[3/3] md:aspect-[4/4] overflow-hidden shadow-lg md:shadow-2xl">
                <img
                  src={event.img}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Label */}
              <div className="bg-[#111111]  md:py-4 px-1 text-center">
                <span className="text-[#FFC145] text-[6px] sm:text-xs md:text-base font-medium italic tracking-wide">
                  {event.title}
                </span>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

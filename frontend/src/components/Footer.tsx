
export const Footer = () => {
  return (
    <footer className="w-full bg-[#1A1A1A] py-16 px-6 md:px-12 text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
        
        {/* Left: Brand Logo */}
        <div className="flex-1 flex justify-center md:justify-start">
          <img src="logo.png"
           width={200}
           height={200}
          alt="Premium Catering Services Logo" />
        </div>

        {/* Center: Quick Links */}
        <div className="flex-1 flex flex-col items-center md:items-start space-y-4">
          <a href="#about" className="text-lg hover:text-[#FFC145] transition-colors duration-300">About Us</a>
          <a href="#events" className="text-lg hover:text-[#FFC145] transition-colors duration-300">Events</a>
          <a href="#menu" className="text-lg hover:text-[#FFC145] transition-colors duration-300">Menu</a>
        </div>

        {/* Right: Contact Information */}
        <div className="flex-[1.5] space-y-6">
          {/* Phone */}
          <div className="flex items-center gap-4 group">
            <div className="p-2 rounded-full border border-white/10 group-hover:border-[#FFC145] transition-colors">
              <svg className="w-6 h-6 text-[#FFC145]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <span className="text-lg tracking-wider">9999999999</span>
          </div>

          {/* Email */}
          <div className="flex items-center gap-4 group">
            <div className="p-2 rounded-full border border-white/10 group-hover:border-[#FFC145] transition-colors">
              <svg className="w-6 h-6 text-[#FFC145]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <span className="text-lg tracking-wide">contact@logoipsum.com</span>
          </div>

          {/* Address */}
          <div className="flex items-start gap-4 group">
            <div className="p-2 mt-1 rounded-full border border-white/10 group-hover:border-[#FFC145] transition-colors">
              <svg className="w-6 h-6 text-[#FFC145]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <address className="text-lg leading-relaxed not-italic max-w-[300px]">
              120, Arunita Plaza, 13th Cross Road, <br />
              Sadashivnagar, Bangalore 560080
            </address>
          </div>
        </div>

      </div>

      {/* Subtle Copyright Bar */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Premium Catering Services. All rights reserved.
      </div>
    </footer>
  );
};
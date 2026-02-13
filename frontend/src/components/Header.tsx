import { useState } from "react";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
<header className="fixed top-0 left-0 w-full z-50 px-4 md:px-6 py-4 bg-black/70 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setIsOpen(true)}
        >
          ☰
        </button>

        {/* Logo (Reduced Size) */}
        <div className="flex items-center">
          <img
            src="logo.png"
            alt="Logo"
            className="w-24 md:w-32 h-auto"
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-10 text-sm font-medium tracking-wide">
          <a href="#home" className="text-white border-b-2 border-[#D4AF37] pb-1">
            Home
          </a>
          <a href="#about" className="text-gray-300 hover:text-white transition-colors">
            About
          </a>
          <a href="#menu" className="text-gray-300 hover:text-white transition-colors">
            Menu
          </a>
          <a href="#events" className="text-gray-300 hover:text-white transition-colors">
            Events
          </a>
        </nav>

        {/* Desktop Button */}
        <button className="hidden md:block bg-[#FFC145] hover:bg-[#f0b135] text-black font-bold py-2 px-6 rounded-xl transition-all shadow-lg text-sm">
          Contact Us
        </button>
      </div>

      {/* Mobile Side Drawer (Glass Effect) */}
      <div
        className={`fixed top-0 left-0 h-screen w-72

        bg-black/40 backdrop-blur-xl border-r border-white/10
        shadow-2xl transform transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-6 border-b border-white/10">
          <span className="text-[#FFC145] font-semibold text-lg">
            Menu
          </span>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white text-2xl"
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col space-y-6 p-6 text-gray-200 text-base bg-black/60 backdrop-blur-xl rounded-lg h-screen">
          <a href="#home" onClick={() => setIsOpen(false)} className="hover:text-white">
            Home
          </a>
          <a href="#about" onClick={() => setIsOpen(false)} className="hover:text-white">
            About
          </a>
          <a href="#menu" onClick={() => setIsOpen(false)} className="hover:text-white">
            Menu
          </a>
          <a href="#events" onClick={() => setIsOpen(false)} className="hover:text-white">
            Events
          </a>

          <button className="mt-6 bg-[#FFC145] text-black font-bold py-2 rounded-lg">
            Contact Us
          </button>
        </nav>
      </div>

      {/* Background Overlay Blur */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-md z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </header>
  );
};

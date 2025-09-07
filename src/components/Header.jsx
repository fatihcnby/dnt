import { PhoneCall, Menu, X, Fingerprint, CalendarClock } from "lucide-react";
import React, { useState } from "react";

const navList = [
  { href: "#home", label: "Anasayfa" },
  { href: "#services", label: "Hizmetler" },
  { href: "#about", label: "Hakkımızda" },
  { href: "#tips", label: "Tedavilerimiz" },
  { href: "#book", label: "Randevu" },
  { href: "#testimonials", label: "Yorumlar" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOoen] = useState(false);
  return (
    <header className="scroll-mt-20 bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between py-4 px-4 lg:px-8">
        <div className="flex items-center space-x-2">
          <Fingerprint className="w-8 h-8 text-teal-600" />
          <span className="text-xl font-bold text-teal-600">
            NovaDent Clinic
          </span>
        </div>
        <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
          {navList.map((link) => (
            <a
              href={link.href}
              key={link.href}
              className="hover:text-teal-600 transition"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center space-x-2">
          <CalendarClock className="text-teal-600 w-8 h-8" />
          <a
            href="#book"
            className="bg-teal-600 text-white px-4 py-2 rounded-xl hover::bg-teal-700 transition text-sm"
          >
            Randevu Sayfası
          </a>
        </div>
        <div className="md:hidden">
          <button onClick={() => setIsMenuOoen(!isMenuOpen)}>
            {isMenuOpen ? (
              <X className="text-gray-700" />
            ) : (
              <Menu className="text-gray-700" />
            )}
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-md px-4 py-4 space-y-3 text-gray-700 font-medium">
          {navList.map((link) => (
            <a
              href={link.href}
              key={link.href}
              className="block hover:text-teal-600 transition"
              onClick={() => setIsMenuOoen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;

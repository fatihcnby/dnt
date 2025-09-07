import React from "react";
import {
  FaInstagram,
  FaMapMarkedAlt,
  FaPhone,
  FaRegClock,
  FaTelegram,
  FaTooth,
  FaWhatsapp,
} from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

const socialLinks = [
  { icon: <FaInstagram className="text-xl" />, href: "#" },
  { icon: <FaWhatsapp className="text-xl" />, href: "#" },
  { icon: <FaTelegram className="text-xl" />, href: "#" },
];

const clinicHours = [
  { day: "Pazartesi - Cuma", time: "09:00 - 18:00" },
  { day: "Cumartesi", time: "09:00 - 13:00" },
  { day: "Pazar", time: "Kapalı" },
];

const contactInfo = [
  {
    icon: <FaPhone className="mr-4 text-white/70" />,
    text: (
      <a href="#" className="hover:text-teal-300 transition-colors">
        +49 (123) 456 78 90
      </a>
    ),
  },
  {
    icon: <MdOutlineEmail className="mr-4 text-white/70" />,
    text: (
      <a href="#" className="hover:text-teal-300 transition-colors">
        info@emailadress.com
      </a>
    ),
  },
  {
    icon: <FaMapMarkedAlt className="mr-4 text-white/70" />,
    text: <span> König Strasse 123 Düsseldorf </span>,
  },
];

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-teal-900 to-teal-950 text-white pt-16 pb-12 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-cover opacity-20"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center mb-14">
          <div className="flex items-center mb-6">
            <div className="bg-white/20 p-3 rounded-full mr-4">
              <FaTooth className="text-2xl text-teal-300" />
            </div>
            <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-300 to-teal-200">
              NovaDent Clinic
            </h2>
          </div>
          <div className="flex space-x-6 mb-8">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-300 hover:-translate-y-1"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-12">
          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10 hover:border-teal-300 transition-colors">
            <h3 className="text-xl font-semibold mb-5 flex items-center">
              <FaRegClock className="mr-3 text-teal-300" />
              Çalışma Saatleri
            </h3>
            <ul className="space-y-3">
              {clinicHours.map((item, index) => (
                <li key={index} className="flex justify-between">
                  <span className="text-white/70">{item.day}</span>
                  <span>{item.time}</span>
                </li>
              ))}
              <li className="pt-3 mt-3 border-t border-white/10 text-teal-300 font-medium">
                Acil Durumlarda 7 Gün 24 Saat
              </li>
            </ul>
          </div>
          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10 hover:border-teal-300 transition-colors ">
            <h3 className="text-xl font-semibold mb-5 flex items-center">
              <FaPhone className="mr-3 text-teal-300" />
              Bize Ulaşın
            </h3>
            <ul className="space-y-4">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-start">
                  {item.icon}
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10 hover:border-teal-300 transition-colors">
            <h3 className="text-xl font-semibold mb-5">Diş Koruma Bülteni</h3>
            <p className="text-white/70 mb-5">Lorem ipsum dolor sit amet.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="E-Mail Adresiniz"
                autoComplete="new-password"
                className="bg-white/10 border border-white/20 text-white px-5 py-3 rounded-r-none rounded-l-lg focus:outline-none focus:ring-2 focus:ring-teal-300 w-full placeholder-white/50"
              />
              <button className="bg-teal-500 hover:bg-teal-400 text-teal-900 font-medium px-5 py-3 rounded-l-none rounded-r-lg transition-colors flex flex-items-center">
                Üyelik
              </button>
            </div>
          </div>
        </div>
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/50 text-sm mb-3 md:mb-0">
            &copy; {new Date().getFullYear()} NovaDent Clinic. Tüm Hakkı
            Saklıdır.
          </p>
          <div className="flex space-x-6">
            <a
              href="#"
              className="text-white/50 hover:text-teal-300 text-sm transition-colors"
            >
              Hizmet Şartları
            </a>
            <a
              href="#"
              className="text-white/50 hover:text-teal-300 text-sm transition-colors"
            >
              Gizlilik Politikası
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

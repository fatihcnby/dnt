import React, { useState } from "react";
import { FaShieldAlt, FaSmile, FaTooth } from "react-icons/fa";
import { GiToothbrush, GiWaterDrop } from "react-icons/gi";

const Tips = () => {
  const [activeTip, setActiveTip] = useState(0);

  const tips = [
    {
      title: "Kanal Tedavisi ve Dolgu",
      content:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia recusandae, porro labore hic esse at.",
      icon: <GiToothbrush className="w-8 h-8 text-teal-500" />,
    },
    {
      title: "Diş Taşı Temizleme",
      content:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia recusandae, porro labore hic esse at.",
      icon: <GiToothbrush className="w-8 h-8 text-teal-500" />,
    },
    {
      title: "İmplant Tedavisi",
      content:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia recusandae, porro labore hic esse at.",
      icon: <FaTooth className="w-8 h-8 text-teal-500" />,
    },
    {
      title: "Diş Protezi ve Diğer Tedaviler",
      content:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia recusandae, porro labore hic esse at.",
      icon: <FaShieldAlt className="w-8 h-8 text-teal-500" />,
    },
    {
      title: "Diş Protezi ve Diğer Tedaviler",
      content:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia recusandae, porro labore hic esse at.",
      icon: <GiWaterDrop className="w-8 h-8 text-teal-500" />,
    },
    {
      title: "Standart Diş Kontrolleri",
      content:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia recusandae, porro labore hic esse at.",
      icon: <FaSmile className="w-8 h-8 text-teal-500" />,
    },
    {
      title: "Diş Protezi ve Diğer Tedaviler",
      content:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia recusandae, porro labore hic esse at.",
      icon: <FaShieldAlt className="w-8 h-8 text-teal-500" />,
    },
    {
      title: "Diş Protezi ve Diğer Tedaviler",
      content:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia recusandae, porro labore hic esse at.",
      icon: <GiWaterDrop className="w-8 h-8 text-teal-500" />,
    },
    {
      title: "Standart Diş Kontrolleri",
      content:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia recusandae, porro labore hic esse at.",
      icon: <FaSmile className="w-8 h-8 text-teal-500" />,
    },
    {
      title: "İmplant Tedavisi",
      content:
        " Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia recusandae, porro labore hic esse at.",
      icon: <FaTooth className="w-8 h-8 text-teal-500" />,
    },
  ];

  return (
    <section id="tips" className="scroll-mt-20 max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-teal-900 mb-3">
          Diş Tedavisi Seçenekleri
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repudiandae,
          voluptatum.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
        {tips.map((tip, index) => (
          <button
            key={index}
            onClick={() => setActiveTip(index)}
            className={`p-4 rounded-xl transition-all duration-300 flex flex-col items-center ${
              activeTip === index
                ? `bg-white shadow-lg`
                : `bg-teal-100 hover:bg-teal-200`
            }`}
          >
            <div className="mb-2">{tip.icon}</div>
            <h3 className="font-medium text-teal-800 text-sm md:text-base">
              {tip.title}
            </h3>
          </button>
        ))}
      </div>
      <div className="bg-gradient-to-r from-teal-50 to-blue-100 rounded-2xl p-8 shadow-sm">
        <div className="flex flex-tol md:flex-row items-center gap-6">
          <div className="flex shrink-0 bg-white p-6 rounded-xl shadow-md">
            {tips[activeTip].icon}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-teal-800 mb-3">
              {tips[activeTip].title}
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              {tips[activeTip].content}
            </p>
          </div>
        </div>
      </div>
      <div className="mt-8 flex justify-center">
        <div className="flex space-x-2">
          {tips.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveTip(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                activeTip === index ? `bg-teal-500 w-6` : `bg-gray-300`
              }`}
              aria-label={`Go to Tip ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tips;

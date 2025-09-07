import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight, FaQuoteLeft } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonials = [
    {
      id: 1,
      name: "Ahmet Ertürk",
      role: "Danışan",
      rating: 5,
      content:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, voluptate!",
      image: "https://randomuser.me/api/portraits/men/34.jpg",
    },
    {
      id: 2,
      name: "Hasan Çalı",
      role: "Danışan",
      rating: 4,
      content:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, voluptate!",
      image: "https://randomuser.me/api/portraits/men/26.jpg",
    },
    {
      id: 3,
      name: "Zeynep Bahçekapı",
      role: "Danışan",
      rating: 5,
      content:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, voluptate!",
      image: "https://randomuser.me/api/portraits/women/18.jpg",
    },
    {
      id: 4,
      name: "Jale Ercan",
      role: "Danışan",
      rating: 4,
      content:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, voluptate!",
      image: "https://randomuser.me/api/portraits/women/24.jpg",
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section
      id="testimonials"
      className="scroll-mt-20 relative py-16 bg-gradient-to-r from-teal-50 to-teal-50 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-y-0 left-0 w-1/2 bg-teal-300"></div>
        <div className="absolute inset-y-0 right-0 w-1/2 bg-teal-300"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-teal-800 sm:text-4xl">
            Danışan Yorumları
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui, cum.
          </p>
        </div>
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {Array.isArray(testimonials) &&
              testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id || index}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="bg-white p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center">
                    <div className="md:w-1/3 mb-8 md:mb-0 flex justify-center">
                      <div className="relative">
                        <img
                          src={testimonial.image || "/default-avatar.png"}
                          alt={testimonial.name || "Anonymous"}
                          className="w-40 h-40 rounded-full object-cover border-4 border-teal-100 shadow-lg"
                        />
                        {testimonial.role && (
                          <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-teal-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                            {testimonial.role}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="md:w-2/3 md:pl-12">
                      <div className="relative">
                        <FaQuoteLeft className="text-teal-200 text-2xl md:text-3xl absolute -top-2 -left-7 md:-left-10" />
                        <p className="text-lg text-gray-700 mb-6 relative z-10">
                          {testimonial.content || "No testimonial provided."}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-xl font-bold text-teal-800">
                            {testimonial.name || "Anonymous"}
                          </h3>
                          <div className="flex mt-1">
                            {[...Array(5)].map((_, i) => (
                              <FaStar
                                key={i}
                                className={`text-lg ${
                                  i < (testimonial.rating || 0)
                                    ? "text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <div className="hidden md:flex space-x-2">
                          <button
                            onClick={prevTestimonial}
                            className="p-2 rounded-full bg-teal-100 text-teal-600 hover:bg-teal-300 transition-colors"
                          >
                            <FaChevronLeft />
                          </button>
                          <button
                            onClick={nextTestimonial}
                            className="p-2 rounded-full bg-teal-100 text-teal-600 hover:bg-teal-300 transition-colors"
                          >
                            <FaChevronRight />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
          <div className="flex justify-center mt-8 space-x-4 md:hidden">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full ${
                  currentIndex === index ? "bg-teal-600" : "bg-gray-300"
                }`}
              ></button>
            ))}
          </div>
        </div>
        <div className="mt-16 text-center">
          <button className="px-8 py-3 bg-teal-600 text-white rounded-full font-medium hover:bg-teal-700 transition-colors duration-300 shadow-lg hover:shadow-xl">
            Tecrübelerinizi Paylaşın
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

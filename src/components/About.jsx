import React from "react";
import about from "../assets/about.jpg";
import { FaUserMd } from "react-icons/fa";

const About = () => {
  return (
    <section className="py-20 scroll-mt-20 bg-teal-50" id="about">
      <div className="container mx-auto px-4 flex flex-col-reverse lg:flex-row items-center gap-12">
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src={about}
            alt=""
            className="w-90 h-80 lg:w-[360px] lg:h-[360px] rounded-full shadow-md"
          />
        </div>
        <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start space-x-2">
            <FaUserMd className="text-teal-600 w-7 h-7" />
            <h2 className="text-3xl font-bold text-teal-900">
              Kliniğimiz Hakkında
            </h2>
          </div>
          <p className="text-gray-700 text-lg leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia
            recusandae, porro labore hic esse at.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto,
            autem laudantium velit nihil aliquam nostrum!
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;

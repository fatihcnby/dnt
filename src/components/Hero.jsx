import { CalendarCheck } from "lucide-react";
import hero from "../assets/hero.jpg";

const Hero = () => {
  return (
    <section id="home" className="scroll-m-20 bg-teal-50 py-16">
      <div className="container mx-auto px-20 flex flex-col-reverse lg:flex-row items-center justify-between gap-10">
        <div className="max-w-xl text-center lg:text-left space-y-6">
          <h1 className="text-xl sm:text-4xl lg:text-5xl font-bold text-teal-900 leading-tight">
            En Güzel Gülüşler İçin <br /> Bize Mutlaka Uğrayın
          </h1>
          <p className="text-gray-700 text-sm lg:text-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum,
            obcaecati.
          </p>
          <a
            href="#book"
            className="inline-flex items-center bg-teal-600 text-white px-3 py-1 sm:px-6 sm:py-3 rounded-xl hover:bg-teal-700 transition text-base font-medium"
          >
            <CalendarCheck className="w-5 h-5 mr-2" /> Randevu İçin Tıklayın
          </a>
        </div>
        <div className="flex justify-center">
          <img src={hero} alt="" className="w-90 lg:w-[429px] rounded-4xl" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

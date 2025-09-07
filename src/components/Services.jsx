import { FaSmileBeam, FaTooth, FaXRay } from "react-icons/fa";
import { GiToothbrush } from "react-icons/gi";
import { motion } from "framer-motion";

const services = [
  {
    icon: <FaTooth className="w-10 h-10 text-teal-500" />,
    title: "Kapsamlı Diş Muayenesi",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem, qui.",
  },
  {
    icon: <GiToothbrush className="w-10 h-10 text-teal-500" />,
    title: "Profesyonel Diş Temizliği",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem, qui.",
  },
  {
    icon: <FaXRay className="w-10 h-10 text-teal-500" />,
    title: "Dolgu ve Kanal Tedavisi",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem, qui.",
  },
  {
    icon: <FaSmileBeam className="w-10 h-10 text-teal-500" />,
    title: "Gülüş Dizaynı",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem, qui.",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="scroll-mt-20 py-24 bg-gradient-to-br from-white to-teal-50"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-teal-900 mb-4">
            Diş Tedavi Seçeneklerimiz
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet.Lorem ipsum dolor sit amet.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-md hover:shadow-lg transition-all border border-teal-100 hover:border-teal-300"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="flex items-center justify-center mb-4">
                {service.icon}
              </div>
              <h3 className="text-lg font-semibold text-teal-800 mb-2 text-center">
                {service.title}
              </h3>
              <p className="text-lg font-semibold text-teal-800 mb-2 text-center">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

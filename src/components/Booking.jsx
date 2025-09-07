import React, { useState } from "react";
import {
  FaCalendarAlt,
  FaChevronRight,
  FaClock,
  FaPhone,
  FaTooth,
  FaUser,
} from "react-icons/fa";
import { GiToothbrush } from "react-icons/gi";

function formatDate(dateStr) {
  if (!dateStr) return "";
  const [year, month, day] = dateStr.split("-");
  return `${day}-${month}-${year}`;
}

const workingHours = {
  monday: { start: "09:00", end: "18:00" },
  tuesday: { start: "09:00", end: "18:00" },
  wednesday: { start: "09:00", end: "18:00" },
  thursday: { start: "09:00", end: "18:00" },
  friday: { start: "09:00", end: "18:00" },
  saturday: { start: "09:00", end: "13:00" },
  sunday: null,
};

function getAvailableHours(dateStr) {
  if (!dateStr) return [];

  const date = new Date(dateStr);
  const dayNames = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];
  const day = dayNames[date.getDay()];
  const hours = workingHours[day];

  if (!hours) return []; // kapalı gün

  const slots = [];
  let [h, m] = hours.start.split(":").map(Number);
  const [endH, endM] = hours.end.split(":").map(Number);

  while (h < endH || (h === endH && m < endM)) {
    slots.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
    m += 30;
    if (m >= 60) {
      m = 0;
      h++;
    }
  }
  return slots;
}

const Booking = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    service: "Genel Diş Muayenesi",
  });

  const services = [
    "Genel Diş Muayenesi",
    "Diş Taşı Temizliği",
    "Diş Dolgusu",
    "Kanal Tedavisi",
    "Diş Beyazlatma",
    "Ortodontik Muayene",
  ];

  const hours = getAvailableHours(formData.date);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const nextStep = () => setActiveStep((prev) => prev + 1);
  const prevStep = () => setActiveStep((prev) => prev - 1);

  return (
    <div
      id="book"
      className="scroll-mt-20 min-h-screen bg-gradient-to-br from-teal-50 to-teal-50 py-12 px-4"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-teal-800 mb-3">
            Mükemmel Gülümseme İçin Randevu Alın
          </h1>
          <p className="text-lg text-gray-600">
            Size uygun gün ve saati seçerek kolayca randevu oluşturabilirsiniz.
          </p>
        </div>

        <div className="mb-12">
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-2 bg-gray-100 rounded-full z-0"></div>
            <div
              className="absolute top-1/2 left-0 h-2 bg-gradient-to-r from-teal-400 to-teal-400 rounded-full z-10 transition-all duration-500"
              style={{ width: `${(activeStep - 1) * 50}%` }}
            ></div>
            <div className="flex justify-between relative z-20">
              {[1, 2, 3].map((step) => (
                <div
                  key={step}
                  className="flex flex-col items-center cursor-pointer"
                  onClick={() => activeStep > step && setActiveStep(step)}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      activeStep >= step
                        ? "bg-gradient-to-r from-teal-500 to-teal-700 text-white shadow-lg"
                        : "bg-white text-gray-300 border-2 border-gray-200"
                    } transition-all duration-300 font-bold mb-2`}
                  >
                    {activeStep > step ? (
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 13l4 4L19 7"
                        ></path>
                      </svg>
                    ) : (
                      step
                    )}
                  </div>
                  <span
                    className={`text-xs font-medium mt-5 ${
                      activeStep >= step ? "text-teal-600" : "text-gray-400"
                    } transition-colors`}
                  >
                    {["Bilgiler", "Takvim", "Onay"][step - 1]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          {activeStep === 1 && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <FaUser className="mr-3 text-teal-500" />
                Kişisel Bilgiler
              </h2>
              <div className="space-y-6">
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Ad Soyad"
                    autoComplete="off"
                    className="w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition"
                    required
                  />
                  <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
                <div className="relative">
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="off"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Telefon Numarası"
                    className="w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition"
                    required
                  />
                  <FaPhone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>
              </div>
            </div>
          )}

          {activeStep === 2 && (
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <FaCalendarAlt className="mr-3 text-teal-500" />
                Randevu Detay
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Tarih */}
                <div className="relative">
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition"
                    required
                    min={new Date().toISOString().split("T")[0]}
                  />
                  <FaCalendarAlt className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                </div>

                {/* Saat */}
                <div className="relative">
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none appearance-none transition"
                    required
                    disabled={hours.length === 0}
                  >
                    <option value="">
                      {hours.length === 0
                        ? "Bu gün randevu alınamaz"
                        : "Saat Seçin"}
                    </option>
                    {hours.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                  <FaClock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <FaChevronRight className="absolute right-4 top-1/2 transform -translate-y-1/2 rotate-90 text-gray-400" />
                </div>

                {/* Hizmet */}
                <div className="relative md:col-span-2">
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none appearance-none transition"
                    required
                  >
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  <FaTooth className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <FaChevronRight className="absolute right-4 top-1/2 transform -translate-y-1/2 rotate-90 text-gray-400" />
                </div>
              </div>
            </div>
          )}

          {activeStep === 3 && (
            <div className="p-8 text-center">
              <div className="inline-flex items-center justify-center bg-sky-100 p-6 rounded-full mb-6">
                <GiToothbrush className="text-4xl text-teal-500" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Randevunuzu Onaylayın
              </h2>
              <div className="bg-teal-50 rounded-xl p-6 mb-4 text-left max-w-md mx-auto">
                <span className="text-gray-600">İsim-Soyisim:</span>
                <span className="font-medium"> {formData.name}</span>
              </div>
              <div className="bg-teal-50 rounded-xl p-6 mb-4 text-left max-w-md mx-auto">
                <span className="text-gray-600">Telefon:</span>
                <span className="font-medium"> {formData.phone}</span>
              </div>
              <div className="bg-teal-50 rounded-xl p-6 mb-4 text-left max-w-md mx-auto">
                <span className="text-gray-600">Tarih:</span>
                <span className="font-medium">
                  {" "}
                  {formatDate(formData.date)}
                </span>
              </div>
              <div className="bg-teal-50 rounded-xl p-6 mb-4 text-left max-w-md mx-auto">
                <span className="text-gray-600">Saat:</span>
                <span className="font-medium"> {formData.time}</span>
              </div>
              <div className="bg-teal-50 rounded-xl p-6 mb-4 text-left max-w-md mx-auto">
                <span className="text-gray-600">Bölüm:</span>
                <span className="font-medium"> {formData.service}</span>
              </div>
              <button className="w-full max-w-xs py-4 bg-gradient-to-r from-teal-500 to-teal-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                Randevunuzu Onaylayın
              </button>
            </div>
          )}

          <div className="px-8 pb-8 flex justify-between">
            {activeStep > 1 && (
              <button
                onClick={prevStep}
                className="px-6 py-3 text-gray-600 font-medium rounded-lg hover:bg-gray-100 transition"
              >
                Geri
              </button>
            )}
            {activeStep < 3 && (
              <button
                onClick={nextStep}
                className="ml-auto px-6 py-3 bg-teal-500 text-white font-medium rounded-lg hover:bg-teal-600 transition flex items-center"
              >
                Sonraki <FaChevronRight className="ml-2" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;

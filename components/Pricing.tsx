'use client';

import { FaCheckCircle, FaArrowUp, FaClock, FaCalendar } from "react-icons/fa";

const hairServices = [
  // ========== HAIR ==========
  { service: "Knotless Braids – Small", ourFiber: "R700", clientFiber: "R550" },
  { service: "Knotless Braids with Curls", ourFiber: "R800", clientFiber: "R600" },
  { service: "Goddess Braids", ourFiber: "R800", clientFiber: "R600" },
  { service: "Goddess Braids – Shoulder Length", ourFiber: "R600", clientFiber: "R450" },
  { service: "Boho Braids", ourFiber: "R800", clientFiber: "R600" },
  { service: "Box Braids / Normal Braids", ourFiber: "R650", clientFiber: "R500" },
  { service: "French Curls", ourFiber: "R550", note: "Client supplies own fibres" },
  { service: "French Curls – Short", ourFiber: "R550", note: "Client supplies own fibres" },
  { service: "French Curls Goddess", ourFiber: "R600", note: "Client supplies own fibres" },
  { service: "Jayda Wayda", ourFiber: "R450", note: "Client supplies own weave" },
  { service: "Sew In / Crochets", ourFiber: "R350" },
  { service: "Cornrows – Wig lines", ourFiber: "R100" },
  { service: "Cornrows – With style", ourFiber: "R150" },
  { service: "Cornrows – Style and small", ourFiber: "R200" },
  { service: "Amabhengi", ourFiber: "R600", clientFiber: "R500" },
  { service: "Amabhengi + Curls", ourFiber: "R650", clientFiber: "R550" },
  { service: "Straight Up", ourFiber: "R450", clientFiber: "R400" },
  { service: "Straight Up + Curls", ourFiber: "R500", clientFiber: "R420" },
  { service: "Straight Back + Curls", ourFiber: "R450", clientFiber: "R350" },
  { service: "Straight Back", ourFiber: "R350", clientFiber: "R300" },
  { service: "Straight Side", ourFiber: "R500", clientFiber: "R400" },
  { service: "Twist + Curls", ourFiber: "R800", clientFiber: "R600" },
  { service: "Twist", ourFiber: "R700", clientFiber: "R550" },
  { service: "Bob Braids", ourFiber: "R500", clientFiber: "R400" },
  { service: "Gel Phondo", ourFiber: "R250", note: "Client supplies own weave" },
  { service: "Passion Twist", ourFiber: "R500", note: "Client supplies own fibres" },
  { service: "Passion Twist – Small Size", ourFiber: "R550", note: "Client supplies own fibres" },
  { service: "Butterfly Locs", ourFiber: "R500", note: "Client supplies own fibres" },
  { service: "Butterfly Locs – Hand Made", ourFiber: "R600", note: "Client supplies own fibres" },
  { service: "Jungle Braids", ourFiber: "R850", clientFiber: "R700" },
  { service: "Unisex Haircut", ourFiber: "Inquire", note: "Price based on customization" },
  { service: "Wash – Short Hair", ourFiber: "R50" },
  { service: "Afro Wash", ourFiber: "R100" },
  { service: "Restore / Soft n Free", ourFiber: "R150" },
  { service: "Dark n Lovely", ourFiber: "R250" },
  { service: "Blow Out", ourFiber: "R100" },
  { service: "Treatment", ourFiber: "R150" },
];


export default function Pricing() {
  return (
    <section
      id="prices"
      className="bg-white py-16 md:py-28 overflow-x-hidden w-full"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20">
          <p className="uppercase tracking-[4px] md:tracking-[6px] text-lime-500 font-semibold text-xs md:text-sm">
            OUR PRICES
          </p>
          <div className = "h-3" /> 
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mt-3 md:mt-5 leading-tight">
            Beauty Services
          </h2>
          <div className = "h-3" /> 
          <div className="flex justify-center mt-4 md:mt-6">
            <span className="w-16 md:w-20 h-1.5 rounded-full bg-gradient-to-r from-lime-400 to-emerald-400" />
          </div>
          <div className = "h-3" /> 
          <p className="text-gray-600 text-sm sm:text-base md:text-lg mt-6 md:mt-8 leading-7 md:leading-8 px-4">
            Transparent pricing with no hidden costs. Professional beauty
            services delivered by experienced stylists.
          </p>
          <div className = "h-3" /> 

          {/* Business hours */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mt-6 md:mt-8 text-xs md:text-sm">
            <span className="flex items-center gap-1.5 md:gap-2 text-gray-600">
              <FaClock className="text-lime-500" />
              7 Days Open
            </span>
            <span className="flex items-center gap-1.5 md:gap-2 text-gray-600">
              <FaCalendar className="text-lime-500" />
              09:00 Opens Weekdays
            </span>
          </div>
        </div>
        <div className = "h-4" /> 

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">

          {/* Hair */}
          <div className="rounded-3xl bg-white border border-gray-200 shadow-xl overflow-hidden hover:shadow-2xl hover:shadow-lime-500/10 transition-shadow duration-300 flex flex-col">
            <div className="bg-gradient-to-r from-lime-50 to-emerald-50 border-b border-gray-200 p-6 md:p-8">
              <p className="uppercase tracking-[4px] md:tracking-[5px] text-lime-600 text-xs md:text-sm font-semibold">
                Hair
              </p>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mt-1 md:mt-2">
                Hair Styling
              </h3>
              <p className="text-gray-600 text-sm md:text-base mt-2 md:mt-3">
                Braids, twists, cornrows, washes and more.
              </p>
            </div>
            <div className="p-5 md:p-7 space-y-4 md:space-y-5 flex-1">
              {hairServices.map((item, index) => (
                <div
                  key={index}
                  className="border-b border-gray-100 pb-4 md:pb-5 last:border-none"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-start gap-2 md:gap-3">
                      <FaCheckCircle className="text-lime-500 mt-0.5 md:mt-1 flex-shrink-0 text-sm md:text-base" />
                      <div>
                        <h4 className="font-semibold text-sm md:text-base text-slate-900">
                          {item.service}
                        </h4>
                        {item.clientFiber && (
                          <p className="text-xs text-gray-500 mt-0.5 md:mt-1">
                            Client fibre: <span className="text-slate-700">{item.clientFiber}</span>
                          </p>
                        )}
                        {item.note && (
                          <p className="text-xs text-gray-500 mt-0.5 md:mt-1">
                            {item.note}
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="font-bold text-lime-600 whitespace-nowrap ml-2 md:ml-4 text-sm md:text-base">
                      {item.ourFiber}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Nails */}
          <div className="rounded-3xl bg-white border border-gray-200 shadow-xl overflow-hidden hover:shadow-2xl hover:shadow-lime-500/10 transition-shadow duration-300 flex flex-col">
            <div className="bg-gradient-to-r from-lime-50 to-emerald-50 border-b border-gray-200 p-6 md:p-8">
              <p className="uppercase tracking-[4px] md:tracking-[5px] text-lime-600 text-xs md:text-sm font-semibold">
                Nails
              </p>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mt-1 md:mt-2">
                Nail Services
              </h3>
              <p className="text-gray-600 text-sm md:text-base mt-2 md:mt-3">
                Beautiful nails finished to perfection.
              </p>
            </div>
            <div className="p-5 md:p-7 space-y-4 md:space-y-5 flex-1">
              {[
                ["Plain Acrylic", "R300"],
                ["Gel Overlay", "R200"],
                ["Acrylic Overlay", "R250"],
                ["Plain Gel Tips", "R280"],
                ["French Gel Tips", "R300"],
                ["Gel on Toes", "R200"],
                ["Acrylic on Toes", "R250"],
                ["Repairs (each)", "R30"],
                ["Nail Art (per nail)", "R20"],
                ["Soak Off Gel", "R100"],
                ["Soak Off Acrylic", "R150"],
                ["Refill", "R200"],
                ["Special Combo (Gel Tips + Gel on Toes)", "R350"],
                ["Pedicure", "R350"],
                ["Manicure", "R200"],
                ["Pedi and Mani", "R400"],
              ].map(([service, price], idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center border-b border-gray-100 pb-3 md:pb-4 last:border-none"
                >
                  <div className="flex items-center gap-2 md:gap-3">
                    <FaCheckCircle className="text-lime-500 text-sm md:text-base" />
                    <span className="font-medium text-sm md:text-base text-slate-900">{service}</span>
                  </div>
                  <span className="font-bold text-lime-600 text-sm md:text-base">{price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Makeup */}
          <div className="rounded-3xl bg-white border border-gray-200 shadow-xl overflow-hidden hover:shadow-2xl hover:shadow-lime-500/10 transition-shadow duration-300 flex flex-col md:col-span-2 lg:col-span-1">
            <div className="bg-gradient-to-r from-lime-50 to-emerald-50 border-b border-gray-200 p-6 md:p-8">
              <p className="uppercase tracking-[4px] md:tracking-[5px] text-lime-600 text-xs md:text-sm font-semibold">
                Makeup
              </p>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mt-1 md:mt-2">
                Makeup Studio
              </h3>
              <p className="text-gray-600 text-sm md:text-base mt-2 md:mt-3">
                Professional makeup for every occasion.
              </p>
            </div>
            <div className="p-5 md:p-7 space-y-4 md:space-y-5 flex-1">
              {[
                ["Full Facebeat", "R300"],
                ["Make-Up (Without Lashes)", "R250"],
                ["Lashes Installation", "R300"],
                ["Eyebrow Tweezer", "R50"],
              ].map(([service, price], idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center border-b border-gray-100 pb-3 md:pb-4 last:border-none"
                >
                  <div className="flex items-center gap-2 md:gap-3">
                    <FaCheckCircle className="text-lime-500 text-sm md:text-base" />
                    <span className="font-medium text-sm md:text-base text-slate-900">{service}</span>
                  </div>
                  <span className="font-bold text-lime-600 text-sm md:text-base">{price}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
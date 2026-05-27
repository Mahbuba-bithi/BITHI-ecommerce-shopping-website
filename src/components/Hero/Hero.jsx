

import React, { useEffect, useState } from "react";

import Image1 from "../../assets/hero/women.png";
import Image2 from "../../assets/hero/shopping (1).png";
import Image3 from "../../assets/hero/sale (1).png";

const ImageList = [
  {
    id: 1,
    img: Image1,
    title: "Upto 50% off on all Men's Wear",
    description:
      "lorem His Life will forever be Changed dolor sit amet, consectetur adipiscing elit.",
  },
  {
    id: 2,
    img: Image2,
    title: "30% off on all Women's Wear",
    description:
      "Who's there lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    id: 3,
    img: Image3,
    title: "70% off on all Products Sale",
    description:
      "consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
  },
];

const Hero = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative overflow-hidden min-h-[550px] sm:min-h-[650px] bg-gray-100 flex justify-center items-center dark:bg-gray-950 dark:text-white duration-200">

      {/* Background pattern 1: rotated square with Image1 */}
      <div
        className="h-[700px] w-[700px] absolute -top-1/2 right-0 rounded-3xl rotate-45 z-0 overflow-hidden"
        style={{ background: "rgba(251,146,60,0.40)" }}
      >
        <img
          src={Image1}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-30 mix-blend-multiply dark:mix-blend-soft-light"
        />
      </div>

      {/* Background pattern 2: blurred orange circle */}
      <div
        className="h-[500px] w-[500px] absolute bottom-0 left-0 rounded-full blur-3xl z-0 pointer-events-none"
        style={{ background: "rgba(234,88,12,0.30)" }}
      />

      {/* Main hero section */}
      <div className="container mx-auto px-4 pb-8 sm:pb-0 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">

          {/* Left: Text content */}
          <div
            className={`flex flex-col gap-5 text-center sm:text-left transition-all duration-700 ease-out
              ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
          >
            <span className="inline-flex items-center self-center sm:self-start gap-2 bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-300 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full w-fit">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              Limited Time Offer
            </span>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-gray-900 dark:text-white"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Big{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-orange-500">Fashion</span>
                <span
                  className="absolute bottom-1 left-0 w-full h-2 bg-orange-200 dark:bg-orange-800 -z-0 rounded"
                  aria-hidden="true"
                />
              </span>{" "}
              Sale{" "}
              <br className="hidden sm:block" />
              <span className="text-orange-600">Up&nbsp;to&nbsp;70%&nbsp;Off</span>
            </h1>

            <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed max-w-md mx-auto sm:mx-0">
              Discover unbeatable deals on the season's hottest styles — from
              everyday casuals to premium designer picks. Shop smarter, save
              bigger, and refresh your wardrobe without breaking the bank.
            </p>

            <div className="flex flex-wrap gap-3 justify-center sm:justify-start mt-2">
              <button className="bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-semibold px-7 py-3 rounded-full shadow-lg shadow-orange-300/40 dark:shadow-orange-900/40 transition-all duration-200 text-sm sm:text-base">
                Shop Now
              </button>
              <button className="border-2 border-orange-400 text-orange-500 dark:text-orange-300 dark:border-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/30 font-semibold px-7 py-3 rounded-full transition-all duration-200 text-sm sm:text-base">
                View Deals
              </button>
            </div>

            <div className="flex gap-6 justify-center sm:justify-start mt-4 text-center">
              {[
                { label: "Products", value: "10K+" },
                { label: "Happy Buyers", value: "50K+" },
                { label: "Brands", value: "200+" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span className="text-xl font-extrabold text-orange-500">{stat.value}</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Hero product image */}
          <div
            className={`flex justify-center items-center transition-all duration-700 delay-200 ease-out
              ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-orange-300/30 dark:bg-orange-600/20 blur-2xl scale-105 -z-10" />

              {/* Floating discount badge */}
              <div className="absolute -top-4 -right-4 z-20 bg-orange-500 text-white rounded-full w-20 h-20 flex flex-col items-center justify-center shadow-xl shadow-orange-400/40 animate-bounce-slow select-none">
                <span className="text-xs font-semibold leading-none">UP TO</span>
                <span className="text-2xl font-extrabold leading-none">70%</span>
                <span className="text-xs font-semibold leading-none">OFF</span>
              </div>

              {/* Main product image — your local shopping image */}
              <img
                src={Image2}
                alt="Featured shopping collection"
                className="relative z-10 w-[280px] sm:w-[340px] lg:w-[420px] h-auto object-contain rounded-2xl shadow-2xl shadow-orange-200/50 dark:shadow-orange-900/40 drop-shadow-xl"
              />

              {/* Decorative tag */}
              <div className="absolute -bottom-3 -left-4 z-20 bg-white dark:bg-gray-800 rounded-xl px-4 py-2 shadow-lg flex items-center gap-2">
                <span className="text-orange-500 text-lg">🛍️</span>
                <div className="text-left">
                  <p className="text-xs text-gray-400 dark:text-gray-500 leading-none">Free Shipping</p>
                  <p className="text-sm font-bold text-gray-800 dark:text-white leading-snug">Orders over $49</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 2.4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Hero;


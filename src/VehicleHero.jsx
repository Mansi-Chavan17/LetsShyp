import React from "react";
import { assets } from "./assets/assets";

const VehicleHero = () => {
  return (
    <div className="relative h-[50vh] w-full bg-[#f1f1f1]  rounded-xl overflow-hidden flex items-center justify-center">

      {/* Left floating parcel */}
      <img
        src={assets.parcel}
        alt="parcel"
        className="absolute left-10 bottom-10 w-40 animate-float"
      />

      {/* Right delivery guy */}
      <img
        src={assets.deliveryguy}
        alt="delivery"
        className="absolute right-10 bottom-10 w-48"
      />

      {/* Background delivery guy (faded) */}
      <img
        src={assets.deliveryguy2}
        alt="bg-delivery"
        className="absolute right-1/4 top-10 w-56 opacity-20"
      />

      {/* Center text */}
      <div className="z-10 text-center max-w-2xl px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-[#1F3A8A]">
          We move fast, so your moments don’t wait.
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Reliable, lightning-fast delivery for everything that matters to you.
        </p>
      </div>

    </div>
  );
};

export default VehicleHero;

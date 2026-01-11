import { assets } from "../assets/assets";
import CitySelector from "./CitySelector";
import BookingOption from "./BookingOption";
import { Zap, Van } from "lucide-react";

const OPTIONS = [
  {
    id: "express",
    title: "Express Vehicle",
    subtitle: "Hire 2W / 3W / 4W",
    icon: Zap,
  },
  {
    id: "package",
    title: "Package Delivery",
    subtitle: "Nationwide",
    icon: Van,
  },
];

const BookingPanel = ({ city, onCityClick }) => {
  return (
    <div className="relative h-screen flex items-center justify-center bg-[#f8f8f8]">
      <div
        className="absolute inset-0 bg-cover blur-[3px] bg-center"
        style={{ backgroundImage: `url(${assets.bgImage})` }}
      />

      <div className="relative bg-white h-[360px] w-[960px] rounded-2xl shadow flex items-center justify-center px-8">
        <CitySelector city={city} onClick={onCityClick} />

        <div className="flex gap-6">
          {OPTIONS.map((option) => (
            <BookingOption key={option.id} {...option} city={city} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookingPanel;

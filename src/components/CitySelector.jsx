import { assets } from "../assets/assets";

const CitySelector = ({ city, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="absolute top-6 left-6 flex items-center gap-2 text-2xl text-[#1F3A8A] font-medium"
    >
      <img src={assets.location} alt="location" className="h-8 w-8" />
      City: <strong>{city.name}</strong>
      <span>▾</span>
    </button>
  );
};

export default CitySelector;

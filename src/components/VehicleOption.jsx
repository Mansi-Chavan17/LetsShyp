import { useNavigate, useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import { useCity } from "../context/CityContext";
import CitySelector from "./CitySelector";

const VehicleOption = ({ onCityClick }) => {
  const navigate = useNavigate();
  const { type } = useParams();
  const { city } = useCity();

  const handleSelect = (vehicle) => {
    navigate(`/vehicles/${vehicle}`);
  };

  return (
    <div className="relative flex h-[400px] w-[900px] border mt-30 border-gray-500 shadow-xl rounded-xl p-20 gap-4 mt-6 ">
      <div className="absolute top-4 left-4">
        <CitySelector city={city} onClick={onCityClick} />
      </div>

      <div
        onClick={() => handleSelect("bike")}
        className={`flex-1 cursor-pointer border rounded-xl p-4 flex flex-col items-center transition
          ${
            type === "bike"
              ? "border-[#1F3A8A] shadow-lg"
              : "border-gray-200 hover:border-[#1F3A8A]"
          }`}
      >
        <img src={assets.bike} alt="Bike" className="h-50 object-contain" />
        <p className="mt-2 font-medium text-[#1F3A8A]">Bike</p>
      </div>

      <div
        onClick={() => handleSelect("truck")}
        className={`flex-1 cursor-pointer border rounded-xl p-4 flex flex-col items-center transition
          ${
            type === "truck"
              ? "border-[#1F3A8A] shadow-lg"
              : "border-gray-200 hover:border-[#1F3A8A]"
          }`}
      >
        <img src={assets.truck} alt="Truck" className="h-50 object-contain" />
        <p className="mt-2 font-medium text-[#1F3A8A]">Truck</p>
      </div>
    </div>
  );
};

export default VehicleOption;

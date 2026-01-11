import { useCity } from "../context/CityContext";
import { VEHICLES } from "../data/vehicles";

const SelectedVehicleHeader = ({ type }) => {
  const { city } = useCity();
  const vehicle = VEHICLES[type];

  if (!city || !vehicle) return null;

  return (
    <div className="w-full p-2">
      <div className="relative w-full h-[420px] overflow-hidden">
        <img
          src={city.image}
          alt={city.name}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute bottom-12 left-12 text-white max-w-3xl">
          <p className="uppercase tracking-widest text-sm opacity-80">
            Booking in
          </p>

          <h1 className="text-5xl font-bold mt-2">{city.name}</h1>

          <p className="mt-4 text-xl bg-white/20 inline-block px-6 py-2 rounded-full">
            {vehicle.name} selected
          </p>
        </div>
      </div>

      <div className="bg-white px-12 py-6 shadow-md">
        <p className="text-2xl font-semibold text-[#1F3A8A]">
          You are booking a {vehicle.name} in {city.name}
        </p>
        <p className="text-gray-600 mt-2">
          Enter pickup and drop locations to continue
        </p>
      </div>
    </div>
  );
};

export default SelectedVehicleHeader;

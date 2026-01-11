import { VEHICLES } from "../data/vehicles";

const VehicleCapacityCard = ({ type }) => {
  const vehicle = VEHICLES[type];
  if (!vehicle) return null;

  return (
    <div className="mt-6 flex flex-col items-center">
      <img src={vehicle.image} alt={vehicle.name} className="h-40" />
      <p className="mt-2 font-semibold text-[#1F3A8A]">
        Max load {vehicle.maxWeight} kg
      </p>
    </div>
  );
};

export default VehicleCapacityCard;

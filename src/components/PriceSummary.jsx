import { VEHICLES } from "../data/vehicles";

const PriceSummary = ({
  vehicle,
  locations,
  packageData,
  onEditLocation,
  onEditPackage,
  onProceed,
}) => {
  const v = VEHICLES[vehicle];

  const distanceKm = 12;

  const baseFare = vehicle === "bike" ? 40 : 80;
  const perKm = vehicle === "bike" ? 8 : 15;
  const distanceFare = distanceKm * perKm;

  const handlingFee = 20;

  const total = baseFare + distanceFare + handlingFee;

  return (
    <div className="w-[520px] mt-8 p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold text-[#1F3A8A] mb-6">
        Price & Order Summary
      </h2>

      {/* Locations */}
      <div className="mb-4">
        <div className="flex justify-between">
          <p className="font-medium">Pickup</p>
          <button onClick={onEditLocation} className="text-sm text-[#1F3A8A]">
            Edit
          </button>
        </div>
        <p className="text-gray-600">{locations.pickup}</p>

        <p className="font-medium mt-2">Drop</p>
        <p className="text-gray-600">{locations.drop}</p>
      </div>

      {/* Package */}
      <div className="mb-4">
        <div className="flex justify-between">
          <p className="font-medium">Package</p>
          <button onClick={onEditPackage} className="text-sm text-[#1F3A8A]">
            Edit
          </button>
        </div>
        <p className="text-gray-600">
          {packageData.category} · {packageData.weight} kg · {v.name}
        </p>
      </div>

      {/* Fare */}
      <div className="border-t pt-4 space-y-2 text-gray-700">
        <div className="flex justify-between">
          <span>Base fare</span>
          <span>₹{baseFare}</span>
        </div>
        <div className="flex justify-between">
          <span>Distance ({distanceKm} km)</span>
          <span>₹{distanceFare}</span>
        </div>
        <div className="flex justify-between">
          <span>Handling fee</span>
          <span>₹{handlingFee}</span>
        </div>
      </div>

      <div className="border-t mt-4 pt-4 flex justify-between text-xl font-bold text-[#1F3A8A]">
        <span>Total</span>
        <span>₹{total}</span>
      </div>

      <button
        onClick={onProceed}
        className="mt-6 w-full bg-[#1F3A8A] text-white py-3 rounded-lg hover:bg-[#162d6a]"
      >
        Book Now
      </button>
    </div>
  );
};

export default PriceSummary;

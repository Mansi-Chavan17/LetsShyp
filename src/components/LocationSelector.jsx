import { useState, useMemo } from "react";
import { useCity } from "../context/CityContext";
import { cities } from "../data/cities";

const LocationSelector = ({ onNext }) => {
  const { city, setCity } = useCity();

  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [error, setError] = useState("");

  const detectCityFromText = (text) => {
    return cities.find((c) =>
      text.toLowerCase().includes(c.name.toLowerCase())
    );
  };

  const isValid = useMemo(() => {
    return pickup && drop;
  }, [pickup, drop]);

  const handleNext = () => {
    if (!pickup || !drop) {
      setError("Please enter both pickup and drop locations");
      return;
    }

    const pickupCity = detectCityFromText(pickup);
    if (!pickupCity) {
      setError("Pickup must be inside a supported city");
      return;
    }

    if (pickupCity.id !== city.id) {
      setCity(pickupCity);
    }

    setError("");
    onNext({ pickup, drop, city: pickupCity });
  };

  return (
    <div className="w-[500px] mt-6 flex flex-col gap-4">
      <input
        type="text"
        placeholder="Pickup location"
        value={pickup}
        onChange={(e) => setPickup(e.target.value)}
        className="p-4 border rounded-lg focus:outline-none focus:border-[#1F3A8A]"
      />

      <input
        type="text"
        placeholder="Drop location"
        value={drop}
        onChange={(e) => setDrop(e.target.value)}
        className="p-4 border rounded-lg focus:outline-none focus:border-[#1F3A8A]"
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        onClick={handleNext}
        disabled={!isValid}
        className={`mt-2 py-3 rounded-lg text-white font-medium transition ${
          isValid
            ? "bg-[#1F3A8A] hover:bg-[#162d6a]"
            : "bg-gray-300 cursor-not-allowed"
        }`}
      >
        Next
      </button>
    </div>
  );
};

export default LocationSelector;

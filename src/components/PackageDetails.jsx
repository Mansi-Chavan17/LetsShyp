import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { VEHICLES } from "../data/vehicles";

const PackageDetails = ({ type, onValidChange, onBack, onNext }) => {
  const navigate = useNavigate();
  const vehicle = VEHICLES[type];

  const [weight, setWeight] = useState("");
  const [category, setCategory] = useState("");

  const weightNum = Number(weight);

  const needsTruck = weightNum > 20;
  const shouldUseBike = weightNum > 0 && weightNum <= 20;

  const isValid = useMemo(() => {
    if (!weight || !category) return false;
    if (weightNum <= 0) return false;
    if (type === "bike" && weightNum > 20) return false;
    if (type === "truck" && weightNum > 100) return false;
    return true;
  }, [weight, category, weightNum, type]);

  useEffect(() => {
    onValidChange({
      isValid,
      weight,
      category,
    });
  }, [isValid, weight, category, onValidChange]);

  return (
    <div className="w-[500px] mt-8 p-6 border rounded-xl bg-white shadow-sm">
      <button
        onClick={onBack}
        className="mb-4 text-[#1F3A8A] font-medium flex items-center gap-1"
      >
        ← Back
      </button>

      <h3 className="text-xl font-semibold text-[#1F3A8A] mb-4">
        Package details
      </h3>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full p-3 border rounded-lg mb-4"
      >
        <option value="">What are you sending?</option>
        <option value="documents">Documents</option>
        <option value="food">Food</option>
        <option value="clothes">Clothes</option>
        <option value="electronics">Electronics</option>
        <option value="other">Other</option>
      </select>

      <input
        type="number"
        placeholder={`Weight in kg (max ${type === "bike" ? 20 : 100}kg)`}
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
        className="w-full p-3 border rounded-lg"
      />

      {/* Smart vehicle suggestion */}

      {type === "bike" && needsTruck && (
        <div className="mt-3 p-3 bg-red-50 border border-red-300 rounded-lg text-sm">
          This package is too heavy for a Bike.
          <button
            onClick={() => navigate("/vehicles/truck")}
            className="ml-2 text-red-700 font-semibold underline"
          >
            Switch to Truck
          </button>
        </div>
      )}

      {type === "truck" && shouldUseBike && (
        <div className="mt-3 p-3 bg-blue-50 border border-blue-300 rounded-lg text-sm">
          This package can be delivered faster with a Bike.
          <button
            onClick={() => navigate("/vehicles/bike")}
            className="ml-2 text-blue-700 font-semibold underline"
          >
            Switch to Bike
          </button>
        </div>
      )}

      {isValid && (
        <p className="mt-3 text-green-600 text-sm">
          This package fits your selected vehicle
        </p>
      )}

      <button
        onClick={() => onNext({ weight, category })}
        disabled={!isValid}
        className={`mt-6 w-full py-3 rounded-lg text-white font-medium transition ${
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

export default PackageDetails;

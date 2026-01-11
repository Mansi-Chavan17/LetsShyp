import { useBooking } from "../context/BookingContext";
import { useState } from "react";

const PickupDropStep = () => {
  const { pickup, drop, dispatch } = useBooking();
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!pickup.address.trim()) e.pickup = "Pickup location is required";
    if (!drop.address.trim()) e.drop = "Drop location is required";
    if (pickup.address === drop.address) e.drop = "Pickup and Drop cannot be same";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (validate()) dispatch({ type: "NEXT" });
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-md max-w-[900px] mx-auto">
      <h2 className="text-2xl font-semibold mb-6">Pickup & Drop</h2>

      <input
        className="w-full border p-3 mb-2"
        placeholder="Pickup"
        value={pickup.address}
        onChange={(e) =>
          dispatch({ type: "SET_PICKUP", payload: { address: e.target.value } })
        }
      />
      {errors.pickup && <p className="text-red-500">{errors.pickup}</p>}

      <input
        className="w-full border p-3 mb-2 mt-4"
        placeholder="Drop"
        value={drop.address}
        onChange={(e) =>
          dispatch({ type: "SET_DROP", payload: { address: e.target.value } })
        }
      />
      {errors.drop && <p className="text-red-500">{errors.drop}</p>}

      <textarea
        className="w-full border p-3 mt-4"
        placeholder="Notes"
        value={pickup.notes}
        onChange={(e) =>
          dispatch({ type: "SET_PICKUP", payload: { notes: e.target.value } })
        }
      />

      <button
        onClick={handleNext}
        className="mt-6 bg-[#1F3A8A] text-white px-6 py-3 rounded"
      >
        Next
      </button>
    </div>
  );
};

export default PickupDropStep;

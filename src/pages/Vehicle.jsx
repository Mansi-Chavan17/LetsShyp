import { useState } from "react";
import { useParams } from "react-router-dom";
import { useCity } from "../context/CityContext";
import { cities } from "../data/cities";
import CityModal from "../components/CityModal";
import VehicleOption from "../components/VehicleOption";
import VehicleHero from "../VehicleHero";
import BookingFlow from "../components/BookingFlow";
import VehicleCapacityCard from "../components/VehicleCapacityCard";

const Vehicle = () => {
  const { city, setCity } = useCity();
  const { type } = useParams();
  const [open, setOpen] = useState(false);

  if (!city) return null;

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      {!type && <VehicleHero />}

      {open && (
        <CityModal
          cities={cities}
          onClose={() => setOpen(false)}
          onSelect={(c) => {
            setCity(c);
            setOpen(false);
          }}
        />
      )}

      {!type && (
        <div className="flex justify-center -mt-24 relative z-20">
          <VehicleOption onCityClick={() => setOpen(true)} />
        </div>
      )}

      {type && (
        <>
          <BookingFlow type={type} />
          <VehicleCapacityCard type={type} />
        </>
      )}
    </div>
  );
};

export default Vehicle;

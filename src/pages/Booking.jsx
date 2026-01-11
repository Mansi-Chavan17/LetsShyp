import { useState, useCallback } from "react";
import { cities } from "../data/cities";
import CityModal from "../components/CityModal";
import Hero from "../components/Hero";
import BookingPanel from "../components/BookingPanel";
import { useCity } from "../context/CityContext";

const Booking = () => {
  const { city, setCity } = useCity();
  const [open, setOpen] = useState(false);

  const openModal = useCallback(() => setOpen(true), []);
  const closeModal = useCallback(() => setOpen(false), []);

  const handleCitySelect = useCallback(
    (c) => {
      setCity(c);
      setOpen(false);
    },
    [setCity]
  );

  return (
    <>
      <Hero />

      <BookingPanel city={city} onCityClick={openModal} />

      {open && (
        <CityModal
          cities={cities}
          onClose={closeModal}
          onSelect={handleCitySelect}
        />
      )}
    </>
  );
};

export default Booking;

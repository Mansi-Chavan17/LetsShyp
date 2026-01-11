import React from "react";

const CityModal = React.memo(({ cities, onClose, onSelect }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white w-[900px] rounded-xl p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-2xl text-gray-500"
        >
          ×
        </button>

        <h2 className="text-4xl font-semibold text-center mb-8">
          Choose your city
        </h2>

        <div className="grid grid-cols-5 gap-8">
          {cities.map((city) => (
            <div
              key={city.id}
              onClick={() => onSelect(city)}
              className="flex flex-col items-center cursor-pointer"
            >
              <img
                src={city.image}
                alt={city.name}
                className="h-30 w-30 rounded-2xl object-cover"
              />
              <span className="mt-2 font-medium text-lg">{city.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});

export default CityModal;

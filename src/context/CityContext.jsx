import { createContext, useContext, useState } from "react";
import { cities } from "../data/cities";

const CityContext = createContext();

export const CityProvider = ({ children }) => {
  const [city, setCity] = useState(cities[0]);

  return (
    <CityContext.Provider value={{ city, setCity }}>
      {children}
    </CityContext.Provider>
  );
};

export const useCity = () => useContext(CityContext);

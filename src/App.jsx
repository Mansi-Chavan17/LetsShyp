import { BrowserRouter, Routes, Route } from "react-router-dom";
import Booking from "./pages/Booking";
import Vehicle from "./pages/Vehicle";
import { CityProvider } from "./context/CityContext";

const App = () => {
  return (
    <CityProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Booking />} />
          <Route path="/vehicles" element={<Vehicle />} />
          <Route path="/vehicles/:type" element={<Vehicle />} />
        </Routes>
      </BrowserRouter>
    </CityProvider>
  );
};

export default App;

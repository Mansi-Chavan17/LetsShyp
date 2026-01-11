import { useState, useEffect } from "react";
import SelectedVehicleHeader from "./SelectedVehicleHeader";
import LocationSelector from "./LocationSelector";
import PackageDetails from "./PackageDetails";
import PriceSummary from "./PriceSummary";
import Checkout from "./Checkout";
import BookingConfirmation from "./BookingConfirmation";

const BookingFlow = ({ type }) => {
  const [step, setStep] = useState("location");
  const [locations, setLocations] = useState(null);
  const [packageData, setPackageData] = useState(null);
  const [bookingId, setBookingId] = useState(null);

  useEffect(() => {
    setStep("location");
    setLocations(null);
    setPackageData(null);
    setBookingId(null);
  }, [type]);

  return (
    <div className="flex flex-col items-center mt-12">
      <SelectedVehicleHeader type={type} />

      {step === "location" && (
        <LocationSelector
          onNext={(data) => {
            setLocations(data);
            setStep("package");
          }}
        />
      )}

      {step === "package" && (
        <PackageDetails
          type={type}
          onBack={() => setStep("location")}
          onNext={(data) => {
            setPackageData(data);
            setStep("price");
          }}
          onValidChange={() => {}}
        />
      )}

      {step === "price" && (
        <PriceSummary
          vehicle={type}
          locations={locations}
          packageData={packageData}
          onEditLocation={() => setStep("location")}
          onEditPackage={() => setStep("package")}
          onProceed={() => setStep("checkout")}
        />
      )}

      {step === "checkout" && (
        <Checkout
          onBack={() => setStep("price")}
          onConfirm={() => {
            const id = "LS-" + Math.floor(100000 + Math.random() * 900000);
            setBookingId(id);
            setStep("success");
          }}
        />
      )}

      {step === "success" && (
        <BookingConfirmation
          bookingId={bookingId}
          onNewBooking={() => {
            setStep("location");
            setLocations(null);
            setPackageData(null);
            setBookingId(null);
          }}
        />
      )}
    </div>
  );
};

export default BookingFlow;

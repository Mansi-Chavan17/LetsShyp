const BookingConfirmation = ({ bookingId, onNewBooking }) => {
  return (
    <div className="w-[500px] mt-12 p-8 bg-white rounded-xl shadow-lg text-center">
      <h2 className="text-3xl font-bold text-green-600">
        Booking Confirmed 🎉
      </h2>

      <p className="mt-4 text-gray-700">Your booking reference</p>

      <p className="text-2xl font-bold text-[#1F3A8A] mt-2">{bookingId}</p>

      <p className="mt-6 text-gray-600">
        Our driver will contact you shortly. You can track your order from the
        app.
      </p>

      <button
        onClick={onNewBooking}
        className="mt-8 bg-[#1F3A8A] text-white py-3 px-6 rounded-lg"
      >
        New Booking
      </button>
    </div>
  );
};

export default BookingConfirmation;

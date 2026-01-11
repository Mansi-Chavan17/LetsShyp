import { useState } from "react";

const Checkout = ({ onBack, onConfirm }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!name || !phone) {
      setError("Please enter your name and phone number");
      return;
    }

    if (phone.length !== 10) {
      setError("Please enter a valid phone number");
      return;
    }

    setError("");
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      onConfirm({ name, phone });
    }, 1500);
  };

  return (
    <div className="w-[500px] mt-8 p-6 bg-white rounded-xl shadow-md">
      <button onClick={onBack} className="mb-4 text-[#1F3A8A] font-medium">
        ← Back
      </button>

      <h2 className="text-xl font-semibold mb-4 text-[#1F3A8A]">
        Enter your details
      </h2>

      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-3 border rounded-lg mb-3"
      />

      <input
        type="tel"
        placeholder="Phone number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="w-full p-3 border rounded-lg mb-3"
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        onClick={handleSubmit}
        disabled={loading}
        className={`mt-4 w-full py-3 rounded-lg text-white ${
          loading ? "bg-gray-400" : "bg-[#1F3A8A] hover:bg-[#162d6a]"
        }`}
      >
        {loading ? "Processing..." : "Pay & Book"}
      </button>
    </div>
  );
};

export default Checkout;

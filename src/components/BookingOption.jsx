import { useNavigate } from "react-router-dom";

const BookingOption = ({ id, title, subtitle, icon: Icon }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (id === "express") {
      navigate("/vehicles");
    }
  };

  return (
    <div
      onClick={handleClick}
      className="flex items-center gap-4 px-6 py-4 bg-white cursor-pointer 
        border border-gray-300 rounded-xl hover:border-[#1F3A8A]
        hover:shadow-md transition-all"
    >
      <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#1F3A8A] text-white">
        <Icon size={24} />
      </div>

      <div className="flex flex-col">
        <span className="text-xl font-semibold text-[#1F3A8A]">{title}</span>
        <span className="text-sm text-gray-500">{subtitle}</span>
      </div>
    </div>
  );
};

export default BookingOption;

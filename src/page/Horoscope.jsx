import { Link, Outlet } from "react-router-dom";

const zodiacSigns = [
  { name: "Aries", path: "aries", symbol: "♈" },
  { name: "Taurus", path: "taurus", symbol: "♉" },
  { name: "Gemini", path: "gemini", symbol: "♊" },
  { name: "Cancer", path: "cancer", symbol: "♋" },
  { name: "Leo", path: "leo", symbol: "♌" },
  { name: "Virgo", path: "virgo", symbol: "♍" },
  { name: "Libra", path: "libra", symbol: "♎" },
  { name: "Scorpio", path: "scorpio", symbol: "♏" },
  { name: "Sagittarius", path: "sagittarius", symbol: "♐" },
  { name: "Capricorn", path: "capricorn", symbol: "♑" },
  { name: "Aquarius", path: "aquarius", symbol: "♒" },
  { name: "Pisces", path: "pisces", symbol: "♓" }
];

function Horoscope() {
  return (
    <div className="bg-[#5C4033] text-[#F5E5B1] min-h-screen p-10 rounded-4xl m-6">
      
      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-12">
        Daily Horoscope
      </h1>

      {/* Zodiac Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {zodiacSigns.map((sign) => (
          <Link
            key={sign.name}
            to={sign.path}
            className="bg-[#684c3f] text-[#F5E5B1] p-6 rounded-3xl text-center
                       shadow-lg hover:shadow-2xl transform hover:scale-105
                       transition duration-300 relative overflow-hidden"
          >
            
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#5C4033]/20 via-[#F5E5B1]/10 to-[#5C4033]/20 rounded-3xl opacity-0 hover:opacity-30 transition duration-300"></div>

            {/* Zodiac Symbol */}
            <div className="text-5xl mb-3 relative z-10">
              {sign.symbol}
            </div>

            {/* Zodiac Name */}
            <h2 className="text-xl font-bold relative z-10">
              {sign.name}
            </h2>

          </Link>
        ))}
      </div>

      {/* Nested Route Content */}
      <div className="mt-10">
        <Outlet />
      </div>

    </div>
  );
}

export default Horoscope;
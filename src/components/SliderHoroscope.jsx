import { Link } from "react-router-dom";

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

function SliderHoroscope() {
  return (
    <div className="bg-[#5C4033] text-[#F5E5B1] p-10 rounded-4xl m-6">
      <h1 className="text-3xl font-bold text-center mb-12">Daily Horoscope</h1>

      {/* Continuous Marquee */}
      <div className="overflow-hidden relative h-24">
        <div className="flex gap-6 absolute animate-scroll hover:[animation-play-state:paused]">
          
          {zodiacSigns.map((sign, index) => (
            <Link
              to={sign.path}
              key={index}
              className="bg-[#684c3f] text-[#F5E5B1] p-4 rounded-3xl text-center
                         shadow-lg hover:shadow-2xl transform hover:scale-105 
                         transition duration-300 relative overflow-hidden 
                         flex-shrink-0 w-40"
            >
              <div className="text-3xl">{sign.symbol}</div>
              <h2 className="text-lg font-bold">{sign.name}</h2>
            </Link>
          ))}

          {/* Duplicate items for seamless scrolling */}
          {zodiacSigns.map((sign, index) => (
            <Link
              to={sign.path}
              key={"dup-" + index}
              className="bg-[#684c3f] text-[#F5E5B1] p-4 rounded-3xl text-center
                         shadow-lg hover:shadow-2xl transform hover:scale-105 
                         transition duration-300 relative overflow-hidden 
                         flex-shrink-0 w-40"
            >
              <div className="text-3xl">{sign.symbol}</div>
              <h2 className="text-lg font-bold">{sign.name}</h2>
            </Link>
          ))}

        </div>
      </div>
    </div>
  );
}

export default SliderHoroscope;
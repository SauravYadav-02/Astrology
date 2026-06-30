import astrologers from "./astrologers";

function AstrologerCard() {
  return (
    <div className="p-6">
      {/* Header */}
      <div
        className="rounded-lg p-6 mb-8 text-center shadow-lg"
        style={{ backgroundColor: "#5C4033", color: "#F5E5B1" }}
      >
        <h1 className="text-3xl font-bold mb-2">Best Astrologers in the World</h1>
        <p className="text-lg">
          Discover the most trusted astrologers with years of experience. 
          Get personalized readings, guidance, and insights from experts.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {astrologers.map((astro, index) => (
          <div
            key={index}
            className="bg-[#5C4033] text-[#F5E5B1] rounded-xl shadow-lg p-6 flex flex-col items-center 
                       transition transform duration-300 hover:scale-105 hover:shadow-2xl"
          >
            {/* Profile Image */}
            <img
              src={astro.image}
              alt={astro.name}
              className="w-28 h-28 rounded-full mb-4 border-4 border-[#F5E5B1] transition-transform duration-300 hover:scale-110"
            />

            {/* Name */}
            <h3 className="text-xl font-bold mb-2">{astro.name}</h3>

            {/* Info */}
            <div className="text-center mb-4">
              <p>Experience: {astro.experience} yrs</p>
              <p>Rating: {astro.rating}</p>
              <p>Customers: {astro.customers}</p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button className="bg-[#F5E5B1] text-[#5C4033] font-semibold px-4 py-2 rounded 
                                 hover:scale-105 hover:opacity-90 transition transform duration-300">
                Call
              </button>
              <button className="bg-[#F5E5B1] text-[#5C4033] font-semibold px-4 py-2 rounded 
                                 hover:scale-105 hover:opacity-90 transition transform duration-300">
                Chat
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AstrologerCard;
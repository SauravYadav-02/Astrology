import React, { useState } from "react";
import astrologers from "./astrologers";

function ServiceCard() {
  const [showAll, setShowAll] = useState(false);

  // Decide which astrologers to show based on toggle
  const displayedAstrologers = showAll
    ? astrologers
    : [...astrologers].sort((a, b) => b.rating - a.rating).slice(0, 5);

  return (
    <section className="my-12 text-center pt-5">
      {/* Title */}
      <h2 className="text-4xl font-bold mb-8 bg-[#5C4033] text-[#F5E5B1] w-fit px-6 py-3 mx-auto rounded-2xl shadow-2xl">
        {showAll ? "All Astrologers" : "Top 5 Astrologers"}
      </h2>

      {/* Toggle Button */}
      <button
        onClick={() => setShowAll(!showAll)}
        className="mb-8 bg-[#F5E5B1] text-[#5C4033] px-4 py-2 rounded-lg font-semibold 
                   hover:scale-105 hover:opacity-90 transition transform duration-300 shadow"
      >
        {showAll ? "Show Top 5" : "Show All"}
      </button>

      {/* Cards Grid */}
      <div className="grid gap-6 px-6 grid-cols-[repeat(auto-fit,minmax(250px,1fr))] justify-center">
        {displayedAstrologers.map((astro, index) => (
          <div
            key={index}
            className="rounded-4xl bg-[#5C4033] p-6 text-center 
                       shadow-2xl hover:scale-105 hover:shadow-3xl 
                       transition transform duration-300"
          >
            <img
              src={astro.image}
              alt={astro.name}
              className="mx-auto mb-4 rounded-2xl h-40 w-40 object-cover shadow-md"
            />

            <h3 className="text-2xl font-bold mb-2 text-[#F5E5B1]">
              {astro.name}
            </h3>

            <p className="mb-1 text-[#F5E5B1]">
              Experience: {astro.experience} years
            </p>

            <p className="mb-1 text-[#F5E5B1]">
              Rating: {astro.rating} ⭐
            </p>

            <p className="mb-4 text-[#F5E5B1]">
              Customers Served: {astro.customers}
            </p>

            <button className="bg-[#F5E5B1] text-[#5C4033] px-4 py-2 rounded-lg font-semibold 
                               hover:scale-105 hover:opacity-90 transition transform duration-300 shadow">
              View Profile
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServiceCard;
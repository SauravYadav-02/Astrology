import services from "../page/services";

function ServiceCardHome() {
  return (
    <div className="bg-[#5C4033] text-[#F5E5B1] p-6  m-8 rounded-4xl ">
      {/* Header */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center mb-12 tracking-wide drop-shadow-lg">
        My Premium Services
      </h1>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
        {services.map((service, index) => (
          <div
            key={index}
            className="relative bg-[#5C4033] p-6 sm:p-8 rounded-3xl shadow-xl
                       overflow-hidden transition transform duration-300
                       hover:scale-105 hover:shadow-2xl hover:-translate-y-2"
          >
            {/* Glowing gradient overlay */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr
                            from-[#F5E5B1]/10 via-[#5C4033]/20 to-[#F5E5B1]/10
                            opacity-0 hover:opacity-40 transition duration-500"></div>

            {/* Sparkles */}
            <div className="absolute top-2 left-2 w-2 h-2 bg-[#F5E5B1] rounded-full animate-pulse opacity-50"></div>
            <div className="absolute bottom-3 right-3 w-2 h-2 bg-[#F5E5B1] rounded-full animate-pulse opacity-50"></div>

            {/* Content */}
            <h2 className="text-xl sm:text-2xl font-bold mb-3 relative z-10">{service.title}</h2>
            <p className="text-sm sm:text-base relative z-10">{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ServiceCardHome;
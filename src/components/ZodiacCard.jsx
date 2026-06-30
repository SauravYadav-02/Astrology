import { useParams } from "react-router-dom";
import horoscopeData from "./horoscopeData.json";

function ZodiacCard() {
  const { sign } = useParams();
  const zodiac = horoscopeData.find((z) => z.id === sign);

  if (!zodiac)
    return (
      <h2 className="text-[#5C4033] bg-[#F5E5B1] text-center mt-10 p-6 max-w-xl mx-auto rounded-4xl">
        Zodiac not found!
      </h2>
    );

  return (
    <div className="bg-[#F5E5B1] text-[#5C4033] mt-10 p-6 max-w-xl mx-auto rounded-4xl shadow-lg">
      <h2 className="text-3xl font-bold mb-4">{zodiac.name}</h2>
      <p>
        <strong>Dates:</strong> {zodiac.dates}
      </p>
      <p>
        <strong>Element:</strong> {zodiac.element}
      </p>
      <p className="mt-2">{zodiac.description}</p>
    </div>
  );
}

export default ZodiacCard;
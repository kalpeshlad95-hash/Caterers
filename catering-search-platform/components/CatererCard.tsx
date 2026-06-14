import { Caterer } from "@/types/caterer";

interface CatererCardProps {
  caterer: Caterer;
}

export default function CatererCard({
  caterer,
}: CatererCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">

      <h2 className="text-2xl font-bold text-gray-800">
        {caterer.name}
      </h2>

      <p className="text-gray-600 mt-2">
        📍 {caterer.location}
      </p>

      <p className="text-green-600 font-semibold mt-3">
        ₹{caterer.pricePerPlate} / plate
      </p>

      <div className="flex flex-wrap gap-2 mt-4">
        {caterer.cuisines.map((cuisine) => (
          <span
            key={cuisine}
            className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm"
          >
            {cuisine}
          </span>
        ))}
      </div>

      <div className="mt-5 text-yellow-500 font-medium">
        ⭐ {caterer.rating}
      </div>

    </div>
  );
}
"use client"
import { useEffect, useMemo, useState } from "react";
interface Caterer {
  _id: string;
  name: string;
  location: string;
  pricePerPlate: number;
  cuisines: string[];
  rating: number;
}

export default function CaterersPage() {
  const [caterers, setCaterers] = useState<Caterer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("")
  const [priceFilter, setPriceFilter] = useState("")
  const fetchCaterers = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/caterers");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Fetch error:", error);
  }
}
useEffect(() => {
  fetchCaterers()
}, [])

  const filteredCaterers = useMemo(() => {
    return caterers.filter((caterer) => {
      const matchesSearch = caterer.name
        .toLowerCase()
        .includes(search.toLowerCase());

      let matchesPrice = true;

      if (priceFilter === "500") {
        matchesPrice = caterer.pricePerPlate <= 500;
      } else if (priceFilter === "1000") {
        matchesPrice =
          caterer.pricePerPlate > 500 &&
          caterer.pricePerPlate <= 1000;
      } else if (priceFilter === "1500") {
        matchesPrice = caterer.pricePerPlate > 1000;
      }

      return matchesSearch && matchesPrice;
    });
  }, [caterers, search, priceFilter]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        Loading caterers...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          Caterers
        </h1>

        {/* Search + Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">

          <input
            type="text"
            placeholder="Search caterer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border rounded-lg px-4 py-3 bg-white"
          />

          <select
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
            className="border rounded-lg px-4 py-3 bg-white"
          >
            <option value="">All Prices</option>
            <option value="500">Below ₹500</option>
            <option value="1000">₹500 - ₹1000</option>
            <option value="1500">Above ₹1000</option>
          </select>

        </div>

        {/* Empty State */}
        {filteredCaterers.length === 0 ? (
          <div className="text-center text-gray-500 text-lg">
            No caterers found.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {filteredCaterers.map((caterer) => (
              <div
                key={caterer._id}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition"
              >
                <h2 className="text-2xl font-bold text-gray-800">
                  {caterer.name}
                </h2>

                <p className="text-gray-600 mt-2">
                  📍 {caterer.location}
                </p>

                <p className="mt-3 text-green-600 font-semibold">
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
            ))}

          </div>
        )}
      </div>
    </div>
  );
}
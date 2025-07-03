
import { useEffect, useState } from "react";

const FeaturedGardeners = () => {
  const [gardeners, setGardeners] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetch("http://localhost:4000/gardeners/active")
      .then((res) => res.json())
      .then((data) => {
        setGardeners(data);
        setFiltered(data);
        console.log(data);
      })
      .catch((err) => console.error("Failed to fetch gardeners:", err));
  }, []);

  useEffect(() => {
    if (filter === "All") {
      setFiltered(gardeners);
    } else {
      setFiltered(gardeners.filter((g) => g.experience === filter));
    }
  }, [filter, gardeners]);

  return (
    <section className="py-12 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">
          🌿 Featured Gardeners
        </h2>

        {/* Filter */}
        <div className="flex justify-center gap-3 mb-8 flex-wrap">
          {['All', 'Beginner', 'Intermediate', 'Expert'].map((level) => (
            <button
              key={level}
              className={`px-4 py-1.5 rounded-full border ${
                filter === level ? 'bg-green-500 text-white' : 'border-gray-300 text-gray-700 dark:text-gray-200'
              } hover:bg-green-600 hover:text-white transition`}
              onClick={() => setFilter(level)}
            >
              {level}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {filtered.map((gardener) => (
            <div
              key={gardener._id || gardener.name}
              className="bg-green-50 dark:bg-gray-800 p-5 rounded-lg shadow hover:shadow-2xl transform hover:scale-105 transition duration-300"
            >
              <img
                src={gardener.image}
                alt={gardener.name}
                className="w-24 h-24 object-cover rounded-full mx-auto border-4 border-green-500"
              />
              <h3 className="text-xl font-semibold text-center mt-4">
                {gardener.name}
              </h3>
              <p className="text-sm text-center text-gray-500 dark:text-gray-400">
                {gardener.age} yrs • {gardener.gender}
              </p>
              <p className="text-sm text-center mt-2">
                Experience: {gardener.experience}
              </p>
              <p className="text-sm text-center">
                Shared Tips: <span className="font-bold text-green-600">{gardener.totalTips}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedGardeners;

import { useEffect, useState } from "react";
import { FaTh, FaList } from "react-icons/fa";
import { useLoaderData } from "react-router";

const ExploreGardeners = () => {
  const gardenersData = useLoaderData();
  const [gardeners, setGardeners] = useState([]);
  const [view, setView] = useState("card");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    setGardeners(gardenersData);
  }, [gardenersData]);

  const filteredGardeners =
    filter === "All"
      ? gardeners
      : gardeners.filter((g) => g.experience === filter);

  return (
    <section className="py-12 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold">Explore Gardeners</h2>
          <div className="flex items-center gap-3">
            <select
              className="border border-gray-300 dark:border-gray-600 px-3 py-1 rounded text-sm bg-white dark:bg-gray-800 cursor-pointer"
              onChange={(e) => setFilter(e.target.value)}
              value={filter}
            >
              <option value="All">All</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Expert">Expert</option>
            </select>
            <button onClick={() => setView("card")}>
              <FaTh className={`${view === "card" ? "text-green-600" : ""}`} />
            </button>
            <button onClick={() => setView("table")}>
              <FaList
                className={`${view === "table" ? "text-green-600" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* Card View */}
        {view === "card" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredGardeners.map((gardener) => (
              <div
                key={gardener._id || gardener.name}
                className="bg-green-50 dark:bg-gray-800 p-5 rounded-lg shadow hover:shadow-2xl transform hover:scale-105 transition duration-300"
              >
                <img
                  src={gardener.image}
                  alt={gardener.name}
                  className={`w-24 h-24 object-cover rounded-full mx-auto border-4 ${gardener.status === "active"? "border-green-500" : "border-red-400"} `}
                />
                <h3 className="text-xl font-semibold text-center mt-4">
                  {gardener.name}
                </h3>
                <p className="text-sm text-center text-gray-500 dark:text-gray-400">
                  {gardener.gender} ({gardener.age})
                </p>
                <p className="text-sm text-center">
                  Experience: {gardener.experience}
                </p>
                <p className="text-sm text-center">
                  Shared Tips:{" "}
                  <span className="font-bold text-green-600">
                    {gardener.totalTips}
                  </span>
                </p>
                <p className="text-sm text-center text-green-700 mt-2">
                  Status: {gardener.status}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Table View */}
        {view === "table" && (
          <div className="overflow-x-auto mt-6">
            <table className="min-w-full border-collapse border border-gray-300 dark:border-gray-700">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-800 text-left">
                  <th className="p-3 border border-gray-300 dark:border-gray-700">
                    Image
                  </th>
                  <th className="p-3 border border-gray-300 dark:border-gray-700">
                    Name
                  </th>
                  <th className="p-3 border border-gray-300 dark:border-gray-700">
                    Gender (Age)
                  </th>
                  <th className="p-3 border border-gray-300 dark:border-gray-700">
                    Experience
                  </th>
                  <th className="p-3 border border-gray-300 dark:border-gray-700">
                    Tips
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredGardeners.map((g) => (
                  <tr
                    key={g._id || g.name}
                    className="hover:bg-green-50 dark:hover:bg-gray-800"
                  >
                    <td className="p-3 border border-gray-300 dark:border-gray-700">
                      <img
                        src={g.image}
                        alt={g.name}
                        className="w-10 h-10 object-cover rounded-full"
                      />
                    </td>
                    <td className="p-3 border border-gray-300 dark:border-gray-700">
                      {g.name}
                    </td>
                    <td className="p-3 border border-gray-300 dark:border-gray-700">
                      {g.gender} ({g.age})
                    </td>
                    <td className="p-3 border border-gray-300 dark:border-gray-700">
                      {g.experience}
                    </td>
                    <td className="p-3 border border-gray-300 dark:border-gray-700">
                      {g.totalTips}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default ExploreGardeners;

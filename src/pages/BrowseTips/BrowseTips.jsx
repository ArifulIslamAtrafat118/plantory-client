import { useState } from "react";
import { Link, useLoaderData, useNavigation } from "react-router";
import { FaThList, FaTh } from "react-icons/fa";

const BrowseTips = () => {
  const tips = useLoaderData();
  const [filter, setFilter] = useState("All");
  const [viewMode, setViewMode] = useState("table"); 

  const filteredTips =
    filter === "All" ? tips : tips.filter((tip) => tip.difficulty === filter);

  return (
    <section className="py-12 bg-green-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <p className="hidden md:flex"></p>
          <h2 className="text-2xl md:text-3xl font-bold text-center md:text-left">
            🌱 Browse Garden Tips
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode("card")}
              className={` ${
                viewMode === "card"
                  ? "text-green-500"
                  : "text-gray-700 dark:text-white"
              }`}
            >
              <FaTh />
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`${
                viewMode === "table"
                  ? "text-green-500"
                  : "text-gray-700 dark:text-white"
              }`}
            >
              <FaThList />
            </button>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {["All", "Easy", "Medium", "Hard"].map((level) => (
            <button
              key={level}
              className={`px-4 py-1.5 rounded-full border ${
                filter === level
                  ? "bg-green-500 text-white"
                  : "border-gray-300 text-gray-700 dark:text-gray-200"
              } hover:bg-green-600 hover:text-white transition`}
              onClick={() => setFilter(level)}
            >
              {level}
            </button>
          ))}
        </div>

        {filteredTips.length === 0 ? (
          <p className="text-center text-red-500">No tips found.</p>
        ) : viewMode === "card" ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredTips.map((tip) => (
              <div
                key={tip._id}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition duration-300"
              >
                <div className="flex flex-col xl:flex-row">
                  <img
                    src={tip.imageUrl}
                    alt={tip.title}
                    className="w-full h-64 xl:h-auto xl:w-1/3 object-cover"
                  />
                  <div className="p-4 flex-1 flex flex-col gap-2">
                    <h3 className="text-xl font-semibold mb-1">{tip.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                      Category: <span className="font-medium">{tip.category}</span>
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                      Author: <span className="font-medium">{tip.author?.name}</span>
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                      Liked: <span className="font-medium">{tip.likes?.length || 0}</span>
                    </p>
                    <p className="text-sm mb-3 line-clamp-4">
                      {tip.description?.slice(0, 100)}...
                    </p>
                    <div className="flex justify-end">
                      <Link to={`/tip-details/${tip._id}`} key={tip._id}>
                        <span className="text-green-600 hover:text-green-800 font-medium mt-auto text-end cursor-pointer">
                          See More
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <thead>
                <tr className="bg-green-100 dark:bg-gray-700">
                  <th className="text-left px-4 py-2">Image</th>
                  <th className="text-left px-4 py-2">Title</th>
                  <th className="text-left px-4 py-2">Category</th>
                  <th className="text-left px-4 py-2">Liked</th>
                  <th className="text-left px-4 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredTips.map((tip) => (
                  <tr key={tip._id} className="border-t dark:border-gray-700">
                    <td className="px-4 py-2">
                      <img
                        src={tip.imageUrl}
                        alt={tip.title}
                        className="w-16 h-16 object-cover rounded"
                      />
                    </td>
                    <td className="px-4 py-2">{tip.title}</td>
                    <td className="px-4 py-2">{tip.category}</td>
                    <td className="px-4 py-2">{tip.likes?.length || 0}</td>
                    <td className="px-4 py-2">
                      <Link
                        to={`/tip-details/${tip._id}`}
                        className="text-green-600 hover:text-green-800 font-medium"
                      >
                        See More
                      </Link>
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

export default BrowseTips;

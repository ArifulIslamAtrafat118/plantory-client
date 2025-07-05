import { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router";

const BrowseTips = () => {
  const tips = useLoaderData();
  const [filter, setFilter] = useState("All");
  // const [loading, setLoading] = useState(false);
  console.log(tips);

  const filteredTips =
    filter === "All" ? tips : tips.filter((tip) => tip.difficulty === filter);

  return (
    <section className="py-12 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">
          🌱 Browse Garden Tips
        </h2>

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
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredTips.map((tip) => (
              <Link to={`/tip-details/${tip._id}`} key={tip._id}>
                <div
                  key={tip._id}
                  className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition duration-300"
                >
                  <div className="flex flex-col xl:flex-row">
                    <img
                      src={tip.imageUrl}
                      alt={tip.title}
                      className="w-full xl:w-1/3 object-cover"
                    />
                    <div className="p-4 flex-1 flex flex-col gap-2">
                      <h3 className="text-xl font-semibold mb-1">
                        {tip.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                        Category:{" "}
                        <span className="font-medium">{tip.category}</span>
                      </p>
                      {/* <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                      Difficulty:{" "}
                      <span className="font-medium">{tip.difficulty}</span>
                    </p> */}
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                        Author:{" "}
                        <span className="font-medium">{tip.author?.name}</span>
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                        Liked:{" "}
                        <span className="font-medium">
                          {tip.likes?.length || 0}
                        </span>
                      </p>
                      <p className="text-sm mb-3 line-clamp-4">
                        {tip.description?.slice(0, 200)}...
                      </p>
                      <div className="flex justify-end">
                        <span className="text-green-600 hover:text-green-800 font-medium mt-auto text-end cursor-pointer">
                          See More
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default BrowseTips;

import { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router";
import { FaThList, FaTh } from "react-icons/fa";
import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import { Tooltip } from "react-tooltip";

const LatestBlog = () => {
  const [tips, setTips] = useState([]);
  const [viewMode, setViewMode] = useState("card");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://plantory-server.vercel.app/latest-blog")
      .then((res) => res.json())
      .then((data) => {
        setTips(data);
        setLoading(false);
      });
  }, []);

  const localTime = (isoString) => {
    const date = new Date(isoString);
    const pad = (n) => (n < 10 ? "0" + n : n);
    const converted = `${pad(date.getDate())}-${pad(date.getMonth()+1)}-${date.getFullYear()} | ${pad(date.getHours())} : ${pad(date.getMinutes())}`
    return converted;
  };
  return (
    <section className="py-12 bg-green-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <p className="hidden md:flex"></p>
          <h2 className="text-2xl md:text-3xl font-bold text-center md:text-left">
            Latest Blogs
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

        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="skeleton bg-gray-200 dark:bg-gray-700  h-52 md:h-72 w-[100%]"></div>
            <div className="skeleton bg-gray-200 dark:bg-gray-700  h-52 md:h-72 w-[100%]"></div>
            <div className="skeleton bg-gray-200 dark:bg-gray-700  h-52 md:h-72 w-[100%]"></div>
            <div className="skeleton bg-gray-200 dark:bg-gray-700  h-52 md:h-72 w-[100%]"></div>
          </div>
        ) : viewMode === "card" ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {tips.map((tip) => (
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
                      Category:{" "}
                      <span className="font-medium">{tip.category}</span>
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-1">
                      Author:{" "}
                      <span className="font-medium">{tip.author?.name}</span>
                    </p>
                    <p className="text-sm mb-3 line-clamp-4">
                      {tip.description?.slice(0, 100)}...
                    </p>
                    <div className="flex justify-between items-center">
                      <p className="text-sm">
                        Post At:{"  "} {localTime(tip.createAt)}
                      </p>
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
                {tips.map((tip) => (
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

        <div className=" w-[7xl] mt-6 lg:mt-7 lg:flex justify-center-safe text-4xl">
          <Link to="/browse-tips">
            <a
              data-tooltip-id="explore-more"
              data-tooltip-content="Explore More"
              data-tooltip-variant="success"
              className="hidden lg:block"
            >
              <MdKeyboardDoubleArrowDown />
            </a>
            <Tooltip id="explore-more" place="right" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LatestBlog;

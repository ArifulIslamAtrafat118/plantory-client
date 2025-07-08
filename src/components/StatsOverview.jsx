import { FaLeaf, FaUserFriends, FaHeart } from "react-icons/fa";

const StatsOverview = ({ stats }) => {
  const statItems = [
    {
      title: "Total Gardeners",
      icon: <FaUserFriends className="text-white text-3xl" />,
      count: stats.totalGardeners,
      bg: "from-green-400 to-green-600",
    },
    {
      title: "Shared Tips (public)",
      icon: <FaLeaf className="text-white text-3xl" />,
      count: stats.totalTips,
      bg: "from-emerald-400 to-emerald-600",
    },
    {
      title: "Total Likes",
      icon: <FaHeart className="text-white text-3xl" />,
      count: stats.totalLikes,
      bg: "from-pink-400 to-pink-600",
    },
  ];

  return (
    <section className="py-16 bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-12 tracking-tight animate-fade-up">
          📈 Stats at a Glance
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {statItems.map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl p-8 flex flex-col items-center transform hover:scale-105 transition duration-300 animate-fade-in-up"
            >
              <div
                className={`w-16 h-16 mb-4 rounded-full bg-gradient-to-br ${item.bg} flex items-center justify-center shadow-md`}
              >
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold mb-1">{item.title}</h3>
              <p className="text-3xl font-extrabold text-green-600 dark:text-green-400">
                {item.count}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsOverview;

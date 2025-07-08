import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router";
import { FaEdit, FaTrash, FaEye } from "react-icons/fa";
import Swal from "sweetalert2";

function MyTips() {
  const [myTips, setMyTips] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser?.uid) return;
    fetch(`https://plantory-server.vercel.app/my-tips/user/${currentUser.uid}`)
      .then((res) => res.json())
      .then((data) => {
        setMyTips(data);
        setLoading(false);
      })
      .catch((e) => setErrorMessage(e.message));
  }, [currentUser?.uid]);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await fetch(`https://plantory-server.vercel.app/garden-tip/${id}`, {
            method: "DELETE",
          });
          setMyTips((prev) => prev.filter((tip) => tip._id !== id));
        } catch (e) {
          setErrorMessage("Failed to delete tip.");
        }
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
      }
    });
  };

  return (
    <section className="py-12 bg-green-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">
          {" "}
          My Garden Tips
        </h2>
        {errorMessage && (
          <p className="text-center text-red-500 mb-4">{errorMessage}</p>
        )}
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="skeleton bg-gray-200 dark:bg-gray-700  h-52 md:h-72 w-[100%]"></div>
            <div className="skeleton bg-gray-200 dark:bg-gray-700  h-52 md:h-72 w-[100%]"></div>
            <div className="skeleton bg-gray-200 dark:bg-gray-700  h-52 md:h-72 w-[100%]"></div>
            <div className="skeleton bg-gray-200 dark:bg-gray-700  h-52 md:h-72 w-[100%]"></div>
          </div>
        ) : myTips.length === 0 ? (
          <p className="text-center text-2xl md:text-3xl xl:text-4xl text-gray-500">
            You haven't added any tips yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {myTips.map((tip) => (
              <div
                key={tip._id}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition "
              >
                <div className="flex flex-col xl:flex-row">
                  <img
                    src={tip.imageUrl}
                    alt={tip.title}
                    className="w-full xl:w-1/3 object-cover"
                  />
                  <div className="p-4 flex-1 flex flex-col gap-2">
                    <h3 className="text-xl font-semibold mb-1">{tip.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Category:{" "}
                      <span className="font-medium">{tip.category}</span>
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Difficulty:{" "}
                      <span className="font-medium">{tip.difficulty}</span>
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Liked:{" "}
                      <span className="font-medium">
                        {tip.likes?.length || 0}
                      </span>
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Visibility:{" "}
                      <span className="font-medium">{tip.availability}</span>
                    </p>
                    <p className="text-sm mb-3 line-clamp-4">
                      {tip.description?.slice(0, 80)}...
                    </p>
                    <div className="flex gap-4 justify-end items-center">
                      <button
                        onClick={() => navigate(`/tip/update/${tip._id}`)}
                        className="text-blue-500 hover:text-blue-700 cursor-pointer"
                        title="Edit Tip"
                      >
                        <FaEdit />
                      </button>

                      {/* Delete Button */}
                      <button
                        onClick={() => handleDelete(tip._id)}
                        className="text-red-500 hover:text-red-700 cursor-pointer"
                        title="Delete Tip"
                      >
                        <FaTrash />
                      </button>

                      {/* View Details */}
                      <Link to={`/tip-details/${tip._id}`} title="See Details">
                        <FaEye className="text-green-500 hover:text-green-700" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default MyTips;

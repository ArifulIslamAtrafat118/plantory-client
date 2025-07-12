import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router";
import { FaEdit, FaTrash, FaEye } from "react-icons/fa";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

function MyTips() {
  const [myTips, setMyTips] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  console.log(currentUser?.accessToken);

  // useEffect(() => {
  //   if (!currentUser?.uid) return;
  //   fetch(`http://localhost:4000/my-tips/user/${currentUser.uid}`, {
  //     method: "GET",
  //     headers: {
  //       "Content-Type": "application/json",
  //       "Authorization": `Bearer ${currentUser?.accessToken}`,
  //     },
  //   })
  //     .then((res) => res.json())
  //     .then((data) => {
  //       console.log(data)
  //       setMyTips(data);
  //       setLoading(false);
  //     })
  //     .catch((e) => setErrorMessage(e.message));
  // }, [currentUser?.uid]);

  useEffect(() => {
    if (!currentUser?.uid) return;

    const fetchMyTips = async () => {
      try {
        const res = await fetch(
          `http://localhost:4000/my-tips/user/${currentUser.uid}`,
          {
            method: "GET",
            //this hardcode token is given for find a Forbidden access error
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer eyJhbGciOiJSUzI1NiIsImtpZCI6IjQ3YWU0OWM0YzlkM2ViODVhNTI1NDA3MmMzMGQyZThlNzY2MWVmZTEiLCJ0eXAiOiJKV1QifQ.eyJuYW1lIjoiQXJpZnVsIElzbGFtIEFyYWZhdCIsInBpY3R1cmUiOiJodHRwczovL2xoMy5nb29nbGV1c2VyY29udGVudC5jb20vYS9BQ2c4b2NLN0h3YmxUeGJldXlMMXBsN0dBYzg1V3ZERWVsMy1MUXpvaDdrY0hoNGtDcElyQ3ptZT1zOTYtYyIsImlzcyI6Imh0dHBzOi8vc2VjdXJldG9rZW4uZ29vZ2xlLmNvbS9wbGFudG9yeS05NjM2OCIsImF1ZCI6InBsYW50b3J5LTk2MzY4IiwiYXV0aF90aW1lIjoxNzUyMjQxODg1LCJ1c2VyX2lkIjoiQTNTUE5sbHlMc1JEcUdkdmJlbEZyQmxWNmpWMiIsInN1YiI6IkEzU1BObGx5THNSRHFHZHZiZWxGckJsVjZqVjIiLCJpYXQiOjE3NTIyNDE4ODUsImV4cCI6MTc1MjI0NTQ4NSwiZW1haWwiOiJhcmFmYXRhcmlmdWxpc2xhbTYxMUBnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiZmlyZWJhc2UiOnsiaWRlbnRpdGllcyI6eyJnb29nbGUuY29tIjpbIjExNjk1ODM4MjUwMzQ0MTEwNDQxNSJdLCJlbWFpbCI6WyJhcmFmYXRhcmlmdWxpc2xhbTYxMUBnbWFpbC5jb20iXX0sInNpZ25faW5fcHJvdmlkZXIiOiJnb29nbGUuY29tIn19.CjpmaImhv_lb_iLKCMegwZDhhT-a6s-Bd_e4ciZvfRJitjNWdr-K-CSAR836jKhuHd3w5f16XpaDFiDuYLcIMt9c8jyWUeNBD9be3wb6Snq-EHw2ITpma0KyRFd0KLI6_5tvrjsw5WzcuFr0HijMI7aq87vYnq4ZK3FJsesYoM3jzu2ho7pcJuRlzUfxjhHnVKkmz_uQ4GOt1nYz1kL9KfT_WYmABV0rYsobVijx0T230fODPw0majuIO4UkxghYSUbMzxGmisQAZpwcSZouEcgT5sj49_AmoVLiWXaqIPYCqcgq5xDlrwz_qYU5n2miTPVQbxsyjzNxRBvC6qWqEQ`,
            },
          }
        );

        if (!res.ok) {
          if (res.status === 401) {
            setErrorMessage("Unauthorized access. Please login again.");
            logout();
          } else if (res.status === 403) {
            setErrorMessage("Forbidden access. Please login again.");
            logout()
              // .then(
              //   toast.error("Forbidden Access! Please signin again.", {
              //     position: "top-center",
              //     autoClose: 5000,
              //     hideProgressBar: false,
              //     closeOnClick: false,
              //     pauseOnHover: true,
              //     draggable: true,
              //     progress: undefined,
              //     theme: "colored",
              //   })
              // )
              .then(()=>{navigate("/sign-in")});
          } else if (res.status >= 500) {
            setErrorMessage(`Server error: ${res.status}`);
          } else {
            setErrorMessage("Something went wrong.");
          }
          return;
        }

        const data = await res.json();
        setMyTips(data);
      } catch (e) {
        console.error("Fetch error:", e);
        setErrorMessage("Something went wrong while loading your data.");
      } finally {
        setLoading(false);
      }
    };

    fetchMyTips();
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
        {/* {errorMessage && (
          <p className="text-center text-red-500 mb-4">{errorMessage}</p>
        )} */}
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="skeleton bg-gray-200 dark:bg-gray-700  h-52 md:h-72 w-[100%]"></div>
            <div className="skeleton bg-gray-200 dark:bg-gray-700  h-52 md:h-72 w-[100%]"></div>
            <div className="skeleton bg-gray-200 dark:bg-gray-700  h-52 md:h-72 w-[100%]"></div>
            <div className="skeleton bg-gray-200 dark:bg-gray-700  h-52 md:h-72 w-[100%]"></div>
          </div>
        ) : errorMessage ? (
          <p className="text-center text-xl lg:text-2xl py-24 text-red-700 mb-4">
            {errorMessage}
          </p>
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

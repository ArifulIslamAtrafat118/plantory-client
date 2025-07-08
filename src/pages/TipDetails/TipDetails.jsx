import { useLoaderData, useParams } from "react-router";
import { useEffect, useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

const TipDetails = () => {
  const initialTipData = useLoaderData();
  const { id } = useParams();
  const { currentUser } = useAuth();
  const user = currentUser.uid;
  const [tip, setTip] = useState(initialTipData);
  const [likes, setLikes] = useState(initialTipData?.likes || []);
  const [liked, setLiked] = useState(() => {
    return likes.includes(user);
  });

  //   useEffect(() => {
  //     fetch(`https://plantory-server.vercel.app/tip-details/${id}`)
  //       .then((res) => res.json())
  //       .then((data) => {
  //         setTip(data);
  //         // console.log(data);
  //       });
  //   }, []);

  const updateDbLikes = async (updatedLikes) => {
    try {
      await fetch(
        `https://plantory-server.vercel.app/garden-tip/${tip._id}/like`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ likes: updatedLikes }),
        }
      );
    } catch (error) {
      console.error("Failed to update like status", error);
    }
  };
  const toggleLike = async () => {
    if (liked) {
      setLikes(likes.filter((id) => id !== user));
      updateDbLikes(likes.filter((id) => id !== user));
    } else {
      setLikes([...likes, user]);
      updateDbLikes([...likes, user]);
    }
    setLiked(!liked);
  };
  const localTime = (isoString) => {
    const date = new Date(isoString);
    const pad = (n) => (n < 10 ? "0" + n : n);
    const converted = `${pad(date.getDate())}-${pad(
      date.getMonth() + 1
    )}-${date.getFullYear()} | ${pad(date.getHours())} : ${pad(
      date.getMinutes()
    )}`;
    return converted;
  };
  return (
    <section className="py-12 bg-green-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-6">
          <img
            src={tip.imageUrl}
            alt={tip.title}
            className="w-full h-64 lg:h-96 object-cover rounded"
          />
        </div>
        <h2 className="text-3xl font-bold mb-2">{tip.title}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Category: {tip.category} | Difficulty: {tip.difficulty}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
          By <span className="font-medium">{tip.author?.name}</span>
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
          Post At:{"  "} {localTime(tip.createAt)}
        </p>
        {tip.availability === "Public" ? (
          <div className="mb-4">
            <button
              onClick={toggleLike}
              className="flex items-center gap-2 text-green-600 hover:text-green-800"
            >
              {liked ? <FaHeart /> : <FaRegHeart />} Like ({likes?.length})
            </button>
          </div>
        ) : (
          ""
        )}

        <p className="whitespace-pre-line leading-relaxed text-gray-700 dark:text-gray-200">
          {tip.description}
        </p>
      </div>
    </section>
  );
};

export default TipDetails;

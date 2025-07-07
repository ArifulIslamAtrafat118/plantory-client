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
  console.log("Likes after state: ", likes);
  const [liked, setLiked] = useState(() => {
    return likes.includes(user);
  });

  //   useEffect(() => {
  //     fetch(`http://localhost:4000/tip-details/${id}`)
  //       .then((res) => res.json())
  //       .then((data) => {
  //         setTip(data);
  //         // console.log(data);
  //       });
  //   }, []);

  const updateDbLikes = async (updatedLikes) => {
    try {
      console.log("inside the FATCH", likes);
      await fetch(`http://localhost:4000/garden-tip/${tip._id}/like`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ likes: updatedLikes }),
      })
        .then((res) => res.json())
        .then((data) => {
          console.log(data);
        });
    } catch (error) {
      console.error("Failed to update like status", error);
    }
  };
  const toggleLike = async () => {
    console.log(liked);
    if (liked) {
      setLikes(likes.filter((id) => id !== user));
      updateDbLikes(likes.filter((id) => id !== user))
    } else {
      setLikes([...likes, user]);
      updateDbLikes([...likes, user])
    }
    setLiked(!liked);
  };

  return (
    <section className="py-12 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-6">
          <img
            src={tip.imageUrl}
            alt={tip.title}
            className="w-full h-64 object-cover rounded"
          />
        </div>
        <h2 className="text-3xl font-bold mb-2">{tip.title}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Category: {tip.category} | Difficulty: {tip.difficulty}
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
          By <span className="font-medium">{tip.author?.name}</span>
        </p>
        <div className="mb-4">
          <button
            onClick={toggleLike}
            className="flex items-center gap-2 text-green-600 hover:text-green-800"
          >
            {liked ? <FaHeart /> : <FaRegHeart />} Like ({likes?.length})
          </button>
        </div>
        <p className="whitespace-pre-line leading-relaxed text-gray-700 dark:text-gray-200">
          {tip.description}
        </p>
      </div>
    </section>
  );
};

export default TipDetails;

import { useLoaderData, useNavigate, useParams } from "react-router";
import "../../index.css";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";
const UpdateTip = () => {
  const { currentUser } = useAuth();
  const currentData = useLoaderData();
  const [formData, setFormData] = useState({
    title: currentData.title,
    plantType: currentData.plantType,
    difficulty: currentData.difficulty,
    description: currentData.description,
    imageUrl: currentData.imageUrl,
    category: currentData.category,
    availability: currentData.availability,
  });

  //Monitor Theme status
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);
  //Theme code end

  const params = useParams();
  const navigate = useNavigate();
  const handleBack = () => {
    navigate(-1);
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const gardenTip = {
      ...formData,
    };
    console.log("Updating:", gardenTip);
    const res = await fetch(`http://localhost:4000/tip/update/${params.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(gardenTip),
    });
    const resResult = await res.json();
    if (res.ok) {
      setFormData({
        title: "",
        plantType: "",
        difficulty: "",
        description: "",
        imageUrl: "",
        category: "",
        availability: "",
      });
      navigate(-1);
      toast.success("Your Tip is updated!", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
    } else {
      toast.success("Faild to Update!", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
    }
    // console.log(resResult);
  };

  return (
    <section className="min-h-[90vh] bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={handleBack}
          className="mb-6 inline-block text-green-600 border border-green-500 px-4 py-1.5 rounded hover:bg-green-500 hover:text-white transition"
        >
          ← Back
        </button>

        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
          Update Your Tip
        </h2>

        <form
          onSubmit={handleUpdate}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-green-50 dark:bg-gray-800 p-8 rounded-lg shadow-md"
        >
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Tip Title"
            required
            className="input"
          />

          <input
            type="text"
            name="plantType"
            value={formData.plantType}
            onChange={handleChange}
            placeholder="Plant Type / Topic"
            required
            className="input"
          />

          <select
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
            className="input"
            required
          >
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="input"
            required
          >
            <option>Plant Care</option>
            <option>Watering</option>
            <option>Fertilizer</option>
            <option>Composting</option>
            <option>Vertical Gardening</option>
            <option>Hydroponics</option>
            <option>Others</option>
          </select>

          <input
            type="text"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            placeholder="Image URL"
            required
            className="input md:col-span-2"
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Write your tip..."
            required
            minLength="50"
            className="input md:col-span-2 h-32"
          ></textarea>

          <select
            name="availability"
            value={formData.availability}
            onChange={handleChange}
            className="input"
            required
          >
            <option>Public</option>
            <option>Hidden</option>
          </select>

          <div className="flex flex-col gap-2">
            <input
              type="text"
              value={currentUser.displayName}
              readOnly
              className="input bg-gray-100 dark:bg-gray-700"
            />
            <input
              type="email"
              value={currentUser.email}
              readOnly
              className="input bg-gray-100 dark:bg-gray-700"
            />
          </div>

          <button
            type="submit"
            className="md:col-span-2 bg-green-600 text-white py-2 px-6 rounded hover:bg-green-700 transition cursor-pointer"
          >
            Update Tip
          </button>
        </form>
      </div>
    </section>
  );
};

export default UpdateTip;

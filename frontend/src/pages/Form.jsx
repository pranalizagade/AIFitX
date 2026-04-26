import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Form() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "female",
    height: "",
    weight: "",
    goal: "maintain",
    activity: "moderate"
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Save user data
    localStorage.setItem("user", JSON.stringify(formData));

    navigate("/dashboard");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-green-50 to-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-2xl shadow-xl w-[400px]"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Personalize Your Plan ✨
        </h2>

        <input
          name="name"
          placeholder="Name"
          className="w-full mb-3 p-3 border rounded-lg"
          onChange={handleChange}
        />

        <input
          name="age"
          type="number"
          placeholder="Age"
          className="w-full mb-3 p-3 border rounded-lg"
          onChange={handleChange}
        />

        <select
          name="gender"
          className="w-full mb-3 p-3 border rounded-lg"
          onChange={handleChange}
        >
          <option value="female">Female</option>
          <option value="male">Male</option>
        </select>

        <input
          name="height"
          type="number"
          placeholder="Height (cm)"
          className="w-full mb-3 p-3 border rounded-lg"
          onChange={handleChange}
        />

        <input
          name="weight"
          type="number"
          placeholder="Weight (kg)"
          className="w-full mb-3 p-3 border rounded-lg"
          onChange={handleChange}
        />

        <select
          name="goal"
          className="w-full mb-3 p-3 border rounded-lg"
          onChange={handleChange}
        >
          <option value="maintain">Maintain</option>
          <option value="loss">Weight Loss</option>
          <option value="gain">Weight Gain</option>
        </select>

        <select
          name="activity"
          className="w-full mb-5 p-3 border rounded-lg"
          onChange={handleChange}
        >
          <option value="low">Low Activity</option>
          <option value="moderate">Moderate</option>
          <option value="high">High</option>
        </select>

        <button className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition">
          Generate Plan 🚀
        </button>
      </form>
    </div>
  );
}
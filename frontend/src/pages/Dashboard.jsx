import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import Chatbot from "../components/Chatbot";
import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [diet, setDiet] = useState([]);
  const [goal, setGoal] = useState("maintain");
  const [dietType, setDietType] = useState("all");

  const heightM = user?.height / 100;
  const bmi = (user?.weight / (heightM * heightM)).toFixed(1);

  let category = "";
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 25) category = "Normal";
  else if (bmi < 30) category = "Overweight";
  else category = "Obese";

  const minWeight = (18.5 * heightM * heightM).toFixed(1);
  const maxWeight = (24.9 * heightM * heightM).toFixed(1);

  const fetchDiet = async () => {
    const res = await axios.post("http://127.0.0.1:5000/diet-plan", {
      goal,
      dietType
    });
    setDiet(res.data);
  };

  useEffect(() => {
    fetchDiet();
  }, []);

  const downloadPDF = async () => {
    const res = await axios.post(
      "http://127.0.0.1:5000/download-pdf",
      { user, diet },
      { responseType: "blob" }
    );

    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement("a");
    link.href = url;
    link.download = "diet_plan.pdf";
    link.click();
  };

  const chartData = [
    { day: "Mon", calories: 1800 },
    { day: "Tue", calories: 2000 },
    { day: "Wed", calories: 1700 },
    { day: "Thu", calories: 1900 },
    { day: "Fri", calories: 2100 },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-green-200 via-white to-green-300">

      {/* SIDEBAR */}
      <div className="w-64 bg-white/30 backdrop-blur-xl p-6 shadow-2xl border-r">
        <h1 className="text-2xl font-bold text-green-700 mb-6">AIFitX ✨</h1>
        <ul className="space-y-4 text-gray-700">
          <li className="text-green-600 font-semibold">Dashboard</li>
          <li className="hover:text-green-500 cursor-pointer">Nutrition</li>
          <li className="hover:text-green-500 cursor-pointer">Workout</li>
          <li className="hover:text-green-500 cursor-pointer">Progress</li>
        </ul>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-8">

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold mb-6"
        >
          Welcome {user?.name || "User"} 👋
        </motion.h1>

        {/* CONTROLS */}
        <div className="flex gap-4 mb-6 flex-wrap">
          <select value={goal} onChange={(e) => setGoal(e.target.value)} className="p-2 rounded-xl shadow">
            <option value="maintain">Maintain</option>
            <option value="weight loss">Weight Loss</option>
            <option value="muscle">Muscle Gain</option>
          </select>

          <select value={dietType} onChange={(e) => setDietType(e.target.value)} className="p-2 rounded-xl shadow">
            <option value="veg">Veg</option>
            <option value="non-veg">Non-Veg</option>
            <option value="all">Veg + Non-Veg</option>
          </select>

          <button
            onClick={fetchDiet}
            className="bg-gradient-to-r from-green-500 to-green-700 text-white px-5 py-2 rounded-xl shadow hover:scale-105 transition"
          >
            Generate Plan 🚀
          </button>

          <button
            onClick={downloadPDF}
            className="bg-black text-white px-5 py-2 rounded-xl shadow hover:scale-105 transition"
          >
            Download PDF 📄
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {[ 
            { label: "BMI", value: bmi },
            { label: "Category", value: category },
            { label: "Ideal Weight", value: `${minWeight}-${maxWeight} kg` },
            { label: "Your Weight", value: `${user?.weight} kg` }
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white/40 backdrop-blur-lg p-5 rounded-2xl shadow-lg border"
            >
              <p className="text-gray-600">{item.label}</p>
              <h2 className="text-xl font-bold">{item.value}</h2>
            </motion.div>
          ))}
        </div>

        {/* AI SUGGESTIONS */}
        <div className="bg-white/50 backdrop-blur-lg p-5 rounded-xl shadow mb-6">
          {goal === "weight loss" && <p>🔥 Burn fat with calorie deficit + cardio daily</p>}
          {goal === "muscle" && <p>💪 High protein + strength training is key</p>}
          {goal === "maintain" && <p>⚖️ Stay balanced & consistent</p>}
        </div>

        {/* DIET PLAN */}
        <div className="mb-6">
          <h2 className="text-xl font-bold mb-4">Weekly Diet Plan 🗓️</h2>

          <div className="grid grid-cols-2 gap-6">
            {diet.map((day, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.03 }}
                className="bg-gradient-to-br from-green-100 to-green-200 p-5 rounded-2xl shadow-lg"
              >
                <h3 className="font-bold mb-3">{day.day}</h3>

                {["breakfast", "lunch", "dinner", "snack"].map((meal) => {
  const item = day[meal];

  return (
    <div
      key={meal}
      className="flex justify-between items-center bg-white/70 px-3 py-2 rounded-lg mb-2 shadow-sm"
    >
      <div>
        <span className="font-semibold capitalize">{meal}:</span>{" "}
        {item?.name || "N/A"}
      </div>

      <div className="flex gap-2 text-xs">
        <span className="bg-green-100 px-2 py-1 rounded">
          🔥 {item?.calories || 0} kcal
        </span>
        <span className="bg-blue-100 px-2 py-1 rounded">
          💪 {item?.protein || 0}g
        </span>
      </div>
    </div>
  );
})}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CHART */}
        <div className="bg-white/50 backdrop-blur-lg p-6 rounded-xl shadow">
          <h2 className="mb-4 font-semibold">Weekly Calories 📊</h2>
          <LineChart width={500} height={200} data={chartData}>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="calories" stroke="#16a34a" strokeWidth={3} />
          </LineChart>
        </div>

      </div>

      <Chatbot />
    </div>
  );
}
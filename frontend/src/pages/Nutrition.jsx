import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function Nutrition() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [diet, setDiet] = useState([]);
  const [goal, setGoal] = useState("maintain");
  const [dietType, setDietType] = useState("all");

  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);

  const heightM = user?.height / 100;

  const bmi = (
    user?.weight / (heightM * heightM)
  ).toFixed(1);

  let category = "";

  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 25) category = "Normal";
  else if (bmi < 30) category = "Overweight";
  else category = "Obese";

  const minWeight = (
    18.5 * heightM * heightM
  ).toFixed(1);

  const maxWeight = (
    24.9 * heightM * heightM
  ).toFixed(1);

  const fetchDiet = async () => {

    try {

      setLoading(true);

      const res = await axios.post(
        "http://127.0.0.1:5000/diet-plan",
        {
          goal,
          dietType
        }
      );

      setDiet(res.data);

      setGenerated(true);

      setTimeout(() => {
        setLoading(false);
      }, 1200);

    } catch (err) {

      console.log(err);

      setLoading(false);
    }
  };

  const downloadPDF = async () => {

    const res = await axios.post(
      "http://127.0.0.1:5000/download-pdf",
      { user, diet },
      { responseType: "blob" }
    );

    const url = window.URL.createObjectURL(
      new Blob([res.data])
    );

    const link = document.createElement("a");

    link.href = url;

    link.download = "diet_plan.pdf";

    link.click();
  };

  return (

    <div className="pb-20">

      {/* TITLE */}

      <div className="mb-10">

        <h1 className="text-4xl font-extrabold text-[#0f172a] tracking-tight">
          Smart Nutrition Planner 🥗
        </h1>

        <p className="text-gray-500 text-lg mt-3">
          AI powered personalized meal recommendations
        </p>

      </div>

      {/* CONTROLS */}

      <div className="flex flex-wrap gap-4 mb-12 bg-white/70 backdrop-blur-xl p-6 rounded-[30px] shadow-xl border border-white">

        <select
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          className="px-5 py-4 rounded-2xl shadow border bg-white min-w-[200px] outline-none"
        >
          <option value="maintain">
            Maintain
          </option>

          <option value="weight loss">
            Weight Loss
          </option>

          <option value="muscle">
            Muscle Gain
          </option>
        </select>

        <select
          value={dietType}
          onChange={(e) => setDietType(e.target.value)}
          className="px-5 py-4 rounded-2xl shadow border bg-white min-w-[220px] outline-none"
        >
          <option value="veg">
            Veg
          </option>

          <option value="nonveg">
            Non-Veg
          </option>

          <option value="all">
            Veg + Non-Veg
          </option>
        </select>

        <button
          onClick={fetchDiet}
          className="bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-105 hover:shadow-green-300/50 hover:shadow-2xl text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300"
        >
          Generate Plan 🚀
        </button>

        {generated && (

          <button
            onClick={downloadPDF}
            className="bg-black hover:scale-105 transition-all duration-300 text-white px-8 py-4 rounded-2xl font-semibold shadow-lg"
          >
            Download PDF 📄
          </button>

        )}

      </div>

      {/* BMI STATS */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">

        <div className="bg-white rounded-[28px] p-6 shadow-lg hover:-translate-y-1 transition-all">

          <p className="text-gray-500 mb-2">
            📊 BMI
          </p>

          <h2 className="text-4xl font-extrabold text-[#0f172a]">
            {bmi}
          </h2>

        </div>

        <div className="bg-white rounded-[28px] p-6 shadow-lg hover:-translate-y-1 transition-all">

          <p className="text-gray-500 mb-2">
            🏷 Category
          </p>

          <h2 className="text-3xl font-extrabold text-[#0f172a]">
            {category}
          </h2>

        </div>

        <div className="bg-white rounded-[28px] p-6 shadow-lg hover:-translate-y-1 transition-all">

          <p className="text-gray-500 mb-2">
            ⚖ Ideal Weight
          </p>

          <h2 className="text-3xl font-extrabold text-[#0f172a]">
            {minWeight}-{maxWeight} kg
          </h2>

        </div>

        <div className="bg-white rounded-[28px] p-6 shadow-lg hover:-translate-y-1 transition-all">

          <p className="text-gray-500 mb-2">
            💪 Your Weight
          </p>

          <h2 className="text-4xl font-extrabold text-[#0f172a]">
            {user?.weight} kg
          </h2>

        </div>

      </div>

      {/* AI MESSAGE */}

      <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-[30px] p-8 shadow-2xl mb-12 text-white">

        {goal === "weight loss" && (
          <h2 className="text-2xl font-bold">
            🔥 Burn fat with smart calorie deficit
          </h2>
        )}

        {goal === "muscle" && (
          <h2 className="text-2xl font-bold">
            💪 High protein & strength training recommended
          </h2>
        )}

        {goal === "maintain" && (
          <h2 className="text-2xl font-bold">
            ⚖ Stay balanced & consistent
          </h2>
        )}

      </div>

      {/* LOADING */}

      {loading && (

        <div className="flex justify-center items-center py-20">

          <div className="text-center">

            <div className="w-20 h-20 border-[6px] border-green-200 border-t-green-500 rounded-full animate-spin mx-auto"></div>

            <p className="mt-6 text-2xl font-bold text-green-600">
              AI is generating your nutrition plan...
            </p>

          </div>

        </div>
      )}

      {/* WEEKLY PLAN */}

      {generated && !loading && (

        <div>

          <h2 className="text-3xl font-extrabold text-[#0f172a] mb-8">
            Weekly Diet Plan 🗓️
          </h2>

          <div className="space-y-10">

            {diet.map((day, i) => (

              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-[40px] p-8 shadow-2xl"
              >

                <h2 className="text-4xl font-extrabold text-green-700 mb-10">
                  {day.day}
                </h2>

                <div className="grid md:grid-cols-2 gap-8">

                  {[
                    ["breakfast", "🌅 Breakfast"],
                    ["lunch", "☀ Lunch"],
                    ["dinner", "🌙 Dinner"],
                    ["snack", "🍎 Snack"]
                  ].map(([mealKey, mealTitle]) => {

                    const item = day[mealKey];

                    return (

                      <motion.div
                        whileHover={{
                          y: -10,
                          scale: 1.02
                        }}
                        key={mealKey}
                        className="group bg-white rounded-[28px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100"
                      >

                        <div className="overflow-hidden">

                          <img
                            src={`/foods/${item.image}`}
                            alt={item.name}
                            className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                          />

                        </div>

                        <div className="p-6">

                          <p className="font-semibold text-gray-500 mb-3">
                            {mealTitle}
                          </p>

                          <h3 className="text-2xl font-bold mb-2 text-[#0f172a]">
                            {item.name}
                          </h3>

                          <p className="text-gray-500 mb-5">
                            {item.quantity}
                          </p>

                          <div className="flex flex-wrap gap-3">

                            <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-semibold text-sm">
                              🔥 {item.calories} kcal
                            </span>

                            <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full font-semibold text-sm">
                              💪 {item.protein}g
                            </span>

                            <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full font-semibold text-sm">
                              {item.diet}
                            </span>

                          </div>

                        </div>

                      </motion.div>
                    );
                  })}

                </div>

              </motion.div>
            ))}

          </div>

        </div>
      )}

    </div>
  );
}
import { useNavigate } from "react-router-dom";

import { motion } from "framer-motion";


export default function Home() {
  const navigate = useNavigate();
  

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eef2ff] via-white to-[#ecfdf5] font-sans">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-16 py-6">
        <h1 className="text-2xl font-bold text-green-600">AIFitX</h1>

        <div className="space-x-10 text-gray-600">
          <span className="hover:text-green-500 cursor-pointer">Home</span>
          <span className="hover:text-green-500 cursor-pointer">About</span>
          <span className="hover:text-green-500 cursor-pointer">Contact</span>
        </div>
      </nav>

      {/* HERO SECTION */}
      <div className="grid md:grid-cols-2 items-center px-16 mt-20">

        {/* LEFT TEXT */}
        <div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-bold leading-tight"
          >
            Meet <span className="text-green-500">AIFitX</span><br />
            Health Made Easy <br /> With AI.
          </motion.h1>

          <p className="mt-6 text-gray-600 text-lg max-w-md">
            Get personalized diet plans, workout routines and track your fitness journey with AI-powered insights.
          </p>

          <div className="mt-8 flex gap-4">
            <button
              onClick={() => navigate("/form")}
              className="bg-green-500 text-white px-8 py-4 rounded-xl shadow-lg hover:bg-green-600"
            >
              Try AIFitX 🚀
            </button>

            

            <button className="border px-8 py-4 rounded-xl">
              Learn More
            </button>
          </div>

        </div>

        {/* RIGHT UI CARDS */}
        <div className="relative flex justify-center mt-10 md:mt-0">

          {/* MAIN CARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-6 rounded-3xl shadow-2xl w-80"
          >
            <h3 className="font-semibold">Daily Stats</h3>

            <div className="mt-4 space-y-2 text-sm">
              <p>Calories: 1800 kcal</p>
              <p>Protein: 90g</p>
              <p>Steps: 8,200</p>
            </div>
          </motion.div>

          {/* FLOATING CARD */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute -bottom-10 -right-10 bg-green-100 p-5 rounded-2xl shadow-lg"
          >
            <p className="text-sm font-medium">AI Suggestion</p>
            <p className="text-xs text-gray-600 mt-1">
              Eat high protein diet today 💪
            </p>
          </motion.div>

        </div>

      </div>

      {/* FEATURES */}
      <div className="grid md:grid-cols-3 gap-10 px-16 mt-32">

        {[
          { title: "Diet Plans", desc: "AI calorie-based meal plans" },
          { title: "Workout", desc: "Smart fitness routines" },
          { title: "Progress", desc: "Track your journey" },
        ].map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="p-8 bg-white rounded-2xl shadow-lg"
          >
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="text-gray-500 mt-2">{item.desc}</p>
          </motion.div>
        ))}

      </div>

      {/* FOOTER */}
      <footer className="text-center mt-32 py-10 text-gray-500">
        © 2026 AIFitX
      </footer>

    </div>
  );
}
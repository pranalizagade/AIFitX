import { useState } from "react";
import Workout from "./Workout";
import Nutrition from "./Nutrition";
import Chatbot from "../components/Chatbot";

export default function Dashboard() {

  const [activeMenu, setActiveMenu] = useState("dashboard");

  return (

    <div className="min-h-screen flex bg-[#edf7f1]">

      {/* SIDEBAR */}

      <div className="w-64 bg-[#dff1e6] min-h-screen p-8 shadow-lg sticky top-0">

        {/* LOGO */}

        <h1 className="text-4xl font-extrabold text-green-600 tracking-tight">
          AIFitX ✨
        </h1>

        {/* MENU */}

        <div className="space-y-7 mt-14">

          <button
            onClick={() => setActiveMenu("dashboard")}
            className={`block text-left text-lg font-semibold transition ${
              activeMenu === "dashboard"
                ? "text-green-600"
                : "text-gray-700 hover:text-green-500"
            }`}
          >
            🏠 Dashboard
          </button>

          <button
            onClick={() => setActiveMenu("nutrition")}
            className={`block text-left text-lg font-semibold transition ${
              activeMenu === "nutrition"
                ? "text-green-600"
                : "text-gray-700 hover:text-green-500"
            }`}
          >
            🥗 Nutrition
          </button>

          <button
            onClick={() => setActiveMenu("workout")}
            className={`block text-left text-lg font-semibold transition ${
              activeMenu === "workout"
                ? "text-green-600"
                : "text-gray-700 hover:text-green-500"
            }`}
          >
            🏋 Workout
          </button>

          <button
            onClick={() => setActiveMenu("progress")}
            className={`block text-left text-lg font-semibold transition ${
              activeMenu === "progress"
                ? "text-green-600"
                : "text-gray-700 hover:text-green-500"
            }`}
          >
            📈 Progress
          </button>

        </div>

        {/* AI CARD */}

        <div className="mt-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-[28px] p-6 text-white shadow-2xl">

          <h2 className="text-xl font-bold">
            AI Coach 🤖
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-green-50">
            Personalized fitness guidance powered by AI recommendations.
          </p>

        </div>

      </div>

      {/* MAIN */}

      <div className="flex-1 p-10 overflow-y-auto">

        {/* DASHBOARD */}

        {activeMenu === "dashboard" && (

          <div>

            {/* HERO */}

            <div>

              <h1 className="text-4xl font-bold text-[#0f172a] leading-tight tracking-tight">
                Welcome Pranali 👋
              </h1>

              <p className="mt-2 text-base text-gray-500">
                Personalized AI Diet & Fitness Recommendation System
              </p>

            </div>

            {/* STATS */}

            <div className="grid md:grid-cols-4 gap-6 mt-10">

              <div className="bg-white/80 backdrop-blur-xl rounded-[24px] p-6 shadow-lg hover:-translate-y-1 transition-all duration-300 border border-white">

                <p className="text-gray-500 text-sm">
                  📊 BMI
                </p>

                <h2 className="text-3xl font-bold mt-3 text-[#0f172a]">
                  23.2
                </h2>

              </div>

              <div className="bg-white/80 backdrop-blur-xl rounded-[24px] p-6 shadow-lg hover:-translate-y-1 transition-all duration-300 border border-white">

                <p className="text-gray-500 text-sm">
                  🏷 Category
                </p>

                <h2 className="text-2xl font-bold mt-3 text-[#0f172a]">
                  Normal
                </h2>

              </div>

              <div className="bg-white/80 backdrop-blur-xl rounded-[24px] p-6 shadow-lg hover:-translate-y-1 transition-all duration-300 border border-white">

                <p className="text-gray-500 text-sm">
                  ⚖ Ideal Weight
                </p>

                <h2 className="text-2xl font-bold mt-3 text-[#0f172a]">
                  46-62 kg
                </h2>

              </div>

              <div className="bg-white/80 backdrop-blur-xl rounded-[24px] p-6 shadow-lg hover:-translate-y-1 transition-all duration-300 border border-white">

                <p className="text-gray-500 text-sm">
                  💪 Weight
                </p>

                <h2 className="text-3xl font-bold mt-3 text-[#0f172a]">
                  58 kg
                </h2>

              </div>

            </div>

            {/* MOTIVATION */}

            <div className="bg-gradient-to-r from-green-500 to-emerald-600 mt-10 rounded-[28px] p-8 shadow-2xl text-white">

              <h2 className="text-2xl font-bold">
                ⚖ Stay balanced & consistent
              </h2>

              <p className="mt-3 text-base text-green-50 leading-relaxed">
                Your AI fitness companion helps you maintain healthy habits through smart nutrition and personalized workout guidance.
              </p>

            </div>

            {/* FEATURE CARDS */}

            <div className="grid md:grid-cols-3 gap-7 mt-12">

              {/* NUTRITION */}

              <div
                onClick={() => setActiveMenu("nutrition")}
                className="cursor-pointer bg-gradient-to-br from-green-500 to-emerald-700 rounded-[28px] p-7 text-white shadow-2xl hover:scale-[1.03] transition duration-300"
              >

                <h2 className="text-2xl font-bold">
                  Smart Nutrition 🥗
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-white/90">
                  AI-generated meal plans based on your fitness goals and dietary preferences.
                </p>

                <button className="mt-6 bg-white text-green-700 px-5 py-2 rounded-full font-semibold shadow-lg">
                  Explore →
                </button>

              </div>

              {/* WORKOUT */}

              <div
                onClick={() => setActiveMenu("workout")}
                className="cursor-pointer bg-gradient-to-br from-blue-500 to-cyan-700 rounded-[28px] p-7 text-white shadow-2xl hover:scale-[1.03] transition duration-300"
              >

                <h2 className="text-2xl font-bold">
                  Workout AI 🏋
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-white/90">
                  Generate personalized workout routines according to your level and goals.
                </p>

                <button className="mt-6 bg-white text-blue-700 px-5 py-2 rounded-full font-semibold shadow-lg">
                  Start →
                </button>

              </div>

              {/* CHATBOT */}

              <div className="bg-gradient-to-br from-purple-500 to-pink-700 rounded-[28px] p-7 text-white shadow-2xl hover:scale-[1.03] transition duration-300">

                <h2 className="text-2xl font-bold">
                  AI Assistant 🤖
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-white/90">
                  Ask questions about calories, workouts, BMI and healthy habits instantly.
                </p>

                <button className="mt-6 bg-white text-pink-700 px-5 py-2 rounded-full font-semibold shadow-lg">
                  Chat →
                </button>

              </div>

            </div>

            {/* BIG BANNER */}

            <div className="mt-16 bg-gradient-to-r from-[#071127] via-[#0f172a] to-[#1e293b] rounded-[32px] p-10 text-white shadow-2xl overflow-hidden relative">

              <div className="md:flex justify-between items-center gap-10">

                <div>

                  <h1 className="text-4xl font-bold leading-tight">
                    Transform Your <br />
                    Fitness Journey 🚀
                  </h1>

                  <p className="mt-5 text-base text-gray-300 max-w-2xl leading-relaxed">
                    AI-powered recommendations designed to help you achieve your dream body with smart tracking and personalized plans.
                  </p>

                </div>

                <img
                  src="/home/fitness.png"
                  alt="fitness"
                  className="w-[240px] rounded-[24px] shadow-2xl object-cover hover:scale-105 transition duration-500"
                />

              </div>

            </div>

            {/* FOOTER */}

            <div className="mt-20 border-t border-gray-200 pt-8 pb-6">

              <div className="flex flex-col md:flex-row justify-between items-center gap-6">

                {/* LEFT */}

                <div>

                  <h1 className="text-xl font-bold text-green-600 tracking-tight">
                    AIFitX ✨
                  </h1>

                  <p className="text-gray-500 text-sm mt-1">
                    AI Powered Fitness Platform
                  </p>

                </div>

                {/* RIGHT */}

                <div className="text-sm text-gray-400">
                  © 2026 AIFitX — Built with AI 💚
                </div>

              </div>

            </div>

          </div>

        )}

        {/* NUTRITION */}

        {activeMenu === "nutrition" && (
          <Nutrition />
        )}

        {/* WORKOUT */}

        {activeMenu === "workout" && (
          <Workout />
        )}

        {/* PROGRESS */}

        {activeMenu === "progress" && (

          <div>

            <h1 className="text-4xl font-bold text-[#0f172a]">
              Progress Analytics 📈
            </h1>

            <p className="mt-3 text-base text-gray-500">
              Track your workout consistency and transformation journey.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mt-12">

              <div className="bg-white rounded-[24px] p-8 shadow-xl">

                <h2 className="text-xl font-bold">
                  Calories Burned 🔥
                </h2>

                <p className="text-4xl font-bold mt-6 text-orange-500">
                  1250
                </p>

              </div>

              <div className="bg-white rounded-[24px] p-8 shadow-xl">

                <h2 className="text-xl font-bold">
                  Workout Streak ⚡
                </h2>

                <p className="text-4xl font-bold mt-6 text-green-500">
                  18 Days
                </p>

              </div>

              <div className="bg-white rounded-[24px] p-8 shadow-xl">

                <h2 className="text-xl font-bold">
                  Weight Change ⚖
                </h2>

                <p className="text-4xl font-bold mt-6 text-blue-500">
                  -4 KG
                </p>

              </div>

            </div>

          </div>

        )}

      </div>

      <Chatbot />

    </div>

  );
}
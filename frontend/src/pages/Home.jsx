import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    title: "Personalized Diet Plans",
    desc: "AI-generated meal plans based on your goals, calories and preferences.",
    image: "/home/diet.png",
  },

  {
    title: "AI Workout Plans",
    desc: "Smart workout recommendations for fat loss, muscle gain and fitness.",
    image: "/home/workout.png",
  },

  {
    title: "Smart AI Assistant",
    desc: "Ask fitness, calories, BMI and diet related questions instantly.",
    image: "/home/chatbot.png",
  },

  {
    title: "Track Your Progress",
    desc: "Monitor BMI, calories, protein intake and weekly diet plans.",
    image: "/home/dashboard.png",
  },
];

export default function Home() {

  const navigate = useNavigate();

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  return (

    <div className="min-h-screen bg-[#f7f8f5] overflow-hidden">

      {/* NAVBAR */}

      <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">

        <div className="flex justify-between items-center px-14 py-5">

          {/* LOGO */}

          <h1
            onClick={() => navigate("/")}
            className="text-4xl font-black tracking-tight text-green-600 cursor-pointer"
          >
            AIFitX
          </h1>

          {/* MENU */}

          <div className="flex items-center gap-10 text-gray-700 font-semibold">

            <a
              href="#home"
              className="hover:text-green-600 transition"
            >
              Home
            </a>

            <a
              href="#features"
              className="hover:text-green-600 transition"
            >
              Features
            </a>

            <a
              href="#about"
              className="hover:text-green-600 transition"
            >
              About
            </a>

            <a
              href="#contact"
              className="hover:text-green-600 transition"
            >
              Contact
            </a>

            <button
              onClick={() => navigate("/form")}
              className="bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700 transition shadow-lg"
            >
              Get Started
            </button>

          </div>

        </div>

      </nav>

      {/* HERO */}

      <section
        id="home"
        className="grid md:grid-cols-2 min-h-screen pt-28"
      >

        {/* LEFT */}

        <div className="flex flex-col justify-center px-16">

          <motion.h1
            key={slides[current].title}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-7xl font-black leading-tight text-[#111827]"
          >
            Smart AI <br />

            <span className="text-green-600">
              Fitness
            </span>{" "}

            Assistant
          </motion.h1>

          <motion.h2
            key={slides[current].desc}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold mt-8 text-gray-800"
          >
            {slides[current].title}
          </motion.h2>

          <motion.p
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="mt-5 text-gray-600 text-lg max-w-lg leading-relaxed"
          >
            {slides[current].desc}
          </motion.p>

          {/* BUTTONS */}

          <div className="flex gap-5 mt-10">

            <button
              onClick={() => navigate("/form")}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-xl transition"
            >
              Try AIFitX 🚀
            </button>

            <button
              onClick={() => navigate("/workout")}
              className="border-2 border-gray-300 px-8 py-4 rounded-full text-lg font-semibold hover:bg-white transition"
            >
              Explore Workouts
            </button>

          </div>

          {/* SLIDER BUTTONS */}

          <div className="flex gap-5 mt-14">

            <button
              onClick={prevSlide}
              className="w-16 h-16 rounded-full border-2 border-gray-300 text-3xl hover:bg-white transition"
            >
              ←
            </button>

            <button
              onClick={nextSlide}
              className="w-16 h-16 rounded-full bg-green-600 text-white text-3xl hover:bg-green-700 transition"
            >
              →
            </button>

          </div>

        </div>

        {/* RIGHT */}

        <div className="relative flex items-center justify-center overflow-hidden">

          <AnimatePresence mode="wait">

            <motion.div
              key={slides[current].image}
              initial={{ x: 200, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -200, opacity: 0 }}
              transition={{ duration: 0.7 }}
              className="absolute w-full h-full flex items-center justify-center"
            >

              <img
                src={slides[current].image}
                alt="slide"
                className="w-[90%] h-[80%] object-cover rounded-l-[60px] shadow-2xl"
              />

            </motion.div>

          </AnimatePresence>

        </div>

      </section>

      {/* FEATURES */}

      <section
        id="features"
        className="grid md:grid-cols-4 gap-6 px-12 pb-16 -mt-8"
      >

        {[
          "🥗 AI Meal Plans",
          "🏋️ Workout Guide",
          "🤖 Smart Chatbot",
          "📊 BMI Tracking",
        ].map((item, i) => (

          <motion.div
            whileHover={{ y: -8 }}
            key={i}
            className="bg-white p-6 rounded-3xl shadow-lg text-center font-semibold text-gray-700 hover:shadow-2xl transition"
          >
            {item}
          </motion.div>

        ))}

      </section>

      {/* ABOUT */}

      <section
        id="about"
        className="px-16 py-24"
      >

        <div className="bg-white rounded-[40px] p-16 shadow-xl">

          <h2 className="text-5xl font-black text-[#111827]">
            Why AIFitX?
          </h2>

          <p className="text-gray-600 text-xl mt-8 leading-9 max-w-4xl">
            AIFitX combines artificial intelligence with fitness
            science to create smart diet plans, workout guidance,
            calorie tracking and personalized health assistance.
            Built for modern users who want realistic and practical
            fitness solutions.
          </p>

        </div>

      </section>

      {/* FOOTER */}

      <footer
        id="contact"
        className="bg-[#0f172a] text-white mt-10 rounded-t-[40px]"
      >

        <div className="grid md:grid-cols-4 gap-12 px-14 py-16">

          {/* BRAND */}

          <div>

            <h1 className="text-4xl font-black text-green-400">
              AIFitX
            </h1>

            <p className="text-gray-400 mt-5 leading-7">
              Smart AI-powered fitness and nutrition platform
              helping users achieve better health with
              personalized recommendations.
            </p>

          </div>

          {/* LINKS */}

          <div>

            <h3 className="font-bold text-lg mb-5">
              Quick Links
            </h3>

            <div className="space-y-3 text-gray-400">

              <p
                onClick={() => navigate("/")}
                className="hover:text-green-400 cursor-pointer"
              >
                Home
              </p>

              <p
                onClick={() => navigate("/workout")}
                className="hover:text-green-400 cursor-pointer"
              >
                Workout
              </p>

              <p className="hover:text-green-400 cursor-pointer">
                Dashboard
              </p>

              <p className="hover:text-green-400 cursor-pointer">
                Contact
              </p>

            </div>

          </div>

          {/* FEATURES */}

          <div>

            <h3 className="font-bold text-lg mb-5">
              Features
            </h3>

            <div className="space-y-3 text-gray-400">

              <p>🥗 AI Meal Plans</p>

              <p>🏋 Workout Guide</p>

              <p>🤖 Smart Chatbot</p>

              <p>📊 BMI Tracking</p>

            </div>

          </div>

          {/* CONTACT */}

          <div>

            <h3 className="font-bold text-lg mb-5">
              Connect
            </h3>

            <div className="space-y-3 text-gray-400">

              <p>Pune, India 🇮🇳</p>

              <p>aifitx@gmail.com</p>

              <p>+91 9881820921</p>

            </div>

          </div>

        </div>

        {/* BOTTOM */}

        <div className="border-t border-gray-800 py-6 text-center text-gray-500">

          © 2026 AIFitX — Built with AI & React

        </div>

      </footer>

    </div>
  );
}
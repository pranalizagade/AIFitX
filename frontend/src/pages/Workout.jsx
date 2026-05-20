import { useState } from "react";
import { motion } from "framer-motion";

const categories = [
  {
    title: "Chest Workout",
    image: "/workout/chest.png",
  },

  {
    title: "Yoga & Mobility",
    image: "/workout/yoga.png",
  },

  {
    title: "HIIT Training",
    image: "/workout/hiit.png",
  },

  {
    title: "Beginner Fitness",
    image: "/workout/beginner.png",
  },
];

export default function Workout() {

  const [goal, setGoal] = useState("fatloss");
  const [level, setLevel] = useState("beginner");
  const [location, setLocation] = useState("home");

  const [workout, setWorkout] = useState([]);

  // ---------------- AI WORKOUT GENERATOR ----------------

  const generateWorkout = () => {

    let generated = [];

    // FAT LOSS

    if (goal === "fatloss") {

      generated = [

        {
          name: "Jumping Jacks",
          sets: "3",
          reps: "25",
          calories: "120 kcal",
          difficulty: "Easy",
        },

        {
          name: "Mountain Climbers",
          sets: "4",
          reps: "20",
          calories: "150 kcal",
          difficulty: "Medium",
        },

        {
          name: "Burpees",
          sets: "3",
          reps: "15",
          calories: "180 kcal",
          difficulty: "Hard",
        },
      ];
    }

    // MUSCLE GAIN

    else if (goal === "muscle") {

      generated = [

        {
          name: "Pushups",
          sets: "4",
          reps: "15",
          calories: "100 kcal",
          difficulty: "Medium",
        },

        {
          name: "Squats",
          sets: "4",
          reps: "20",
          calories: "130 kcal",
          difficulty: "Medium",
        },

        {
          name: "Dumbbell Press",
          sets: "4",
          reps: "12",
          calories: "140 kcal",
          difficulty: "Hard",
        },
      ];
    }

    // MAINTAIN

    else {

      generated = [

        {
          name: "Walking",
          sets: "1",
          reps: "30 mins",
          calories: "100 kcal",
          difficulty: "Easy",
        },

        {
          name: "Stretching",
          sets: "2",
          reps: "15 mins",
          calories: "60 kcal",
          difficulty: "Easy",
        },

        {
          name: "Cycling",
          sets: "1",
          reps: "20 mins",
          calories: "120 kcal",
          difficulty: "Medium",
        },
      ];
    }

    setWorkout(generated);
  };

  return (

    <div className="min-h-screen bg-[#f7f8f5]">

      {/* HERO SECTION */}

      <div className="grid md:grid-cols-2 min-h-screen">

        {/* LEFT */}

        <div className="flex flex-col justify-center px-16">

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-7xl font-black leading-tight text-[#111827]"
          >
            AI Powered <br />

            <span className="text-green-600">
              Workout
            </span>{" "}

            Generator
          </motion.h1>

          <p className="mt-8 text-gray-600 text-xl leading-9 max-w-xl">

            Generate personalized workout routines
            based on your goals, fitness level
            and workout preferences.

          </p>

          {/* CONTROLS */}

          <div className="flex flex-wrap gap-5 mt-10">

            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="px-5 py-4 rounded-2xl bg-white shadow-lg"
            >

              <option value="fatloss">
                Fat Loss
              </option>

              <option value="muscle">
                Muscle Gain
              </option>

              <option value="maintain">
                Maintain Fitness
              </option>

            </select>

            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="px-5 py-4 rounded-2xl bg-white shadow-lg"
            >

              <option value="beginner">
                Beginner
              </option>

              <option value="intermediate">
                Intermediate
              </option>

              <option value="advanced">
                Advanced
              </option>

            </select>

            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="px-5 py-4 rounded-2xl bg-white shadow-lg"
            >

              <option value="home">
                Home Workout
              </option>

              <option value="gym">
                Gym Workout
              </option>

            </select>

          </div>

          {/* BUTTON */}

          <button
            onClick={generateWorkout}
            className="mt-10 bg-green-600 hover:bg-green-700 text-white px-10 py-5 rounded-full text-xl font-semibold shadow-2xl w-fit transition"
          >
            Generate Workout 🚀
          </button>

        </div>

        {/* RIGHT */}

        <div className="flex items-center justify-center p-10">

          <motion.img
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            src="/workout/gym.png"
            alt="gym"
            className="w-[90%] h-[80%] object-cover rounded-[50px] shadow-2xl"
          />

        </div>

      </div>

      {/* GENERATED WORKOUT */}

      <div className="px-16 pb-24">

        <h2 className="text-5xl font-black text-[#111827] mb-12">

          Your AI Workout Plan

        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {workout.map((item, i) => (

            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-[35px] shadow-xl"
            >

              <h3 className="text-3xl font-bold text-gray-800">

                {item.name}

              </h3>

              <div className="space-y-4 mt-8 text-lg text-gray-600">

                <p>🏋 Sets: {item.sets}</p>

                <p>🔁 Reps: {item.reps}</p>

                <p>🔥 Calories: {item.calories}</p>

                <p>⚡ Difficulty: {item.difficulty}</p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

      {/* FITNESS CATEGORIES */}

      <div className="px-16 pb-24">

        <h2 className="text-5xl font-black text-[#111827] mb-12">

          Workout Categories

        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          {categories.map((item, i) => (

            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white rounded-[35px] overflow-hidden shadow-xl"
            >

              <img
                src={item.image}
                alt={item.title}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold text-gray-800">

                  {item.title}

                </h3>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

      {/* AI TIPS */}

      <div className="px-16 pb-24">

        <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-[40px] p-16 text-white shadow-2xl">

          <h2 className="text-5xl font-black">

            AI Fitness Tips 💡

          </h2>

          <div className="grid md:grid-cols-3 gap-10 mt-12">

            <div className="bg-white/10 p-8 rounded-3xl backdrop-blur-md">

              <h3 className="text-2xl font-bold">
                Stay Consistent
              </h3>

              <p className="mt-4 text-lg text-white/80">
                Small consistent efforts lead to long-term fitness results.
              </p>

            </div>

            <div className="bg-white/10 p-8 rounded-3xl backdrop-blur-md">

              <h3 className="text-2xl font-bold">
                Prioritize Protein
              </h3>

              <p className="mt-4 text-lg text-white/80">
                Protein helps muscle recovery and improves body composition.
              </p>

            </div>

            <div className="bg-white/10 p-8 rounded-3xl backdrop-blur-md">

              <h3 className="text-2xl font-bold">
                Sleep Properly
              </h3>

              <p className="mt-4 text-lg text-white/80">
                Recovery and sleep are essential for muscle growth and fat loss.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
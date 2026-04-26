export function calculateHealth({ weight, height, gender, activity }) {
  height = height / 100;

  // BMI
  const bmi = (weight / (height * height)).toFixed(1);

  // BMR (Mifflin-St Jeor)
  let bmr;
  if (gender === "Male") {
    bmr = 10 * weight + 6.25 * height * 100 - 5 * 25 + 5;
  } else {
    bmr = 10 * weight + 6.25 * height * 100 - 5 * 25 - 161;
  }

  // Activity multiplier
  const activityMap = {
    Sedentary: 1.2,
    Moderate: 1.55,
    Active: 1.725,
  };

  const tdee = Math.round(bmr * (activityMap[activity] || 1.2));

  // Category
  let category;
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 25) category = "Normal";
  else category = "Overweight";

  return { bmi, bmr: Math.round(bmr), tdee, category };
}
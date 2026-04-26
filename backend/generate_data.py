import json
import random

# Real food names (mix Indian + common meals)
foods_list = [
    "Paneer Bhurji", "Chicken Curry", "Grilled Chicken", "Egg Omelette",
    "Boiled Eggs", "Paneer Tikka", "Rajma Chawal", "Dal Tadka",
    "Chapati Sabzi", "Vegetable Pulao", "Poha", "Upma",
    "Idli Sambar", "Dosa", "Masala Dosa", "Fruit Salad",
    "Banana Smoothie", "Oats with Milk", "Peanut Butter Sandwich",
    "Brown Rice + Dal", "Quinoa Salad", "Sprouts Salad",
    "Chole Bhature", "Aloo Paratha", "Mix Veg Curry",
    "Fish Curry", "Chicken Biryani", "Veg Biryani",
    "Palak Paneer", "Tofu Stir Fry"
]

goals = ["maintain", "weight loss", "muscle"]

data = []

for i in range(300):
    item = {
        "name": random.choice(foods_list),
        "calories": random.randint(150, 600),
        "protein": random.randint(5, 40),
        "goal": random.choice(goals)
    }
    data.append(item)

# Save file
with open("foods.json", "w") as f:
    json.dump(data, f, indent=2)

print("✅ 300 meals generated successfully!")
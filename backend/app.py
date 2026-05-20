from flask import Flask, request, jsonify, send_file
from flask_cors import CORS

import json
import random
import io

from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer
)

from reportlab.lib.styles import getSampleStyleSheet

# ---------------- APP ----------------

app = Flask(__name__)
CORS(app)

# ---------------- LOAD DATA ----------------

with open("foods.json", "r", encoding="utf-8") as f:
    foods = json.load(f)

# ---------------- DIET PLAN ----------------

@app.route("/diet-plan", methods=["POST"])
def diet_plan():

    data = request.json

    goal = data.get("goal", "maintain")
    diet_type = data.get("dietType", "all")

    # ---------------- FILTER DIET ----------------

    if diet_type == "veg":

        filtered_foods = [
            item for item in foods
            if item["diet"] == "veg"
        ]

    elif diet_type == "nonveg":

        filtered_foods = [
            item for item in foods
            if item["diet"] in ["nonveg", "egg"]
        ]

    else:

        filtered_foods = foods

    # ---------------- FILTER GOAL ----------------

    goal_foods = [

        item for item in filtered_foods

        if goal in item["goal"]
    ]

    # fallback

    if len(goal_foods) == 0:
        goal_foods = filtered_foods

    # ---------------- PICK MEAL ----------------

    def pick_meal(meal_type):

        meal_items = [

            item for item in goal_foods

            if item["meal"] == meal_type
        ]

        if len(meal_items) == 0:
            meal_items = goal_foods

        return random.choice(meal_items)

    # ---------------- GENERATE WEEK PLAN ----------------

    week_plan = []

    for i in range(7):

        day_plan = {

            "day": f"Day {i+1}",

            "breakfast": pick_meal("breakfast"),

            "lunch": pick_meal("lunch"),

            "dinner": pick_meal("dinner"),

            "snack": pick_meal("snacks")
        }

        week_plan.append(day_plan)

    return jsonify(week_plan)

# ---------------- PDF DOWNLOAD ----------------

@app.route("/download-pdf", methods=["POST"])
def download_pdf():

    data = request.json

    user = data.get("user")
    diet = data.get("diet")

    buffer = io.BytesIO()

    doc = SimpleDocTemplate(buffer)

    styles = getSampleStyleSheet()

    content = []

    # ---------------- TITLE ----------------

    content.append(

        Paragraph(
            "AIFitX - AI Diet Recommendation Report",
            styles["Title"]
        )
    )

    content.append(Spacer(1, 12))

    # ---------------- USER DETAILS ----------------

    content.append(

        Paragraph(
            f"<b>Name:</b> {user.get('name')}",
            styles["Normal"]
        )
    )

    content.append(

        Paragraph(
            f"<b>Weight:</b> {user.get('weight')} kg",
            styles["Normal"]
        )
    )

    content.append(

        Paragraph(
            f"<b>Height:</b> {user.get('height')} cm",
            styles["Normal"]
        )
    )

    content.append(

        Paragraph(
            f"<b>Goal:</b> {user.get('goal')}",
            styles["Normal"]
        )
    )

    content.append(Spacer(1, 16))

    # ---------------- DIET PLAN ----------------

    for day in diet:

        content.append(

            Paragraph(
                day["day"],
                styles["Heading2"]
            )
        )

        content.append(Spacer(1, 6))

        for meal in [
            "breakfast",
            "lunch",
            "dinner",
            "snack"
        ]:

            item = day[meal]

            text = f"""
            <b>{meal.capitalize()}</b><br/>
            {item['name']}<br/>
            Quantity: {item['quantity']}<br/>
            Calories: {item['calories']} kcal<br/>
            Protein: {item['protein']}g
            """

            content.append(

                Paragraph(
                    text,
                    styles["Normal"]
                )
            )

            content.append(Spacer(1, 8))

        content.append(Spacer(1, 12))

    doc.build(content)

    buffer.seek(0)

    return send_file(

        buffer,

        as_attachment=True,

        download_name="AIFitX_Diet_Plan.pdf",

        mimetype="application/pdf"
    )

# ---------------- AI CHATBOT ----------------

@app.route("/chat", methods=["POST"])
def chat():

    msg = request.json.get("message", "").lower()

    # FAT LOSS
    if "belly fat" in msg or "fat loss" in msg:
        reply = (
            "For fat loss focus on calorie deficit, daily walking, "
            "high protein meals and avoid sugary drinks."
        )

    # WEIGHT GAIN
    elif "weight gain" in msg or "gain weight" in msg:
        reply = (
            "Increase calories with healthy foods like bananas, "
            "peanut butter, paneer, rice and milk."
        )

    # PROTEIN
    elif "protein" in msg:
        reply = (
            "Good protein sources are eggs, paneer, chicken, "
            "soy chunks, dal and greek yogurt."
        )

    # BMI
    elif "bmi" in msg:
        reply = (
            "BMI helps estimate body weight category "
            "based on your height and weight."
        )

    # WORKOUT
    elif "workout" in msg or "exercise" in msg:
        reply = (
            "Combine strength training with cardio "
            "4-5 times weekly for best results."
        )

    # DIET
    elif "diet" in msg:
        reply = (
            "A balanced diet should include protein, fiber, "
            "healthy fats and enough water."
        )

    # CALORIES
    elif "calories" in msg:
        reply = (
            "To manage calories, track your meals and "
            "maintain a healthy balance between intake and activity."
        )

    # UNDERWEIGHT
    elif "underweight" in msg:
        reply = (
            "Focus on calorie surplus with protein-rich foods "
            "and strength training for healthy weight gain."
        )

    # OVERWEIGHT
    elif "overweight" in msg:
        reply = (
            "Focus on portion control, cardio workouts and "
            "consistent healthy eating habits."
        )

    # DEFAULT
    else:
        reply = (
            "Stay consistent with workouts, sleep properly "
            "and eat nutritious meals 💪"
        )

    return jsonify({
        "reply": reply
    })

# ---------------- RUN APP ----------------

if __name__ == "__main__":
    app.run(debug=True)
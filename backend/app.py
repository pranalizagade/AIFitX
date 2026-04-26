from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import json
import random
import io

from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet

app = Flask(__name__)
CORS(app)

# ---------------- LOAD DATA ----------------
with open("foods.json") as f:
    foods = json.load(f)

# ---------------- DIET PLAN ----------------
@app.route("/diet-plan", methods=["POST"])
def diet_plan():
    data = request.json
    goal = data.get("goal")
    diet_type = data.get("dietType")

    # Filter foods
    if diet_type != "all":
        filtered = [f for f in foods if f.get("type", "veg") == diet_type]
    else:
        filtered = foods

    def pick():
        return random.choice(filtered)

    week_plan = []

    for i in range(7):
        day = {
            "day": f"Day {i+1}",
            "breakfast": pick(),
            "lunch": pick(),
            "dinner": pick(),
            "snack": pick()
        }
        week_plan.append(day)

    return jsonify(week_plan)

# ---------------- PDF ----------------
@app.route("/download-pdf", methods=["POST"])
def download_pdf():
    data = request.json
    user = data.get("user")
    diet = data.get("diet")

    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer)

    styles = getSampleStyleSheet()
    content = []

    content.append(Paragraph("AIFitX - Weekly Diet Plan", styles["Title"]))
    content.append(Spacer(1, 12))

    content.append(Paragraph(f"Name: {user.get('name')}", styles["Normal"]))
    content.append(Paragraph(f"Weight: {user.get('weight')} kg", styles["Normal"]))
    content.append(Paragraph(f"Height: {user.get('height')} cm", styles["Normal"]))
    content.append(Spacer(1, 12))

    for day in diet:
        content.append(Paragraph(day["day"], styles["Heading2"]))
        content.append(Spacer(1, 6))

        for meal in ["breakfast", "lunch", "dinner", "snack"]:
            item = day[meal]
            text = f"{meal.capitalize()}: {item['name']} - {item['calories']} kcal, {item['protein']}g protein"
            content.append(Paragraph(text, styles["Normal"]))
            content.append(Spacer(1, 4))

        content.append(Spacer(1, 10))

    doc.build(content)
    buffer.seek(0)

    return send_file(buffer, as_attachment=True, download_name="diet_plan.pdf", mimetype="application/pdf")

# ---------------- CHATBOT ----------------
@app.route("/chat", methods=["POST"])
def chat():
    msg = request.json.get("message", "").lower()

    if "weight loss" in msg:
        reply = "🔥 Focus on calorie deficit + cardio daily"
    elif "muscle" in msg:
        reply = "💪 Increase protein & strength training"
    elif "diet" in msg:
        reply = "🥗 Eat balanced meals with protein, carbs & fiber"
    else:
        reply = "💧 Stay consistent & hydrated"

    return jsonify({"reply": reply})


if __name__ == "__main__":
    app.run(debug=True)
from flask import Flask, render_template, request, jsonify
from chatbot import get_response
import json

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json()

    user_message = data.get("message", "")

    bot_response = get_response(user_message)

    return jsonify({
        "response": bot_response
    })
@app.route("/category/<path:category>")
def get_category_questions(category):

    with open("faqs.json", "r", encoding="utf-8") as file:
        faqs = json.load(file)

    questions = [
        faq["question"]
        for faq in faqs
        if faq.get("category", "").lower() == category.lower()
    ]

    return jsonify({"questions": questions})


if __name__ == "__main__":
    app.run(debug=True)

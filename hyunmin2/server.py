from flask import Flask, request, jsonify, send_from_directory
from openai import OpenAI
import os

app = Flask(__name__, static_url_path='')

client = OpenAI(api_key=os.environ.get("OPENAI_API_KEY"))

@app.route("/")
def index():
    return send_from_directory(".", "ai.html")

@app.route("/ai.js")
def serve_js():
    return send_from_directory(".", "ai.js")

@app.route("/css/<path:filename>")
def serve_css(filename):
    return send_from_directory("css", filename)

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    messages = data["messages"]

    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=messages
        )

        reply = response.choices[0].message.content

        return jsonify({
            "reply": {
                "content": reply
            }
        })

    except Exception as e:
        return jsonify({
            "reply": {
                "content": f"에러 발생: {str(e)}"
            }
        })

if __name__ == "__main__":
    app.run(debug=True)
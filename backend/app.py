from flask import Flask, request, jsonify
from flask_cors import CORS
from ai import chat_with_ai

app = Flask(__name__)
CORS(app)

# ✅ STEP 4 FIX: startup message
print("🚀 StudyMate AI Backend Starting...")

@app.route("/chat", methods=["POST"])
def chat():
    data = request.json
    message = data.get("message", "")

    reply = chat_with_ai(message)

    return jsonify({"reply": reply})

# ✅ IMPORTANT: this must be at bottom
if __name__ == "__main__":
    print("✅ Server is running at http://127.0.0.1:5000")
    app.run(debug=True)
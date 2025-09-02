from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend-backend communication

# File to store data
DATA_FILE = "mood_data.json"

def load_data():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r') as f:
            return json.load(f)
    return {"logs": []}

def save_data(data):
    with open(DATA_FILE, 'w') as f:
        json.dump(data, f, indent=2)

@app.route('/api/mood', methods=['POST'])
def save_mood():
    data = request.json
    mood = data.get('mood')
    
    if not mood:
        return jsonify({"error": "Mood is required"}), 400
    
    db_data = load_data()
    timestamp = datetime.now().isoformat()
    
    db_data["logs"].append({
        "timestamp": timestamp,
        "mood": mood,
        "type": "mood"
    })
    
    save_data(db_data)
    return jsonify({"message": "Mood saved successfully"})

@app.route('/api/journal', methods=['POST'])
def save_journal():
    data = request.json
    entry = data.get('entry')
    
    if not entry:
        return jsonify({"error": "Journal entry is required"}), 400
    
    db_data = load_data()
    timestamp = datetime.now().isoformat()
    
    db_data["logs"].append({
        "timestamp": timestamp,
        "mood": "Journal Entry 📖",
        "entry": entry,
        "type": "journal"
    })
    
    save_data(db_data)
    return jsonify({"message": "Journal saved successfully"})

@app.route('/api/logs', methods=['GET'])
def get_logs():
    db_data = load_data()
    return jsonify(db_data)

@app.route('/')
def home():
    return "MoodSpace Backend is running!"

if __name__ == '__main__':
    app.run(debug=True, port=5000)
import os
import requests
import urllib3
from dotenv import load_dotenv

load_dotenv()

# ביטול התראות ה-SSL
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)


def ask_baking_expert(user_question: str):
    api_key = os.getenv("AI_API_KEY")
    # עדכון השרת לגרסה העדכנית והיציבה
    url =f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
    headers = {"Content-Type": "application/json"}


    payload = {
        "contents": [
            {
                "parts": [
                    {"text": f"ענה כמומחה אפייה בלבד. שאלה: {user_question}"}
                ]
            }
        ],
        "generationConfig": {
            "temperature": 0.7,
            "topK": 40,
            "topP": 0.95,
            "maxOutputTokens": 4096,
        },
    }
    try:
        response = requests.post(
            url, json=payload, headers=headers, verify=False, timeout=30
        )
        if response.status_code == 200:
            result = response.json()
            return result["candidates"][0]["content"]["parts"][0]["text"]
        else:
            # הדפסה שתעזור לנו אם זה שוב נופל
            print(f"Server Error {response.status_code}: {response.text}")
            return "השרת עמוס כרגע או שהשאלה אינה נתמכת. נסה לנסח את השאלה בצורה מעט שונה."
    except Exception as e:
        print(f"תקלה בתקשורת: {str(e)}")
        return f"תקלה בתקשורת: "
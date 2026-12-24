<div dir="rtl">

# 🍰 מלח פלפל: אתר מתכונים עם עוזר אפייה חכם

אתר מתכונים עם צ'אט AI (מבוסס Gemini) שעונה על שאלות באפייה.

## ✨ יכולות

- עיון לפי קטגוריות ותתי־קטגוריות
- חיפוש לפי שם או תיאור
- דף מתכון עם זמן הכנה, מספר מנות, רמת קושי והוראות
- צ'אט עם מומחה אפייה
- ממשק ניהול להוספה, עריכה ומחיקה

## 🛠️ טכנולוגיות

- **צד שרת:** Python, FastAPI, SQLAlchemy, Pydantic
- **צד לקוח:** HTML, CSS, JavaScript
- **מסד נתונים:** SQL Server
- **AI:** Google Gemini API

## 🚀 הרצה

1. מריצים את `SQLQuery1.sql`.
2. מעדכנים את `DATABASE_URL` בקובץ `backend/dal/db_handler.py`.
3. יוצרים קובץ `backend/.env` עם השורה `AI_API_KEY=your_key`.
4. מריצים:

<div dir="ltr">

```bash
cd backend
pip install fastapi uvicorn sqlalchemy pyodbc pydantic python-dotenv requests
python main.py
```

</div>

5. נכנסים לכתובת `http://127.0.0.1:8000`.

</div>

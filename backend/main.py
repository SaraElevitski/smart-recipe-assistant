import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse  # ← הוספה: ייבוא FileResponse להחזרת קבצי HTML
from api.recipes_api import router as recipes_router
from fastapi.staticfiles import StaticFiles
# בשביל ניתוב מכל מקום
from pathlib import Path


app = FastAPI()

# --- חישוב נתיבים דינמי ומקצועי ---
#מציאת הקובץ הנוכחי
BASE_DIR = Path(__file__).resolve().parent
# הגדרת הנתיב לתיקיית ה-frontend
FRONTEND_DIR = BASE_DIR.parent / "FRONTEND"
# הגדרת נתיב לתמונות שנמצאות בתוך ה-Backend (תיקיית static/images)
BACKEND_STATIC_DIR = BASE_DIR / "static"
# חיבור תיקיית ה-Frontend (קבצי האתר)
if FRONTEND_DIR.exists():
    app.mount("/static", StaticFiles(directory=str(FRONTEND_DIR)), name="static")
#  חיבור תיקיית התמונות מה-Backend כדי שיופיעו באתר
if BACKEND_STATIC_DIR.exists():
    app.mount("/backend_static", StaticFiles(directory=str(BACKEND_STATIC_DIR)), name="backend_static")

# הגדרות ה-CORS- הרשאות גישה
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# חיבור הראוטר של המתכונים
app.include_router(recipes_router)


#נתיב דף הבית
@app.get("/")
async def home():
    return FileResponse(FRONTEND_DIR/"html"/"index.html")

# נתיב דף המתכונים
@app.get("/recipes-page")
async def recipes_page():
    return FileResponse(FRONTEND_DIR/"html"/"recipes.html")

#  נתיב דף מתכון בודד
@app.get("/recipe-detail")
async def recipe_detail():
    return FileResponse(FRONTEND_DIR/"html"/"recipe-details.html")

# נתיב דף ניהול
@app.get("/admin")
async def admin_page():
    return FileResponse(FRONTEND_DIR/"admin/admin.html")


# הרצת השרת
if __name__ == '__main__':
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=False)
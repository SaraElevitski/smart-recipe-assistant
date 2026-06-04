from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker


DATABASE_URL = "mssql+pyodbc://SARIOLI\SQLEXPRESS/Recipes?driver=ODBC+Driver+17+for+SQL+Server&trusted_connection=yes"

# יצירת המנוע
engine = create_engine(
    DATABASE_URL,
    # עוזר ל-SQL Server עם טקסטים ארוכים
    fast_executemany=True
)

# יצירת ה-Factory לסשנים
SessionLocal = sessionmaker(bind=engine, autocommit=False, autoflush=False)

def get_db_session():
    return SessionLocal()
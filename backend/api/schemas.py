from pydantic import BaseModel, ConfigDict
from typing import Optional, List
from decimal import Decimal

# DTO עבור קטגוריות
class CategoryDTO(BaseModel):
    category_id: int
    category_name: str
    parent_category_id: Optional[int] = None
    model_config = ConfigDict(from_attributes=True)

# DTO עבור רכיבים (רכיב בודד במילון הרכיבים)
class IngredientDTO(BaseModel):
    ingredient_id: int
    name: str
    model_config = ConfigDict(from_attributes=True)

# DTO עבור טבלת הקשר (רכיב בתוך מתכון - כולל כמות ויחידה)
class RecipeIngredientDTO(BaseModel):
    ingredient_id: int
    recipe_id: int
    amount: Optional[Decimal] = None
    unit: Optional[str] = None
    model_config = ConfigDict(from_attributes=True)

# DTO עבור מתכונים
class RecipeDTO(BaseModel):
    recipe_id: int
    title: str
    description: Optional[str] = None
    instructions: Optional[str] = None
    prep_time: Optional[int] = None
    servings: Optional[int] = None
    category_id: int
    image_url: Optional[str] = None
    difficulty: Optional[str] = None
    model_config = ConfigDict(from_attributes=True)

# DTO מורכב - למשל כשרוצים לשלוף מתכון עם כל הרכיבים שלו ביחד
class RecipeWithDetailsDTO(RecipeDTO):
    ingredients: List[RecipeIngredientDTO] = []

#  מגדירים מבנה נתונים לשאלת הAI
class AIQuestion(BaseModel):
    question: str
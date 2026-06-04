import dal.recipes_dal as recipes_dal
from fastapi import HTTPException, APIRouter
from api.schemas import RecipeDTO, AIQuestion
from gemini_service import ask_baking_expert

router = APIRouter()

# שאלה לAI
@router.post("/ask-ai")
def gemini_ask(data: AIQuestion):
    try:
     answer = ask_baking_expert(data.question)
     return {"answer": answer}
    except Exception as e:
        print(f"error{e}")
        raise HTTPException(status_code=500, detail="Something went wrong")


#  הצגת כל המתכונים
@router.get("/recipes")
def get_recipes():
    try:
        data = recipes_dal.get_recipes()
        return data
    except Exception as e:
        print(f"Error in get_all_recipes: {e}")
        raise HTTPException(status_code=500, detail="Something went wrong")


#  הצגת מתכון לפי ID
@router.get("/recipes/{recipe_id}")
def get_recipe_by_id(recipe_id: int):
    try:
        data = recipes_dal.get_recipes_by_id(recipe_id)
        if data is None:
            raise HTTPException(status_code=404, detail="Recipe not found")
        return data
    except HTTPException:
        raise
    except Exception as e:
        print(f"Server Error Log: {e}")
        raise HTTPException(status_code=500, detail="Something went wrong")


#  הצגת מתכונים לפי קטגוריה
@router.get("/recipes/category/{category_id}")
def get_recipe_by_category_id(category_id: int):
    try:
        data = recipes_dal.get_recipe_by_category_id(category_id)
        if not data:
            raise HTTPException(status_code=404, detail="No recipes found for this category")
        return data
    except HTTPException:
        raise
    except Exception as e:
        print(f"Server Error Log: {e}")
        raise HTTPException(status_code=500, detail="Something went wrong")


# הוספת מתכון
@router.post("/recipes/admin", response_model=RecipeDTO)
def admin_post_recipe(recipe: RecipeDTO, admin_password: str):
    if admin_password != "123":
        raise HTTPException(status_code=403, detail="גישה נדחתה: רק מנהל רשאי להוסיף מתכון")
    try:
        result = recipes_dal.add_new_recipe(recipe)
        return result
    except Exception as e:
        print(f"API Error: {e}")
        raise HTTPException(status_code=500, detail="תקלה פנימית בשמירת המתכון")


# עדכון מתכון
@router.put("/recipes/admin/{recipe_id}", response_model=RecipeDTO)
def admin_put_recipe(recipe_id: int, recipe: RecipeDTO, admin_password: str):
    if admin_password != "123":
        raise HTTPException(status_code=403, detail="גישה נדחתה")
    try:
        result = recipes_dal.update_recipe(recipe_id, recipe)
        if result is None:
            raise HTTPException(status_code=404, detail="המתכון לא נמצא")
        return result
    except Exception as e:
        print(f"API Error: {e}")
        raise HTTPException(status_code=500, detail="תקלה פנימית בעדכון המתכון")


# מחיקת מתכון
@router.delete("/recipes/admin/{recipe_id}")
def admin_delete_recipe(recipe_id: int, admin_password: str):
    if admin_password != "123":
        raise HTTPException(status_code=403, detail="גישה נדחתה")
    try:
        result = recipes_dal.delete_recipe_by_id(recipe_id)
        if result is None:
            raise HTTPException(status_code=404, detail="המתכון לא נמצא")
        return result
    except Exception as e:
        print(f"API Error: {e}")
        raise HTTPException(status_code=500, detail="תקלה פנימית במחיקת המתכון")


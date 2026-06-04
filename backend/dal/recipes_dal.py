from .models import Recipe, Category
from .db_handler import get_db_session
from api.schemas import RecipeDTO



def get_recipes():
    session = get_db_session()
    try:
        recipes_entities = session.query(Recipe).all()
        # המרה של רשימה: אנחנו עוברים על כל מתכון והופכים אותו ל-DTO
        return [RecipeDTO.model_validate(r) for r in recipes_entities]
    finally:
        session.close()


def get_recipes_by_id(recipe_id: int):
    session = get_db_session()
    try:
        recipe_entity = session.get(Recipe, recipe_id)
        if recipe_entity is None:
            return None
        return RecipeDTO.model_validate(recipe_entity)
    finally:
        session.close()


def get_recipe_by_category_id(c_id: int):
    session = get_db_session()
    try:
        # מציאת הIDs של תתי הקטגוריות
        sub_categories = session.query(Category.category_id).filter(Category.parent_category_id == c_id).all()
        # הפיכת התוצאה לרשימת מספרים
        sub_ids = [sub.category_id for sub in sub_categories]
        # הוספת הID של ההורה (למקרה שיש מתכונים שמשויכים אליו ישירות)
        sub_ids.append(c_id)
        # שליפת המתכונים
        recipes_entities = session.query(Recipe).filter(Recipe.category_id.in_(sub_ids)).all()
        if not recipes_entities:
            return []
        return [RecipeDTO.model_validate(r) for r in recipes_entities]
    finally:
        session.close()

# הוספת מתכון
def add_new_recipe(recipe_data: RecipeDTO):
    session = get_db_session()
    try:
        new_item = Recipe(**recipe_data.model_dump(exclude={'recipe_id'}))
        session.add(new_item)
        session.commit()
        session.refresh(new_item)
        return RecipeDTO.model_validate(new_item)
    except Exception as e:
        session.rollback()
        print(f"DAL Error: {e}")
        raise e
    finally:
        session.close()


def update_recipe(recipe_id: int, recipe_data: RecipeDTO):
    session = get_db_session()
    try:
        # מציאת המתכון
        recipe_entity = session.get(Recipe, recipe_id)
        if recipe_entity is None:
            return None
        # עדכון האווביקט(לקיחה מהDTO)
        for key, value in recipe_data.model_dump(exclude={'recipe_id'}).items():
            setattr(recipe_entity, key, value)
        # 3. שומרים
        session.commit()
        session.refresh(recipe_entity)
        return RecipeDTO.model_validate(recipe_entity)
    finally:
        session.close()


def delete_recipe_by_id(recipe_id: int):
    session = get_db_session()
    try:
        recipe_entity = session.get(Recipe, recipe_id)
        if recipe_entity is None:
            return None
        session.delete(recipe_entity)
        session.commit()
        return True
    except Exception as e:
        session.rollback()
        print(f"Delete Error: {e}")
        raise e
    finally:
        session.close()















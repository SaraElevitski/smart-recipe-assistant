from sqlalchemy import Column, Integer, String, ForeignKey, Numeric
from sqlalchemy.orm import declarative_base

Base = declarative_base()


# מודל עבור טבלת קטגוריות
class Category(Base):
    __tablename__ = 'Categories'
    category_id = Column(Integer, primary_key=True, autoincrement=True)
    category_name = Column(String(100), nullable=False)
    parent_category_id = Column(Integer, ForeignKey('Categories.category_id'), nullable=True)


# מודל עבור טבלת רכיבים
class Ingredient(Base):
    __tablename__ = 'Ingredients'
    ingredient_id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(100), nullable=False)


# מודל עבור טבלת מתכונים
class Recipe(Base):
    __tablename__ = 'Recipes'
    recipe_id = Column(Integer, primary_key=True, autoincrement=True)
    title = Column(String(255), nullable=False)
    description = Column(String, nullable=True)
    instructions = Column(String, nullable=True)
    image_url = Column(String, nullable=True)
    prep_time = Column(Integer, nullable=True)
    servings = Column(Integer, nullable=True)
    category_id = Column(Integer, ForeignKey('Categories.category_id'), nullable=False)
    difficulty = Column(String(50), nullable=True)


# מודל עבור טבלת הקישור בין מתכונים לרכיבים
class RecipeIngredient(Base):
    __tablename__ = 'Recipe_Ingredients'
    recipe_id = Column(Integer, ForeignKey('Recipes.recipe_id'), primary_key=True)
    ingredient_id = Column(Integer, ForeignKey('Ingredients.ingredient_id'), primary_key=True)
    amount = Column(Numeric(10, 2), nullable=True)
    unit = Column(String(50), nullable=True)
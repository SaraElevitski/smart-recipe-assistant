
-- 1. יצירת בסיס הנתונים
CREATE DATABASE Recipes;
GO

-- 2. מעבר לעבודה על בסיס הנתונים החדש
USE Recipes;
GO

-- 3. יצירת טבלת קטגוריות
CREATE TABLE Categories (
    category_id INT PRIMARY KEY IDENTITY(1,1),
    category_name NVARCHAR(100) NOT NULL
);

-- 4. יצירת טבלת מתכונים
CREATE TABLE Recipes (
    recipe_id INT PRIMARY KEY IDENTITY(1,1),
    title NVARCHAR(255) NOT NULL,
    description NVARCHAR(MAX),
    instructions NVARCHAR(MAX),
    prep_time INT,
    servings INT,
    category_id INT,
    FOREIGN KEY (category_id) REFERENCES Categories(category_id) ON DELETE SET NULL
);

-- 5. יצירת טבלת רכיבים
CREATE TABLE Ingredients (
    ingredient_id INT PRIMARY KEY IDENTITY(1,1),
    name NVARCHAR(100) NOT NULL UNIQUE
);

-- 6. יצירת טבלת רכיבים למתכון
CREATE TABLE Recipe_Ingredients (
    recipe_id INT,
    ingredient_id INT,
    amount DECIMAL(10, 2),
    unit NVARCHAR(50),
    PRIMARY KEY (recipe_id, ingredient_id),
    FOREIGN KEY (recipe_id) REFERENCES Recipes(recipe_id) ON DELETE CASCADE,
    FOREIGN KEY (ingredient_id) REFERENCES Ingredients(ingredient_id) ON DELETE CASCADE
);
GO



-- הוספת עמודת האבא
ALTER TABLE Categories
ADD parent_category_id INT NULL;

-- הוספת קשר (Constraint) שמוודא שהמזהה של האבא באמת קיים בטבלה
ALTER TABLE Categories
ADD CONSTRAINT FK_ParentCategory
FOREIGN KEY (parent_category_id) REFERENCES Categories(category_id);
GO



-------------------------------------------------------------הכנסת נתונים ---------------------------------------------------------------

INSERT INTO Categories (category_name, parent_category_id) VALUES
(N'מאפים', NULL),   -- יקבל ID 1
(N'קינוחים', NULL), -- יקבל ID 2
(N'סלטים', NULL),   -- יקבל ID 3
(N'עיקריות', NULL), -- יקבל ID 4
(N'תוספות', NULL);  -- יקבל ID 5
GO
-- תחת מאפים (ID 1)
INSERT INTO Categories (category_name, parent_category_id) VALUES
(N'לחמים', 1),
(N'פיצות', 1),

-- תחת קינוחים (ID 2)

(N'עוגות', 2),
(N'עוגיות', 2),
(N'שייקים', 2),

-- תחת סלטים (ID 3)

(N'סלטים חיים', 3),
(N'סלטים לשבת', 3),
(N'רטבים', 3),

-- תחת עיקריות (ID 4)

(N'מתכוני דגים', 4),
(N'מתכוני בשר ועוף', 4),

-- תחת תוספות (ID 5)

(N'פסטות', 5),
(N'תפו"א', 5),
(N'תוספות לעיקריות', 5);
GO
INSERT INTO Ingredients (name) VALUES
(N'קמח לבן'), (N'שמרים'), (N'שמן זית'), (N'סוכר'), (N'שוקולד'), (N'עגבניה'), (N'מלפפון'), (N'חזה עוף');
GO

-- 1. הכנסת מתכון לתת-קטגוריית "לחמים" (ID 6)
INSERT INTO Recipes (title, description, instructions, prep_time, servings, category_id)
VALUES (N'חלות ביתיות לשבת',
        N'חלות רכות ואווריריות עם ריח משכר של בית',
        N'1. בקערת מיקסר מערבבים קילו קמח, 2 כפות שמרים ו-4 כפות סוכר.
2. מוסיפים כוס שמן, ביצה ו-2 כוסות מים פושרים בהדרגה.
3. מוסיפים כף מלח ולשים 10 דקות.
4. מתפיחים שעה וחצי.
5. קולעים חלות, מתפיחים עוד 20 דקות, מורחים ביצה ושומשום.
6. אופים ב-180 מעלות כ-25 דקות עד להזהבה.',
        150, 4, 6);

-- 2. הכנסת מתכון לתת-קטגוריית "עוגות" (ID 8)
INSERT INTO Recipes (title, description, instructions, prep_time, servings, category_id)
VALUES (N'עוגת שוקולד עסיסית',
        N'עוגת שוקולד גבוהה ונימוחה שילדים אוהבים',
        N'1. בקערה אחת מערבבים 2 כוסות קמח, כוס סוכר, חצי כוס קקאו ושקית אפייה.
2. מוסיפים כוס שמן, 3 ביצים וכוס מים רותחים ומערבבים היטב עד לקבלת בלילה חלקה.
3. יוצקים לתבנית משומנת.
4. אופים ב-170 מעלות כ-40 דקות.
5. ציפוי: ממיסים 100 גרם שוקולד מריר עם חצי כוס שמנת ומוזגים על העוגה החמה.',
        50, 12, 8);

-- 3. הכנסת מתכון לתת-קטגוריית "מתכוני דגים" (ID 14)
INSERT INTO Recipes (title, description, instructions, prep_time, servings, category_id)
VALUES (N'דג סלמון בתנור',
        N'סלמון ברוטב חרדל ודבש קל להכנה',
        N'1. מניחים את נתחי הסלמון על תבנית עם נייר אפייה.
2. בקערה קטנה מערבבים 2 כפות שמן זית, כף דבש, כף חרדל, שום כתוש, מלח ופלפל.
3. מורחים את הרוטב על הדגים היטב.
4. אופים בתנור שחומם מראש ל-200 מעלות כ-15 עד 18 דקות.',
        25, 4, 14);

-- 4. הכנסת מתכון לתת-קטגוריית "פסטות" (ID 16)
INSERT INTO Recipes (title, description, instructions, prep_time, servings, category_id)
VALUES (N'פסטה ברוטב רוזה',
        N'פסטה ברוטב עגבניות ושמנת עשיר',
        N'1. מבשלים חבילת פסטה לפי הוראות היצרן.
2. במחבת רחבה מטגנים בצל ושום בשמן זית.
3. מוסיפים קופסת רסק עגבניות קטנה, מלח, פלפל ומעט אורגנו.
4. מוסיפים מיכל שמנת לבישול ומביאים לרתיחה עדינה.
5. מערבבים את הפסטה המוכנה עם הרוטב ומגישים חם.',
        20, 4, 16);

-- 5. הכנסת מתכון לתת-קטגוריית "סלטים לשבת" (ID 12)
INSERT INTO Recipes (title, description, instructions, prep_time, servings, category_id)
VALUES (N'סלט מטבוחה ביתי',
        N'מטבוחה מבושלת לאט עם טעם של פעם',
        N'1. חולטים 10 עגבניות במים רותחים, מקלפים וחותכים לקוביות.
2. במחבת עמוקה מטגנים 6 שיני שום ופלפל חריף אחד (למי שאוהב).
3. מוסיפים את העגבניות ומבשלים על אש קטנה כשעה וחצי עד שכל הנוזלים מתאדים.
4. מוסיפים חצי כוס שמן, פפריקה ומלח ומבשלים עוד 20 דקות עד שהשמן צף.',
        120, 6, 12);


ALTER TABLE Recipes
ADD image_url NVARCHAR(MAX),
    difficulty NVARCHAR(50);
GO
-- מחיקת נתונים קודמים רק לצורך הדגמה נקייה (אופציונלי)
-- DELETE FROM Ingredients;

-- קישור רכיבים למתכון מספר 1 (חלה)
INSERT INTO Recipe_Ingredients (recipe_id, ingredient_id, amount, unit) VALUES
(1, 1, 1, N'קילו'),       -- קמח
(1, 2, 2, N'כפות'),      -- שמרים
(1, 3, 4, N'כפות'),      -- סוכר
(1, 5, 0.5, N'כוס');     -- שמן



UPDATE Recipes SET difficulty = N'בינוני' WHERE recipe_id = 1; -- חלות
UPDATE Recipes SET difficulty = N'קל' WHERE recipe_id = 2;     -- עוגת שוקולד
UPDATE Recipes SET difficulty = N'קל' WHERE recipe_id = 3;     -- סלמון
UPDATE Recipes SET difficulty = N'קל' WHERE recipe_id = 4;     -- פסטה
UPDATE Recipes SET difficulty = N'בינוני' WHERE recipe_id = 5; -- מטבוחה


INSERT INTO Ingredients (name) VALUES 
(N'מלח'), (N'ביצה'), (N'קקאו'), (N'אבקת אפייה'), (N'שמנת מתוקה'), 
(N'שוקולד מריר'), (N'נתח סלמון'), (N'דבש'), (N'חרדל'), (N'שום'), 
(N'פלפל שחור'), (N'חבילת פסטה'), (N'בצל'), (N'רסק עגבניות'), (N'אורגנו'), 
(N'שמנת לבישול'), (N'פלפל חריף'), (N'פפריקה');


INSERT INTO Recipe_Ingredients (recipe_id, ingredient_id, amount, unit) VALUES
(4, 20, 1, N'חבילה'), -- פסטה
(4, 3, 3, N'כפות'),   -- שמן זית
(4, 21, 1, N'יחידה'), -- בצל
(4, 18, 2, N'שיניים'),-- שום
(4, 22, 1, N'קופסה'); -- רסק עגבניות

-- בהנחה והמזהים (IDs) של הרכיבים נוצרו לפי הסדר לעיל
INSERT INTO Recipe_Ingredients (recipe_id, ingredient_id, amount, unit) VALUES
(3, 15, 4, N'נתחים'), -- סלמון
(3, 3, 2, N'כפות'),   -- שמן זית
(3, 16, 1, N'כף'),    -- דבש
(3, 17, 1, N'כף'),    -- חרדל
(3, 18, 2, N'שיניים');-- שום



select * from [dbo].[Categories]
select * from[dbo].[Ingredients]
select * from[dbo].[Recipe_Ingredients]
select * from[dbo].[Recipes]
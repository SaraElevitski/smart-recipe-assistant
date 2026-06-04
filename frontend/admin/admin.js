const API_URL = 'http://127.0.0.1:8000';
const ADMIN_PASSWORD = '123';
let isLoggedIn = false;
let allRecipes = [];

const categories = {
    1: 'מאפים',
    2: 'קינוחים', 
    3: 'סלטים',
    4: 'עיקריות',
    5: 'תוספות'
};

document.addEventListener('DOMContentLoaded', () => {
    initEventListeners();
    checkLoginStatus();
});

function initEventListeners() {
    document.getElementById('loginBtn').addEventListener('click', handleLogin);
    document.getElementById('passwordInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleLogin();
    });

    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    document.getElementById('searchInput').addEventListener('input', filterRecipes);
    document.getElementById('categoryFilter').addEventListener('change', filterRecipes);
    document.getElementById('addNewBtn').addEventListener('click', openAddModal);

    document.querySelector('.close').addEventListener('click', closeModal);
    document.getElementById('cancelBtn').addEventListener('click', closeModal);
    document.getElementById('recipeForm').addEventListener('submit', handleSubmit);

    window.addEventListener('click', (e) => {
        const modal = document.getElementById('recipeModal');
        if (e.target === modal) closeModal();
    });
}

function handleLogin() {
    const password = document.getElementById('passwordInput').value;
    const errorMsg = document.getElementById('loginError');

    if (password === ADMIN_PASSWORD) {
        isLoggedIn = true;
        sessionStorage.setItem('adminLoggedIn', 'true');
        document.getElementById('loginSection').style.display = 'none';
        document.getElementById('adminSection').style.display = 'block';
        errorMsg.textContent = '';
        loadRecipes();
    } else {
        errorMsg.textContent = 'סיסמה שגויה!';
        document.getElementById('passwordInput').value = '';
    }
}

function checkLoginStatus() {
    const loggedIn = sessionStorage.getItem('adminLoggedIn');
    if (loggedIn === 'true') {
        isLoggedIn = true;
        document.getElementById('loginSection').style.display = 'none';
        document.getElementById('adminSection').style.display = 'block';
        loadRecipes();
    }
}

function handleLogout() {
    isLoggedIn = false;
    sessionStorage.removeItem('adminLoggedIn');
    document.getElementById('loginSection').style.display = 'flex';
    document.getElementById('adminSection').style.display = 'none';
    document.getElementById('passwordInput').value = '';
}

async function loadRecipes() {
    try {
        const response = await fetch(`${API_URL}/recipes`);
        if (!response.ok) throw new Error('שגיאה בטעינת מתכונים');
        
        allRecipes = await response.json();
        
        // ניקוי ערכי default.jpg מהתגובה של השרת
        allRecipes = allRecipes.map(recipe => ({
            ...recipe,
            image_url: (recipe.image_url && !recipe.image_url.toLowerCase().includes('default')) 
                ? recipe.image_url 
                : null
        }));
        
        displayRecipes(allRecipes);
    } catch (error) {
        console.error('Error:', error);
        alert('שגיאה בטעינת המתכונים');
    }
}

function displayRecipes(recipes) {
    const tbody = document.getElementById('recipesTableBody');
    tbody.innerHTML = '';

    if (recipes.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:30px;">לא נמצאו מתכונים</td></tr>';
        return;
    }

    recipes.forEach(recipe => {
        const row = document.createElement('tr');
        
        // קבלת כתובת התמונה ממסד הנתונים
        let imgUrl = recipe.image_url;
        
        
        // בדיקה אם יש תמונה תקינה
        const hasValidImage = imgUrl && 
                             imgUrl !== "null" && 
                             imgUrl !== "NULL" && 
                             typeof imgUrl === 'string' &&
                             imgUrl.trim() !== "" &&
                             imgUrl.toLowerCase() !== "none" &&
                             !imgUrl.toLowerCase().includes("default");
        
        // אם יש תמונה תקינה, נבנה את הנתיב המלא
        if (hasValidImage) {
            // אם זה רק שם קובץ (כמו "Halot.jpg"), נוסיף את הנתיב המלא
            if (!imgUrl.startsWith('http') && !imgUrl.startsWith('/')) {
                imgUrl = `/backend_static/images/${imgUrl}`;
            }
            // אם זה נתיב יחסי שמתחיל ב-/ אבל לא מלא
            else if (imgUrl.startsWith('/') && !imgUrl.startsWith('/backend_static/') && !imgUrl.startsWith('/static/')) {
                imgUrl = `/backend_static/images${imgUrl}`;
            }
        }

        // יצירת HTML לתמונה או placeholder
        const imageHtml = hasValidImage 
            ? `<img src="${imgUrl}" alt="${recipe.title}" class="recipe-img" onerror="this.outerHTML='<div class=\\'no-image-placeholder\\'>📷</div>'">`
            : '<div class="no-image-placeholder">📷</div>';

        row.innerHTML = `
            <td>${recipe.recipe_id}</td>
            <td>${imageHtml}</td>
            <td>${recipe.title}</td>
            <td>${categories[recipe.category_id] || 'לא ידוע'}</td>
            <td>${recipe.prep_time ? recipe.prep_time + ' דקות' : '-'}</td>
            <td>
                <button class="btn-edit" onclick="editRecipe(${recipe.recipe_id})">✏️ ערוך</button>
                <button class="btn-danger" onclick="deleteRecipe(${recipe.recipe_id})">🗑️ מחק</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function filterRecipes() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;

    let filtered = allRecipes;

    if (searchTerm) {
        filtered = filtered.filter(recipe => 
            recipe.title.toLowerCase().includes(searchTerm) ||
            (recipe.description && recipe.description.toLowerCase().includes(searchTerm))
        );
    }

    if (categoryFilter) {
        filtered = filtered.filter(recipe => 
            recipe.category_id === parseInt(categoryFilter)
        );
    }

    displayRecipes(filtered);
}

function openAddModal() {
    document.getElementById('modalTitle').textContent = 'הוסף מתכון חדש';
    document.getElementById('recipeForm').reset();
    document.getElementById('recipeId').value = '';
    document.getElementById('recipeModal').style.display = 'block';
}

async function editRecipe(id) {
    const recipe = allRecipes.find(r => r.recipe_id === id);
    if (!recipe) return;

    document.getElementById('modalTitle').textContent = 'ערוך מתכון';
    document.getElementById('recipeId').value = recipe.recipe_id;
    document.getElementById('recipeTitle').value = recipe.title;
    document.getElementById('recipeDescription').value = recipe.description || '';
    document.getElementById('recipeInstructions').value = recipe.instructions || '';
    document.getElementById('recipePrepTime').value = recipe.prep_time || '';
    document.getElementById('recipeServings').value = recipe.servings || '';
    document.getElementById('recipeCategoryId').value = recipe.category_id;
    document.getElementById('recipeDifficulty').value = recipe.difficulty || 'קל';
    document.getElementById('recipeImageUrl').value = recipe.image_url || '';

    document.getElementById('recipeModal').style.display = 'block';
}

async function deleteRecipe(id) {
    if (!confirm('האם אתה בטוח שברצונך למחוק מתכון זה?')) return;

    try {
        const response = await fetch(`${API_URL}/recipes/admin/${id}?admin_password=${ADMIN_PASSWORD}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error('שגיאה במחיקה');

        alert('המתכון נמחק בהצלחה!');
        loadRecipes();
    } catch (error) {
        console.error('Error:', error);
        alert('שגיאה במחיקת המתכון');
    }
}

async function handleSubmit(e) {
    e.preventDefault();

    const recipeId = document.getElementById('recipeId').value;
    const imageUrlValue = document.getElementById('recipeImageUrl').value.trim();
    
    const recipeData = {
        recipe_id: recipeId ? parseInt(recipeId) : 0,
        title: document.getElementById('recipeTitle').value,
        description: document.getElementById('recipeDescription').value || null,
        instructions: document.getElementById('recipeInstructions').value || null,
        prep_time: parseInt(document.getElementById('recipePrepTime').value) || null,
        servings: parseInt(document.getElementById('recipeServings').value) || null,
        category_id: parseInt(document.getElementById('recipeCategoryId').value),
        difficulty: document.getElementById('recipeDifficulty').value || null,
        image_url: imageUrlValue || null
    };

    try {
        let response;
        
        if (recipeId) {
            response = await fetch(`${API_URL}/recipes/admin/${recipeId}?admin_password=${ADMIN_PASSWORD}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(recipeData)
            });
        } else {
            response = await fetch(`${API_URL}/recipes/admin?admin_password=${ADMIN_PASSWORD}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(recipeData)
            });
        }

        if (!response.ok) throw new Error('שגיאה בשמירה');

        alert(recipeId ? 'המתכון עודכן בהצלחה!' : 'המתכון נוסף בהצלחה!');
        closeModal();
        loadRecipes();
    } catch (error) {
        console.error('Error:', error);
        alert('שגיאה בשמירת המתכון');
    }
}

function closeModal() {
    document.getElementById('recipeModal').style.display = 'none';
    document.getElementById('recipeForm').reset();
}
const API_URL = 'http://127.0.0.1:8000';
let allRecipes = []; 

const categories = {
    1: 'מאפים', 6: 'לחמים', 7: 'פיצות',
    2: 'קינוחים', 8: 'עוגות', 9: 'עוגיות', 10: 'שייקים',
    3: 'סלטים', 11: 'סלטים חיים', 12: 'סלטים לשבת', 13: 'רטבים',
    4: 'עיקריות', 14: 'מתכוני דגים', 15: 'מתכוני בשר ועוף',
    5: 'תוספות', 16: 'פסטות'
};

async function loadRecipes(categoryId = null) {
    try {
        let url = categoryId ? `${API_URL}/recipes/category/${categoryId}` : `${API_URL}/recipes`;
        
        const response = await fetch(url);
        
        if (response.status === 404) {
            displayRecipes([]);
            return;
        }
        
        if (!response.ok) throw new Error('שגיאה בתקשורת');
        
        allRecipes = await response.json();
        displayRecipes(allRecipes);
    } catch (error) {
        console.error('Error:', error);
        const grid = document.getElementById('recipesGrid') || document.getElementById('featuredRecipesGrid');
        if (grid) grid.innerHTML = '<div class="error">חלה שגיאה בטעינת הנתונים</div>';
    }
}

function displayRecipes(recipes) {
    const grid = document.getElementById('recipesGrid') || document.getElementById('featuredRecipesGrid');
    const noResults = document.getElementById('noResults');
    if (!grid) return;
    
    grid.innerHTML = '';
    
    if (!recipes || recipes.length === 0) {
        if (noResults) noResults.style.display = 'block';
        grid.innerHTML = '<div class="no-results">לא נמצאו מתכונים בקטגוריה זו</div>';
        return;
    }
    
    if (noResults) noResults.style.display = 'none';
    recipes.forEach(recipe => grid.appendChild(createRecipeCard(recipe)));
}

function createRecipeCard(recipe) {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.onclick = () => window.location.href = `/recipe-detail?id=${recipe.recipe_id}`;
    
    // בניית נתיב התמונה - ללא default!
    let fullImageUrl = '';
    if (recipe.image_url && 
        recipe.image_url !== 'NULL' && 
        recipe.image_url.trim() !== '' &&
        !recipe.image_url.toLowerCase().includes('default')) {
        fullImageUrl = `/backend_static/images/${recipe.image_url}`;
    }

    // יצירת HTML לתמונה או placeholder
    const imageHtml = fullImageUrl 
        ? `<img src="${fullImageUrl}" alt="${recipe.title}" class="recipe-image">` 
        : '<div class="recipe-image-placeholder">📷</div>'; 

    card.innerHTML = `
        ${imageHtml}
        <div class="recipe-content">
            <span class="recipe-category">${categories[recipe.category_id] || 'כללי'}</span>
            <h2 class="recipe-title">${recipe.title}</h2>
            <p class="recipe-description">${recipe.description || 'מתכון טעים ומיוחד'}</p>
            <div class="recipe-meta">
                <span>⏱️ ${recipe.prep_time || '-'} דקות</span>
                <span>👥 ${recipe.servings || '-'} מנות</span>
            </div>
        </div>
    `;
    return card;
}

function searchRecipes(searchTerm) {
    if (!searchTerm) {
        displayRecipes(allRecipes);
        return;
    }
    const filtered = allRecipes.filter(recipe => 
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (recipe.description && recipe.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    displayRecipes(filtered);
}

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const catId = urlParams.get('category');

    loadRecipes(catId);

    const searchInput = document.getElementById('searchInput') || document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => searchRecipes(e.target.value));
    }
});
const API_URL = 'http://127.0.0.1:8000';
const urlParams = new URLSearchParams(window.location.search);
const recipeId = urlParams.get('id');

async function loadRecipeDetails() {
    if (!recipeId) {
        document.getElementById('recipeDetails').innerHTML = '<p class="error">לא נמצא מזהה מתכון</p>';
        return;
    }

    try {
        const response = await fetch(`${API_URL}/recipes/${recipeId}`);
        if (!response.ok) throw new Error('שגיאה בטעינה');
        
        const recipe = await response.json();
        displayRecipeDetails(recipe);
    } catch (error) {
        console.error('Error:', error);
        document.getElementById('recipeDetails').innerHTML = '<p class="error">שגיאה בטעינת המתכון</p>';
    }
}

function displayRecipeDetails(recipe) {
    const container = document.getElementById('recipeDetails');
    
    // בניית נתיב התמונה
    let fullImageUrl = '';
    if (recipe.image_url && 
        recipe.image_url !== 'NULL' && 
        recipe.image_url.trim() !== '' &&
        !recipe.image_url.toLowerCase().includes('default')) {
        fullImageUrl = `/backend_static/images/${recipe.image_url}`;
    }

    // יצירת HTML לתמונה
    const imageHtml = fullImageUrl 
        ? `<img src="${fullImageUrl}" alt="${recipe.title}" class="recipe-main-image">` 
        : '<div class="recipe-image-placeholder">📷</div>';

    // פירוק הוראות ההכנה לשורות
    const instructionsList = recipe.instructions 
        ? recipe.instructions.split('\n')
            .filter(line => line.trim() !== '')
            .map((line, index) => `<p>${line.trim()}</p>`)
            .join('')
        : '<p>אין הוראות הכנה</p>';

    container.innerHTML = `
        <div class="recipe-header">
            <div class="recipe-info">
                <h1 class="recipe-title-large">${recipe.title}</h1>
                <p class="recipe-description-large">${recipe.description || 'מתכון מנצח'}</p>
                <div class="recipe-meta-large">
                    <div class="meta-item">
                        <span class="meta-icon">⏱️</span>
                        <span>${recipe.prep_time || 150} דקות</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-icon">👥</span>
                        <span>${recipe.servings || 4} מנות</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-icon">📊</span>
                        <span>${recipe.difficulty || 'בינוני'}</span>
                    </div>
                </div>
            </div>
            ${imageHtml}
        </div>
        
        <div class="recipe-instructions">
            <h2>הוראות הכנה</h2>
            <div class="instructions-content">
                ${instructionsList}
            </div>
        </div>

        <div class="recipe-actions">
            <button onclick="window.location.href='/'" class="btn-back">← חזרה למתכונים</button>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', loadRecipeDetails);
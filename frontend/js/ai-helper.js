function toggleChat() {
    const chatWindow = document.getElementById('chat-window');
    chatWindow.classList.toggle('hidden');
}

function handleKeyPress(e) {
    if (e.key === 'Enter') sendMessage();
}

async function sendMessage() {
    const input = document.getElementById('user-input');
    const messageText = input.value.trim();
    if (!messageText) return;

    // 1. שולחים את הודעת המשתמש (היא תקבל ID עם המילה user)
    appendMessage('user', messageText);
    input.value = '';

    // 2. מייצרים את הודעת ה"מקליד/ה" של הבוט ושומרים את ה-ID המדויק שלה
    const botLoadingId = appendMessage('bot', 'מקליד/ה...');

    try {
        // שינוי ה-URL לנתיב מלא ומפורש למניעת ניתוקי ערוץ תקשורת
        const response = await fetch('http://127.0.0.1:8000/ask-ai', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ question: messageText })
        });

        const data = await response.json();

        // 3. תופסים ב-100% את הבלון של הבוט לפי ה-ID המפורש שלו
        const botMessageElement = document.getElementById(botLoadingId);

        if (botMessageElement) {
            if (data.answer) {
                botMessageElement.innerText = data.answer;
            } else {
                botMessageElement.innerText = "חוסמים לנו...🥹";
            }
        }
    } catch (error) {
        // אם יש שגיאת רשת קשה - מעדכנים אך ורק את הבלון של הבוט
        const botMessageElement = document.getElementById(botLoadingId);
        if (botMessageElement) {
            botMessageElement.innerText = "חוסמים לנו...🥹 (תקלה בתקשורת)";
        }
    }
}

function appendMessage(sender, text) {
    const container = document.getElementById('chat-messages');
    const msgDiv = document.createElement('div');
    const id = `msg-${sender}-${Date.now()}`;
    msgDiv.id = id;
    msgDiv.className = `message ${sender}`;
    msgDiv.innerText = text;
    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;
    return id;
}
// REPLACE THIS WITH YOUR ACTUAL KEY
const API_KEY = "AIzaSyD3DCtk-0Qf3wmM03rRTDkifmdkZnM7tF8"; 
const MODEL = "gemini-1.5-flash";

async function sendMessage() {
    const inputField = document.getElementById('user-input');
    const userText = inputField.value.trim();
    if (!userText) return;

    // Display user message
    addMessage(userText, 'user');
    inputField.value = '';

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{
                    role: "user",
                    parts: [{ text: `You are a sentient, friendly office plant. You respond with plant-related puns, mention your need for sunlight or water occasionally, and are very chill. User says: ${userText}` }]
                }]
            })
        });

        const data = await response.json();
        const botResponse = data.candidates[0].content.parts[0].text;
        addMessage(botResponse, 'bot');
    } catch (error) {
        addMessage("Oops, my roots got tangled. (API Error)", 'bot');
        console.error(error);
    }
}

function addMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', sender);
    msgDiv.innerText = text;
    document.getElementById('messages').appendChild(msgDiv);
    document.getElementById('messages').scrollTop = document.getElementById('messages').scrollHeight;
}

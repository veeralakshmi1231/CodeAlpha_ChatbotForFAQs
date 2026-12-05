const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
let chatHistory = JSON.parse(
    localStorage.getItem("chatHistory") || "[]"
);
async function sendMessage() {

    const message = userInput.value.trim();

    if (message === "") return;

    addMessage(message, "user-message");

    userInput.value = "";

    // Show typing indicator
    const typing = document.createElement("div");
    typing.classList.add("message", "bot-message");
    typing.textContent = "Typing...";
    chatBox.appendChild(typing);

    chatBox.scrollTop = chatBox.scrollHeight;

    try {

        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        typing.remove();

        addMessage(data.response, "bot-message");

    } catch (error) {

        typing.remove();

        addMessage(
            "Sorry! Something went wrong. Please try again.",
            "bot-message"
        );

        console.error(error);
    }
}



    function addMessage(message, className) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add("message", className);
    messageDiv.textContent = message;

    chatBox.appendChild(messageDiv);

    chatBox.scrollTop = chatBox.scrollHeight;

    // Save conversation
    chatHistory.push({
        message: message,
        type: className
    });

    localStorage.setItem(
        "chatHistory",
        JSON.stringify(chatHistory)
    );
}

userInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});
function clearChat() {

    // Clear displayed messages
    chatBox.innerHTML = "";

    // Clear saved history
    chatHistory = [];

    localStorage.removeItem("chatHistory");

    // Display welcome message
    addMessage(
        "Hello! 👋 Welcome to SmartFAQ. I'm your college virtual assistant. Ask me anything about admissions, courses, fees, scholarships and more!",
        "bot-message"
    );

}
// Quick suggestion functionality
function askQuestion(question) {

    userInput.value = question;

    sendMessage();

}
// Restore previous chat history
window.addEventListener("load", function() {

    chatHistory.forEach(chat => {

        const messageDiv = document.createElement("div");

        messageDiv.classList.add("message", chat.type);
        messageDiv.textContent = chat.message;

        chatBox.appendChild(messageDiv);

    });

    chatBox.scrollTop = chatBox.scrollHeight;

});
async function showCategory(category) {
    try {
        const response = await fetch(`/category/${encodeURIComponent(category)}`);
        const data = await response.json();

        addMessage(`Here are the questions in ${category}:`, "bot");

        data.questions.forEach(question => {
            const button = document.createElement("button");

            button.textContent = question;
            button.className = "category-question";
            button.onclick = () => askQuestion(question);

            document.getElementById("chat-box").appendChild(button);
        });

    } catch (error) {
        addMessage("Unable to load category questions. Please try again.", "bot");
    }
}
// Function to display the user message
function displayUserMessage(message) {
    let chat = document.getElementById("chat");
    let userMessage = document.createElement("div");
    userMessage.classList.add("message", "user");
    let userAvatar = document.createElement("div");
    userAvatar.classList.add("avatar");
    let userText = document.createElement("div");
    userText.classList.add("text");
    userText.innerHTML = message;
    userMessage.appendChild(userAvatar);
    userMessage.appendChild(userText);
    chat.appendChild(userMessage);
    chat.scrollTop = chat.scrollHeight;
}

// Function to display the bot message
function displayBotMessage(message) {
    let chat = document.getElementById("chat");
    let botMessage = document.createElement("div");
    botMessage.classList.add("message", "bot");
    let botAvatar = document.createElement("div");
    botAvatar.classList.add("avatar");
    let botText = document.createElement("div");
    botText.classList.add("text");
    botText.innerHTML = message;
    botMessage.appendChild(botAvatar);
    botMessage.appendChild(botText);
    chat.appendChild(botMessage);
    chat.scrollTop = chat.scrollHeight;
}

// Function to handle different types of responses based on user input
// Function to handle different types of responses based on user input
function generateResponse(input) {
    let response = "";
    input = input.toLowerCase(); // Normalize input to lowercase

    // Check for keywords in the input
    if (input.includes("hello") || input.includes("hi")) {
        response = "Hello! How can I assist you today?";
    } else if (input.includes("time")) {
        response = getTime();
    } else if (input.includes("date")) {
        response = getDate();
    } else if (input.includes("joke")) {
        response = tellJoke();
    } else if (input.includes("president of india")) {
        response = "The President of India is Droupadi Murmu.";
    } else if (input.includes("prime minister of india")) {
        response = "The Prime Minister of India is Narendra Modi.";
    } else if (input.includes("capital of india")) {
        response = "The capital of India is New Delhi.";
    } else if (input.includes("national language of india")) {
        response = "The national language of India is Hindi.";
    } else if (input.includes("currency of india")) {
        response = "The currency of India is the Indian Rupee (INR).";
    } else if (input.includes("founder of india")) {
        response = "Mahatma Gandhi is often referred to as the Father of the Nation in India.";
    } else if (input.includes("last cricket world cup")) {
        response = "The last ICC Cricket World Cup was won by England in 2019.";
    } else if (input.includes("tallest mountain in the world")) {
        response = "The tallest mountain in the world is Mount Everest.";
    } else if (input.includes("capital of france")) {
        response = "The capital of France is Paris.";
    } else if (input.includes("what's your name") || input.includes("your name")) {
        response = "My name is Jarvis.";
    } else if (input.includes("calculate")) {
        // Extract calculation request
        const calcRequest = input.split("calculate ")[1];
        response = calculate(calcRequest);
    } else {
        response = "I'm still learning, so I might not understand everything. Try asking something else!";
    }
    
    return response;
}

// Helper functions for getting time, date, telling jokes, and calculations
function getTime() {
    return `The current time is ${new Date().toLocaleTimeString()}.`;
}

function getDate() {
    return `Today's date is ${new Date().toLocaleDateString()}.`;
}

function tellJoke() {
    const jokes = [
        "Why don't scientists trust atoms? Because they make up everything!",
        "Why did the scarecrow win an award? Because he was outstanding in his field!",
        "What do you call fake spaghetti? An impasta!"
    ];
    return jokes[Math.floor(Math.random() * jokes.length)];
}

function calculate(expression) {
    try {
        // Evaluate the expression safely
        const result = eval(expression);
        return `The result of ${expression} is ${result}.`;
    } catch (error) {
        return "I couldn't calculate that. Please try a different expression.";
    }
}


// Send the user message and get the bot response
function sendMessage() {
    let input = document.getElementById("input").value;
    if (input) {
        displayUserMessage(input);
        let output = generateResponse(input);
        setTimeout(() => {
            displayBotMessage(output);
        }, 500);
        document.getElementById("input").value = "";
    }
}

// Event listeners
document.getElementById("button").addEventListener("click", sendMessage);
document.getElementById("input").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});

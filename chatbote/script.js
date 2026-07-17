function sendMessage() {

    let input = document.getElementById("userInput");
    let chatBox = document.getElementById("chatBox");

    let message = input.value.trim();

    if(message === ""){
        return;
    }

    // Show user message
    chatBox.innerHTML += `
        <div class="user-message">
            ${message}
        </div>
    `;

    let text = message.toLowerCase();
    let reply = "";

    // Rule-Based Chatbot
    if(text.includes("hi") || text.includes("hello")){
        reply = "Hello! Nice to meet you.";
    }
    else if(text.includes("how are you")){
        reply = "I am fine. Thank you!";
    }
    else if(text.includes("your name")){
        reply = "My name is RuleBot.";
    }
    else if(text.includes("help")){
        reply = "You can ask me about my name, time, greetings, or say bye.";
    }
    else if(text.includes("time")){
        let now = new Date();
        reply = "Current Time: " + now.toLocaleTimeString();
    }
    else if(text.includes("thanks") || text.includes("thank you")){
        reply = "You're welcome!";
    }
    else if(text.includes("bye")){
        reply = "Goodbye! Have a nice day.";
    }
    else{
        reply = "Sorry, I don't understand your question.";
    }

    // Show bot reply
    setTimeout(function(){

        chatBox.innerHTML += `
            <div class="bot-message">
                ${reply}
            </div>
        `;

        chatBox.scrollTop = chatBox.scrollHeight;

    },500);

    input.value="";
}
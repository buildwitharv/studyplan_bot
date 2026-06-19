async function sendMessage() {
    let input = document.getElementById("user-input");
    let message = input.value.trim();

    if (!message) return;

    addMessage(message, "user");
    input.value = "";

    addMessage("Thinking...", "bot");

    let response = await fetch("http://127.0.0.1:5000/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ message })
    });

    let data = await response.json();

    removeLastBotMessage();

    let reply = data.reply;

    addMessage(reply, "bot");

    speakText(reply);
}

/* ADD MESSAGE */
function addMessage(text, type) {
    let box = document.getElementById("chat-box");

    let msg = document.createElement("div");
    msg.classList.add("message", type);
    msg.innerText = text;

    box.appendChild(msg);

    box.scrollTo({
        top: box.scrollHeight,
        behavior: "smooth"
    });
}

/* REMOVE THINKING */
function removeLastBotMessage() {
    let box = document.getElementById("chat-box");
    let messages = box.getElementsByClassName("bot");

    if (messages.length > 0) {
        box.removeChild(messages[messages.length - 1]);
    }
}

/* 🎤 VOICE INPUT */
function startVoice() {
    let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Voice not supported");
        return;
    }

    let recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.start();

    recognition.onresult = function(event) {
        document.getElementById("user-input").value =
            event.results[0][0].transcript;
    };
}

/* 🔊 TEXT TO SPEECH */
function speakText(text) {
    let speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    speech.rate = 1;
    speech.pitch = 1;
    window.speechSynthesis.speak(speech);
}
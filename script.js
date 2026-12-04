var accord = document.getElementsByClassName('accordian');
var lastOpened = [];

function updateBackground() {

    document.querySelector('.Centraliser').classList.remove(
        'colour-1', 'colour-2', 'colour-3'
    );

    document.body.classList.remove(
        'colour-1', 'colour-2', 'colour-3'
    );

    if (lastOpened.length > 0) {

        let latest = lastOpened[lastOpened.length - 1];
        let colour = `colour-${(latest % 3) + 1}`;

        document.querySelector('.Centraliser').classList.add(colour);
        document.body.classList.add(colour);
    }
}

for (let i = 0; i < accord.length; i++) {

    accord[i].addEventListener('click', function() {

        this.classList.toggle('active');

        // Find the information panel inside the same accordion item.
        var Info = this.parentElement.querySelector('.Info');
        Info.classList.toggle('active');

        this.setAttribute(
            'aria-expanded',
            this.classList.contains('active')
        );

        lastOpened = lastOpened.filter(index => index !== i);

        if (this.classList.contains('active')) {
            lastOpened.push(i);
        }

        updateBackground();
    });
}

// Close all accordion sections.
document.querySelectorAll(".closeAll").forEach(function (button) {

    button.addEventListener("click", function () {

        for (let i = 0; i < accord.length; i++) {

            accord[i].classList.remove('active');

            accord[i].setAttribute('aria-expanded', 'false');

            var Info = accord[i].parentElement.querySelector('.Info');

            Info.classList.remove('active');
        }

        lastOpened = [];

        updateBackground();
    });
});



const chatForm = document.getElementById("chatForm");
const chatMessages = document.getElementById("chatMessages");
const questionInput = document.getElementById("question");
const sendButton = document.getElementById("sendButton");

// Store conversation history
let conversation = [];

// Configure Markdown
marked.setOptions({
    gfm: true,
    breaks: true
});


// Add a message to the chat
function addMessage(role, content) {

    const welcome = document.querySelector(".welcome-message");

    if (welcome) {
        welcome.remove();
    }

    const message = document.createElement("div");

    message.className = role === "user"
        ? "chat-message user-message"
        : "chat-message ai-message";

    if (role === "user") {

        message.textContent = content;

    } else {

        // Convert Markdown into HTML
        const html = marked.parse(content);

        // Sanitize HTML
        message.innerHTML = DOMPurify.sanitize(html);

        // Highlight code blocks
        message.querySelectorAll("pre code").forEach(code => {

            if (window.hljs) {
                hljs.highlightElement(code);
            }

            // Create copy button
            const copyButton = document.createElement("button");

            copyButton.className = "copy-code";
            copyButton.textContent = "Copy";

            copyButton.addEventListener("click", async () => {

                try {

                    await navigator.clipboard.writeText(code.textContent);

                    copyButton.textContent = "Copied!";

                    setTimeout(() => {
                        copyButton.textContent = "Copy";
                    }, 1500);

                } catch (error) {

                    copyButton.textContent = "Copy failed";

                }

            });

            code.parentElement.appendChild(copyButton);

        });

    }

    chatMessages.appendChild(message);

    chatMessages.scrollTop = chatMessages.scrollHeight;

    return message;
}


// Send message to Groq AI
async function askAI(message) {

    if (!message.trim()) return;

    // Display user message
    addMessage("user", message);

    // Add user message to conversation
    conversation.push({
        role: "user",
        content: message
    });

    questionInput.value = "";

    sendButton.disabled = true;

    // Show loading message
    const loadingMessage = addMessage("assistant", "Thinking...");

    try {

        const response = await fetch(
            "https://groq-api.jackstermcleod.workers.dev/",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    messages: conversation
                })
            }
        );

        // Read response
        const data = await response.json();

        // Check HTTP errors
        if (!response.ok) {
            throw new Error(
                data.error || "HTTP error: " + response.status
            );
        }

        // Check AI response
        if (!data.response || typeof data.response !== "string") {
            throw new Error("The server did not return a valid AI response.");
        }

        // Save AI response
        conversation.push({
            role: "assistant",
            content: data.response
        });

        // Remove loading message
        loadingMessage.remove();

        // Display AI response
        addMessage("assistant", data.response);

    } catch (error) {

        console.error("AI Error:", error);

        loadingMessage.textContent =
            "Sorry, something went wrong: " + error.message;

        // Remove failed user message
        conversation.pop();

    } finally {

        sendButton.disabled = false;

        questionInput.focus();

    }

}


// Handle form submission
chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    askAI(questionInput.value);

});

// ==========================================================
// Galaxy AI
// Chat Renderer
// Part 1 / 2
// ==========================================================

// ==========================================
// Session State
// ==========================================

let selectedModel = null;
let deploymentMode = "local";
let chatHistory = [];
let isGenerating = false;

// ==========================================
// Initialize
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    loadSession();

    populateSidebar();

    setupChat();

});

// ==========================================
// Load Session
// ==========================================

function loadSession(){

    const storedModel =
        localStorage.getItem("selectedModel");

    if(storedModel){

        selectedModel =
            JSON.parse(storedModel);

    }

    deploymentMode =
        localStorage.getItem("deploymentMode")
        || "local";

}

// ==========================================
// Sidebar
// ==========================================

function populateSidebar(){

    if(!selectedModel){

        console.error(
            "No model selected."
        );

        return;

    }

    document.getElementById(
        "chat-model-name"
    ).textContent =
        selectedModel.name;

    document.getElementById(
        "chat-model-dev"
    ).textContent =
        selectedModel.developer;

    document.getElementById(
        "chat-model-params"
    ).textContent =
        selectedModel.parameters;

    document.getElementById(
        "chat-context"
    ).textContent =
        selectedModel.context;

    document.getElementById(
        "chat-license"
    ).textContent =
        selectedModel.license;

    if(deploymentMode === "local"){

        document.getElementById(
            "deployment-mode"
        ).textContent =
            "🟢 Local";

        document.getElementById(
            "chat-runtime"
        ).textContent =
            "Ollama";

        document.getElementById(
            "deployment-label"
        ).textContent =
            `Running locally • ${selectedModel.name}`;

    }

    else{

        document.getElementById(
            "deployment-mode"
        ).textContent =
            "☁ AMD Cloud";

        document.getElementById(
            "chat-runtime"
        ).textContent =
            "AMD GPU Cloud";

        document.getElementById(
            "deployment-label"
        ).textContent =
            `Running on AMD Cloud • ${selectedModel.name}`;

    }

}

// ==========================================
// Setup Chat
// ==========================================

function setupChat(){

    const sendButton =
        document.getElementById(
            "send-button"
        );

    const input =
        document.getElementById(
            "user-input"
        );

    sendButton.addEventListener(
        "click",
        sendMessage
    );

    input.addEventListener(
        "keydown",
        (event)=>{

            if(

                event.key === "Enter"

                &&

                !event.shiftKey

            ){

                event.preventDefault();

                sendMessage();

            }

        }

    );

}

// ==========================================
// Send Message
// ==========================================

async function sendMessage(){

    if(isGenerating){

        return;

    }

    const input =
        document.getElementById(
            "user-input"
        );

    const sendButton =
        document.getElementById(
            "send-button"
        );

    const text =
        input.value.trim();

    if(text === ""){

        return;

    }

    if(!selectedModel){

        alert(
            "No model selected."
        );

        return;

    }

    isGenerating = true;

    sendButton.disabled = true;

    // --------------------------------------

    addMessage(
        "user",
        escapeHTML(text)
    );

    chatHistory.push({

        role:"user",

        content:text

    });

    input.value = "";

    const thinkingMessage =
        addThinkingBubble();

    try{

        const reply =
            await sendToModel(text);

        thinkingMessage.querySelector(
            ".message-body"
        ).innerHTML =
            escapeHTML(reply)
            .replace(/\n/g,"<br>");

        chatHistory.push({

            role:"assistant",

            content:reply

        });

        console.log(
            "Chat History:",
            chatHistory
        );

    }

    catch(error){

        console.error(error);

        thinkingMessage.querySelector(
            ".message-body"
        ).innerHTML =
            "❌ Something went wrong.";

    }

    finally{

        isGenerating = false;

        sendButton.disabled = false;

        input.focus();

    }

}

// ==========================================================
// Model Routing
// ==========================================================

async function sendToModel(prompt){

    if(deploymentMode === "local"){

        return await sendToLocal(prompt);

    }

    return await sendToCloud(prompt);

}

// ==========================================================
// Local (Ollama)
// ==========================================================

async function sendToLocal(prompt){

    try{

        const response = await window.electronAPI.chat(

            prompt,

            selectedModel.ollama,

            chatHistory,

            deploymentMode

        );

        return response;

    }

    catch(error){

        console.error(error);

        return "❌ Failed to communicate with Ollama.";

    }

}

// ==========================================================
// AMD Cloud
// ==========================================================

async function sendToCloud(prompt){

    try{

        const response = await window.electronAPI.chat(

            prompt,

            selectedModel.cloud || selectedModel.ollama,

            chatHistory,

            "cloud"

        );

        return response;

    }

    catch(error){

        console.error(error);

        return "❌ Failed to communicate with AMD Cloud.";

    }

}

// ==========================================================
// Create Thinking Bubble
// ==========================================================

function addThinkingBubble(){

    return addMessage(

        "ai",

        `
        <div class="thinking-container">

            <span class="thinking-dot"></span>

            <span class="thinking-text">

                Thinking...

            </span>

        </div>
        `

    );

}

// ==========================================================
// Add Message
// ==========================================================

function addMessage(sender,text){

    const messages =

        document.getElementById(

            "chat-messages"

        );

    const message =

        document.createElement("div");

    message.className =

        `message ${sender}`;

    message.innerHTML = `

        <div class="message-header">

            ${

                sender==="user"

                ?

                "👤 You"

                :

                "🤖 Galaxy AI"

            }

        </div>

        <div class="message-body">

            ${text}

        </div>

    `;

    messages.appendChild(message);

    messages.scrollTop =

        messages.scrollHeight;

    return message;

}

// ==========================================================
// Escape HTML
// ==========================================================

function escapeHTML(text){

    const div =

        document.createElement("div");

    div.innerText = text;

    return div.innerHTML;

}

// ==========================================================
// Clear Conversation
// ==========================================================

function clearConversation(){

    chatHistory = [];

    const messages =

        document.getElementById(

            "chat-messages"

        );

    messages.innerHTML = "";

}

// ==========================================================
// Auto Scroll
// ==========================================================

function scrollToBottom(){

    const messages =

        document.getElementById(

            "chat-messages"

        );

    messages.scrollTop =

        messages.scrollHeight;

}

// ==========================================================
// Debug Helpers
// ==========================================================

window.chatHistory = chatHistory;

console.log(

    "Galaxy AI Chat Ready"

);

// ==========================================================
// END
// ==========================================================
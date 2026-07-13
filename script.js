

const API_KEY = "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";

const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keypress", function(e){
    if(e.key==="Enter"){
        sendMessage();
    }
});

async function sendMessage(){

    const message = userInput.value.trim();

    if(message===""){
        alert("Please enter a question.");
        return;
    }

    chatBox.innerHTML += `
        <div class="user-message">
            ${message}
        </div>
    `;

    userInput.value="";

    chatBox.innerHTML += `
        <div class="bot-message" id="loading">
            🤖 Thinking...
        </div>
    `;

    chatBox.scrollTop = chatBox.scrollHeight;

    try{

        const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key="+API_KEY,
        {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                contents:[
                    {
                        parts:[
                            {
                                text:message
                            }
                        ]
                    }
                ]

            })

        });

        const data = await response.json();

        document.getElementById("loading").remove();

        const reply =
        data.candidates[0].content.parts[0].text;

        chatBox.innerHTML += `
            <div class="bot-message">
                ${reply}
            </div>
        `;

        chatBox.scrollTop = chatBox.scrollHeight;

    }

    catch(error){

        document.getElementById("loading").remove();

        chatBox.innerHTML += `
            <div class="bot-message">
                ❌ Error! Please try again.
            </div>
        `;

    }

}




// =========================
// DARK MODE
// =========================

const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        darkBtn.innerHTML = "☀ Light Mode";
    }else{
        darkBtn.innerHTML = "🌙 Dark Mode";
    }

});

// =========================
// CLEAR CHAT
// =========================

const clearBtn = document.getElementById("clearBtn");

clearBtn.addEventListener("click", () => {

    chatBox.innerHTML = `
        <div class="bot-message">
            👋 Hello! I'm <b>StudyGPT</b>.<br>
            Ask me anything about coding, studies or general knowledge.
        </div>
    `;

});

// =========================
// AUTO FOCUS
// =========================

window.onload = () => {

    userInput.focus();

};

// =========================
// AUTO SCROLL
// =========================

function scrollBottom(){

    chatBox.scrollTop = chatBox.scrollHeight;

}
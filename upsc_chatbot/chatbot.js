const promptEl = document.querySelector("#prompt");
const btn = document.querySelector("#btn");
const chatContainer = document.querySelector(".chat-container");

let userMessage = null;
const Api_Url =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyC5mnJvi7KMNz0c6IZzfVe9ydvNLZVwdBc";

const bannedWords = ["suicide", "suide", "kill", "murder", "die", "end my life"];

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function createChatBox(html, className) {
  const el = document.createElement("div");
  el.className = className;
  el.innerHTML = html;
  return el;
}

function scrollToBottom() {
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

async function getApiResponse(aiChatBox) {
  const textElement = aiChatBox.querySelector(".text");
  try {
    const resp = await fetch(Api_Url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: userMessage }] }] }),
    });
    const data = await resp.json();
    const apiResponse =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      data?.outputs?.[0]?.content?.text ||
      data?.text ||
      "⚠️ Sorry, I couldn’t generate a reply.";

    textElement.innerText = apiResponse;

    // 🔒 Save AI response to Firebase (encrypted)
    if (window.saveChatToFirebase) {
      saveChatToFirebase("ai", apiResponse);
    }
  } catch (err) {
    textElement.innerText = "⚠️ Error: Couldn’t connect to AI service.";
    aiChatBox.classList.add("error");
  } finally {
    const loading = aiChatBox.querySelector(".loading");
    if (loading) loading.style.display = "none";
    scrollToBottom();
  }
}

function showLoading() {
  const html = `
    <div class="img"><img src="ai.png" alt="AI" /></div>
    <p class="text"></p>
    <img class="loading" src="loading.gif" alt="loading" />
  `;
  const aiChatBox = createChatBox(html, "ai-chat-box");
  chatContainer.appendChild(aiChatBox);
  scrollToBottom();
  return aiChatBox;
}

function appendUserMessage(text) {
  const html = `
    <div class="img"><img src="user.png" alt="You" /></div>
    <p class="text"></p>
  `;
  const userChatBox = createChatBox(html, "user-chat-box");
  userChatBox.querySelector(".text").innerText = text;
  chatContainer.appendChild(userChatBox);
  scrollToBottom();
}

function appendSensitiveWarning() {
  const html = `
    <div class="img"><img src="ai.png" alt="AI" /></div>
    <p class="text warning-text">⚠️ Sensitive topic detected. AI will respond carefully.</p>
  `;
  const warningBox = createChatBox(html, "ai-chat-box warning");
  chatContainer.appendChild(warningBox);
  scrollToBottom();
}

function appendCustomHelp() {
  const html = `
    <div class="img"><img src="ai.png" alt="AI" /></div>
    <p class="text help-text">
      🌱 You’re not alone. Our platform <strong>Calmifty</strong> provides everything you need to feel better.<br>
      We’re open <strong>24×7</strong>. If you need to talk, our helpline number is always available. 💚<br>
      👉 <a href="https://calmifty.com" target="_blank">Visit Calmifty</a>
    </p>
  `;
  const helpBox = createChatBox(html, "ai-chat-box help");
  chatContainer.appendChild(helpBox);
  scrollToBottom();
}

function sendMessage() {
  userMessage = promptEl.value.trim();
  if (!userMessage) return;

  const found = bannedWords.some((word) => {
    const re = new RegExp(`\\b${escapeRegExp(word)}\\b`, "i");
    return re.test(userMessage);
  });

  appendUserMessage(userMessage);
  promptEl.value = "";

  const aiBox = showLoading();

  if (found) {
    appendSensitiveWarning();
    appendCustomHelp();
    userMessage = `⚠️ Sensitive topic detected. Please respond carefully. Question: ${userMessage}`;
  }

  // 🔒 Save user's message to Firebase (encrypted)
  if (window.saveChatToFirebase) {
    saveChatToFirebase("user", userMessage);
  }

  getApiResponse(aiBox);
}

btn.addEventListener("click", sendMessage);
promptEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    sendMessage();
  }
});

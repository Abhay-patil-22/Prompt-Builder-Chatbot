const sendToChatBtn = document.getElementById("sendToChatBtn");
const promptOutputEl = document.getElementById("promptOutput");

const chatInput = document.getElementById("chatInput");
const sendChatBtn = document.getElementById("sendChatBtn");

sendToChatBtn.addEventListener("click", () => {
  const promptText = promptOutputEl.textContent.trim();

  if (!promptText || promptText.includes("appear here")) {
    alert("Please generate a prompt first");
    return;
  }

  addMessage(promptText, "user");

  showTyping();
  setTimeout(() => {
    removeTyping();
    const botReply = getBotResponse(promptText);
    addMessage(botReply, "bot");
  }, 1000);
});

sendChatBtn.addEventListener("click", () => {
  const text = chatInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  chatInput.value = "";

  showTyping();
  setTimeout(() => {
    removeTyping();
    addMessage(getBotResponse(text), "bot");
  }, 1000);
});

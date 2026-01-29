const chatMessages = document.getElementById("chatMessages");

// Add message to chat
function addMessage(text, sender) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add(sender === "user" ? "user-message" : "bot-message");
  messageDiv.textContent = text;

  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Detect intent from prompt
function detectIntent(prompt) {
  const lower = prompt.toLowerCase();

  if (lower.includes("resume")) return "RESUME";
  if (lower.includes("javascript")) return "JAVASCRIPT";
  if (lower.includes("interview")) return "INTERVIEW";
  if (lower.includes("frontend")) return "FRONTEND";

  return "GENERAL";
}

// Generate bot response
function getBotResponse(prompt) {
  const intent = detectIntent(prompt);

  switch (intent) {
    case "RESUME":
      return "Focus on quantifying achievements, using action verbs, and tailoring your resume to the job description.";
    case "JAVASCRIPT":
      return "JavaScript closures allow a function to access variables from its outer scope even after the outer function has executed.";
    case "INTERVIEW":
      return "Prepare core concepts, practice clear explanations, and give real-world examples during interviews.";
    case "FRONTEND":
      return "A strong frontend developer focuses on performance, accessibility, clean UI, and reusable components.";
    default:
      return "I understand your prompt. Please provide more specific context so I can help better.";
  }
}
function showTyping() {
  const typingDiv = document.createElement("div");
  typingDiv.classList.add("bot-message");
  typingDiv.id = "typing";
  typingDiv.textContent = "Bot is typing...";
  chatMessages.appendChild(typingDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTyping() {
  const typingDiv = document.getElementById("typing");
  if (typingDiv) typingDiv.remove();
}


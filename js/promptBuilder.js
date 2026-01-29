// Get form elements
const roleEl = document.getElementById("role");
const taskEl = document.getElementById("task");
const topicEl = document.getElementById("topic");
const styleEl = document.getElementById("style");
const constraintsEl = document.getElementById("constraints");

const generateBtn = document.getElementById("generateBtn");
const promptOutput = document.getElementById("promptOutput");

// Prompt builder function
function buildPrompt() {
  const role = roleEl.value;
  const task = taskEl.value;
  const topic = topicEl.value;
  const style = styleEl.value;
  const constraints = constraintsEl.value;

  if (!topic.trim()) {
    alert("Please enter a topic or context");
    return;
  }
  window.addEventListener("load", () => {
  const saved = localStorage.getItem("lastPrompt");
  if (saved) {
    promptOutput.textContent = saved;
  }
});


  const prompt = `
Act as a ${role}.
Your task is to ${task} ${topic}.
Explain it in a ${style} manner.
Constraints: ${constraints || "None"}.
  `.trim();

  promptOutput.textContent = prompt;
}

// Button click
generateBtn.addEventListener("click", buildPrompt);


function detectTopic(prompt) {
  if (prompt.includes("javascript")) return "JAVASCRIPT";
  if (prompt.includes("html")) return "HTML";
  if (prompt.includes("css")) return "CSS";
  if (prompt.includes("resume")) return "RESUME";

  return "UNKNOWN";
}

function detectIntent(prompt) {
  prompt = prompt.toLowerCase();

  if (prompt.includes("example")) return "EXAMPLE";
  if (prompt.includes("interview")) return "INTERVIEW";
  if (prompt.includes("quiz")) return "QUIZ";
  if (prompt.includes("more")) return "DEEPER";
  if (prompt.includes("simple")) return "SIMPLE";

  return "GENERAL";
}

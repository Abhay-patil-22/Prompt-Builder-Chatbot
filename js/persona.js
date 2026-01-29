function applyPersona(text) {
  if (botState.persona === "interviewer") {
    return "Interview Style:\n" + text;
  }
  return text;
}

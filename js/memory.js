function rememberContext() {
  if (botState.history.length > 2) {
    return "Earlier, you asked about " + botState.lastTopic;
  }
  return "";
}

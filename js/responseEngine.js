function generateResponse(prompt) {
  const intent = detectIntent(prompt);
  const topic = detectTopic(prompt);
const memoryLine = rememberContext();
return memoryLine + "\n" + mainResponse;

  botState.lastTopic = topic;
  botState.history.push(prompt);

  if (botState.mode === "quiz") {
    return quizResponse();
  }

  if (topic === "JAVASCRIPT") {
    return jsResponses(intent);
  }

  return "I can help with JavaScript, HTML, CSS, and interview prep 😊";
}

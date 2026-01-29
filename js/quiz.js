function quizResponse() {
  return `
Quiz Time 🎯
What is JavaScript mainly used for?

A) Styling
B) Logic
C) Database
`;
}

function checkQuizAnswer(ans) {
  if (ans.toLowerCase() === "b") {
    botState.score++;
    return "Correct! 🎉";
  }
  return "Wrong ❌ Correct answer is B";
}

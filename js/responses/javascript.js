function jsResponses(intent) {
  if (intent === "EXAMPLE") {
    return `
JavaScript Example:

function greet() {
  console.log("Hello World");
}

Would you like:
• More examples
• Interview questions
• Simple explanation
`;
  }

  if (intent === "INTERVIEW") {
    return `
Interview Answer:
JavaScript is a scripting language used to create dynamic web applications.

Want a follow‑up question?
`;
  }

  return `
JavaScript is used to make websites interactive.

Choose:
• Example
• Interview
• Simple explanation
`;
}

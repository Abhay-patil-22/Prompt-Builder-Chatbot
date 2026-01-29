function showQuickReplies(options) {
  const container = document.getElementById("quickReplies");
  container.innerHTML = "";

  options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => handleUserInput(opt);
    container.appendChild(btn);
  });
}

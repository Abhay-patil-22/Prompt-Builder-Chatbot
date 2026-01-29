function botTyping(callback) {
  const typing = document.getElementById("typing");
  typing.style.display = "block";

  setTimeout(() => {
    typing.style.display = "none";
    callback();
  }, 800);
}

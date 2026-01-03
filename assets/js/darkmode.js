const btn = document.getElementById("mode-toggle");

btn.onclick = () => {
  document.body.classList.toggle("dark");
  btn.textContent = document.body.classList.contains("dark") ? "🌙" : "☀️";
}

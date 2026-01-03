const bar = document.getElementById("reading-progress");

window.addEventListener("scroll", () => {
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const scrolled = window.scrollY;
  const width = (scrolled / height) * 100;
  bar.style.width = width + "%";
});

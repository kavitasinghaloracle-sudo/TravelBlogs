let allPosts = [];

fetch("../assets/data/posts.json")
  .then(res => res.json())
  .then(posts => {
    allPosts = posts;
    loadFilters(posts);
    renderPosts(posts);
  });

function loadFilters(posts) {
  const destFilter = document.getElementById("filter-destination");
  const yearFilter = document.getElementById("filter-year");

  const destinations = [...new Set(posts.map(p => p.destination))];
  const years = [...new Set(posts.map(p => p.year))];

  destinations.forEach(d => {
    destFilter.innerHTML += `<option value="${d}">${d}</option>`;
  });

  years.forEach(y => {
    yearFilter.innerHTML += `<option value="${y}">${y}</option>`;
  });

  destFilter.onchange = applyFilters;
  yearFilter.onchange = applyFilters;
}

function applyFilters() {
  const d = document.getElementById("filter-destination").value;
  const y = document.getElementById("filter-year").value;

  const filtered = allPosts.filter(p =>
    (d === "all" || p.destination === d) &&
    (y === "all" || p.year === y)
  );

  renderPosts(filtered);
}

function renderPosts(posts) {
  const list = document.getElementById("post-list");
  list.innerHTML = "";

  posts.forEach(post => {
    list.innerHTML += `
    <a class="post-card" href="posts/${post.file}">
      <img src="../assets/images/${post.cover}">
      <h3>${post.title}</h3>
      <p>${post.destination} • ${post.year}</p>
    </a>`;
  });
}

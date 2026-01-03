fetch("assets/data/posts.json")
  .then(res => res.json())
  .then(posts => {
    const container = document.getElementById("latest-posts-container");
    posts.slice(0, 3).forEach(post => {
      container.innerHTML += `
      <a class="post-card" href="pages/posts/${post.file}">
        <img src="assets/images/${post.cover}">
        <h3>${post.title}</h3>
        <p>${post.destination} • ${post.year}</p>
      </a>`;
    });
  });

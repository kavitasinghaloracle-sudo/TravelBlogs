fetch("../assets/data/gallery.json")
  .then(res => res.json())
  .then(images => {
    const grid = document.getElementById("gallery-grid");
    images.forEach(img => {
      grid.innerHTML += `
      <div class="gallery-item" onclick="openLightbox('${img.src}', '${img.caption}')">
        <img src="../assets/images/gallery/${img.src}">
      </div>`;
    });
  });

function openLightbox(src, caption) {
  const lb = document.getElementById("lightbox");
  lb.style.display = "flex";
  document.getElementById("lightbox-img").src = "../assets/images/gallery/" + src;
  document.getElementById("lightbox-caption").textContent = caption;
}

document.getElementById("lightbox-close").onclick = () => {
  document.getElementById("lightbox").style.display = "none";
};

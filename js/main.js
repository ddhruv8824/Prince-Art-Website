(function () {
  document.getElementById("year").textContent = new Date().getFullYear();

  var grid = document.getElementById("gallery-grid");
  var photos = window.GALLERY || [];
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = lightbox.querySelector("img");

  if (photos.length === 0) {
    ["Open", "Cafe", "Love", "Bar", "Shop", "Hello"].forEach(function (word) {
      var fig = document.createElement("figure");
      fig.className = "empty";
      fig.textContent = word;
      grid.appendChild(fig);
    });
    return;
  }

  photos.forEach(function (p) {
    var fig = document.createElement("figure");
    var img = document.createElement("img");
    img.src = p.src;
    img.alt = p.alt || "Prince Neon Art work";
    img.loading = "lazy";
    fig.appendChild(img);
    fig.addEventListener("click", function () {
      lightboxImg.src = p.src;
      lightboxImg.alt = img.alt;
      lightbox.hidden = false;
    });
    grid.appendChild(fig);
  });

  lightbox.addEventListener("click", function () { lightbox.hidden = true; });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") lightbox.hidden = true;
  });
})();

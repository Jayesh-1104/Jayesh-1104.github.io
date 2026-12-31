(function () {
  var v = document.getElementById("viewer"),
    vi = v.querySelector("img");
  document.querySelectorAll("[data-zoom]").forEach(function (b) {
    b.addEventListener("click", function () {
      var i = b.querySelector("img");
      vi.src = i.src;
      vi.alt = i.alt;
      v.showModal();
    });
  });
  document
    .getElementById("vclose")
    .addEventListener("click", function () {
      v.close();
    });
  v.addEventListener("click", function (e) {
    if (e.target === v) v.close();
  });
})();

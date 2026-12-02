document.querySelector(".carousel__arrow--left").addEventListener("click", () => {
  document.querySelector(".carousel").dataset.direction = "previous";
});

document.querySelector(".carousel__arrow--right").addEventListener("click", () => {
  document.querySelector(".carousel").dataset.direction = "next";
});

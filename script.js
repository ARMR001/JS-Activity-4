let currentColor = "green";

document.querySelectorAll(".color-button").forEach((button) => {
  button.addEventListener("click", function (event) {
    currentColor = button.style.backgroundColor;
  });
});

document.addEventListener("click", function (event) {
  if (event.target.tagName.toLowerCase() === "button") return;

  const radius = Math.floor(Math.random() * 191) + 10;
  const circle = document.createElement("div");
  circle.classList.add("circle");
  circle.style.width = `${radius * 2}px`;
  circle.style.height = `${radius * 2}px`;
  circle.style.left = `${event.clientX - radius}px`;
  circle.style.top = `${event.clientY - radius}px`;
  circle.style.backgroundColor = currentColor;

  document.body.appendChild(circle);
});

document.getElementById("resetButton").addEventListener("click", function () {
  document.querySelectorAll(".circle").forEach((circle) => circle.remove());
});

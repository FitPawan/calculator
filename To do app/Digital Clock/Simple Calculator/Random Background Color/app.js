let button = document.getElementById("colorBtn");
let colorText = document.getElementById("colorCode");

button.addEventListener("click", function () {
  // Random color generate
  let randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);

  // Background change
  document.body.style.backgroundColor = randomColor;

  // Color code show
  colorText.innerText = "Color Code: " + randomColor;
});

const btn = document.querySelector("#swap");
const label = document.querySelector("#label");

btn.addEventListener("click", () => {
  // 1. Pick 3 random numbers
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  // 2. Change background and show RGB text
  const rgbColor = `rgb(${r}, ${g}, ${b})`;
  document.body.style.backgroundColor = rgbColor;
  label.textContent = rgbColor;

  // 3. Add the 3 numbers to check if background is light or dark
  const total = r + g + b;

  if (total > 380) {
    document.body.style.color = "black";
  } else {
    document.body.style.color = "white";
  }
});

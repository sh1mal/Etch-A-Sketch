const container = document.querySelector("#container");
const header = document.querySelector("#header");
const projectName = document.createElement("h1");
const gridSize = document.createElement("button");

header.appendChild(projectName);
projectName.textContent = "Etch-A-Sketch";
header.appendChild(gridSize);
gridSize.textContent = "Change Size";
let squareSize = 720 / 16;
function sketch(size) {
  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    square.style.height = `${squareSize}px`;
    square.style.width = `${squareSize}px`;
    let bright = 100;

    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);
    square.addEventListener("mouseenter", () => {
      square.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;

      square.style.filter = `brightness(${bright}%)`;
      bright -= 10;
      if (bright < 0) {
        bright = 0;
      }
    });
    container.appendChild(square);
  }
}
gridSize.addEventListener("click", () => {
  let size = prompt("Enter grid size 1-100");
  if (size == null) {
    return;
  }
  size = Number.parseInt(size);

  if (size <= 0) {
    size = 1;
  }

  if (size > 100) {
    size = 100;
  }
  if (size >= 1 && size <= 100) {
    container.replaceChildren();
    squareSize = 720 / size;
    sketch(size);
  }
});

sketch(16);

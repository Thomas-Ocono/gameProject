const canvas = document.getElementById("canvas");

let c = canvas.getContext("2d");
let boxX = 50;
let boxY = 50;
c.fillRect(boxX, boxY, 50, 50);

addEventListener("keydown", (element) => {
  console.log(element.key);
  if (element.key == "w") {
    boxY = boxY - 5;

    c.fillRect(boxX, boxY, 50, 50);
  }
});

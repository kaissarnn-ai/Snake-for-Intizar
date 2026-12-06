const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const size = 20
let snake = [
 {x: 5, y: 5},
 {x: 4, y: 5},
 {x: 3, y: 5},
];
function drawSnake() {
 ctx.fillStyle= "#a3f36b"
 for (let part of snake) {
  ctx.fillRect(
   part.x * size,
   part.y * size,
   size,
   size
  );
 }
}
let direction = "right";
let score = 0;


function moveSnake() {
 let head = {
  x: snake[0].x,
  y: snake[0].y
};
if (direction === "right") head.x++;
if (direction === "left") head.x--;
if (direction === "up") head.y--;
if (direction === "down") head.y++;
let atefood = head.x === food.x && head.y === food.y;
if (
head.x < 0 ||
head.y >= 20 ||
head.x >= 20 ||
head.y < 0
) {
endGame();
return;
}
let body = atefood ? snake : snake.slice(0, -1);
let hitself = body.some(function(part) {
 return part.x === head.x && part.y === head.y;
});
if (hitself) {
 endGame();
 return false;
}
snake.unshift(head);
if (atefood) {
 randomfood();
 score++;
 document.getElementById("score").textContent = score;
}
else {
snake.pop();
}
return true;
}


function gameLoop() {
 ctx.clearRect(0, 0, 400, 400);
 let alive = moveSnake();
 if (!alive) {
  return;
}
 drawFood();
 drawSnake();
}

let gameTimer;
gameTimer = setInterval(gameLoop, 300);
document.addEventListener("keydown", function (event) {
 if (event.key === "w") {
  direction = "up";}
 if (event.key === "s") {
  direction = "down";}
 if (event.key === "a") {
  direction = "left";}
 if (event.key === "d") {
  direction = "right";}
});
let food = {
 x: 10, y: 10
};
function randomFood() {
 food = {
  x: Math.floor(Math.random() * size),
  y: Math.floor(Math.random() * size)
};
}
function drawFood() {
 ctx.fillStyle = "#8b4513";
 ctx.fillRect(
  food.x * size,
  food.y * size,
  size,
  size);
};
snake.some(function(part) {
 return part.x === head.x && part.y === head.y
});

function endGame() {
 clearInterval(gameTimer);
 alert("Интизар врезалась");
}



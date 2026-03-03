const canvas = document.getElementById("mazeCanvas");
const ctx = canvas.getContext("2d");
let level = 1;
let cellSize = 25;
let rows;
let cols;
let maze = [];
let player = { x: 0, y: 0 };
let exit = { x: 0, y: 0 };
function resizeCanvas() {
rows = 10 + level * 2;
cols = 10 + level * 2;
canvas.width = cols * cellSize;
canvas.height = rows * cellSize;
}
function generateMaze() {
maze = [];
for (let y = 0; y < rows; y++) {
maze[y] = [];
for (let x = 0; x < cols; x++) {
maze[y][x] = Math.random() < 0.3 ? 1 : 0;
}
}
player = { x: 0, y: 0 };
exit = { x: cols - 1, y: rows - 1 };
maze[0][0] = 0;
maze[exit.y][exit.x] = 0;
}
function drawMaze() {
ctx.clearRect(0, 0, canvas.width, canvas.height);
for (let y = 0; y < rows; y++) {
for (let x = 0; x < cols; x++) {
if (maze[y][x] === 1) {
ctx.fillStyle = "black";
ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
}
}
}
// Exit
ctx.fillStyle = "green";
ctx.fillRect(exit.x * cellSize, exit.y * cellSize, cellSize, cellSize);
// Player
ctx.fillStyle = "red";
ctx.fillRect(player.x * cellSize, player.y * cellSize, cellSize, cellSize);
}
function movePlayer(dx, dy) {
const newX = player.x + dx;
const newY = player.y + dy;
if (newX >= 0 &&
newX < cols &&
newY >= 0 &&
newY < rows &&
maze[newY][newX] === 0) {
player.x = newX;
player.y = newY;
if (player.x === exit.x && player.y === exit.y) {
level++;
resizeCanvas();
generateMaze();
}
}
drawMaze();
}
document.addEventListener("keydown", (e) => {
if (e.key === "ArrowUp")
movePlayer(0, -1);
if (e.key === "ArrowDown")
movePlayer(0, 1);
if (e.key === "ArrowLeft")
movePlayer(-1, 0);
if (e.key === "ArrowRight")
movePlayer(1, 0);
});
resizeCanvas();
generateMaze();
drawMaze();


var canvas = document.getElementById('game');
var context = canvas.getContext('2d');
var pauseLabel = document.querySelector('.pause-label');
var grid = 16;
var scoreLabel = document.querySelector('.score');
var score = 0;
var count = 0;
var lastDx = grid;
var lastDy = 0;
var snake = {
  x: 160,
  y: 160,
  dx: grid,
  dy: 0,
  cells: [],
  maxCells: 4
};

var apple = {
  x: 320,
  y: 320
};
var paused = true;
//корды яблока
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
} 
function scoreRest(){
  score = 0;
  scoreLabel.textContent = 'score: 0';
}
document.getElementById('Exit').addEventListener('click', () => {
  var back = new URLSearchParams(location.search).get('back');
  if (back) {
    location.href = back;
  } else if (history.length > 1) {
    history.back();
  } else {
    location.href = '../index.html';
  }
});
function loop() {
  pauseLabel.textContent = paused ? 'pause' : 'play';
  //отложеный вызов
  requestAnimationFrame(loop);
  if (paused) return;
  if (++count < 6) {
    return;
  }
  count = 0;
  context.clearRect(0, 0, canvas.width, canvas.height);
  snake.x += snake.dx;
  snake.y += snake.dy;

  lastDx = snake.dx;
  lastDy = snake.dy;
  // зе енд
  if (snake.x < 0) {
    snake.x = canvas.width - grid;
  }
  else if (snake.x >= canvas.width) {
    snake.x = 0;
  }
  if (snake.y < 0) {
    snake.y = canvas.height - grid;
  }
  else if (snake.y >= canvas.height) {
    snake.y = 0;
  }
  snake.cells.unshift({ x: snake.x, y: snake.y });
  if (snake.cells.length > snake.maxCells) {
    snake.cells.pop();
  }
  // Рисуем красное яблоко
  context.fillStyle = 'red';
  context.fillRect(apple.x, apple.y, grid - 1, grid - 1);
  context.fillStyle = 'green';
  // Обрабатываем каждый элемент змейки
  snake.cells.forEach(function (cell, index) {
    var t = index / Math.max(1, snake.cells.length - 1); // 0 у головы → 1 у хвоста
    var green = Math.round(255 * (1 - t * 0.75));         // 255 → ~64
  context.fillStyle = 'rgb(0, ' + green + ', 0)';
    context.fillRect(cell.x, cell.y, grid - 1, grid - 1);
    //Змея побаловалась яблочком
    if (cell.x === apple.x && cell.y === apple.y) {
      snake.maxCells++;
      score++;
      scoreLabel.textContent = 'score: ' + score;
      apple.x = getRandomInt(0, 25) * grid;
      apple.y = getRandomInt(0, 25) * grid;
    }
    //столкновение с собой
    for (var i = index + 1; i < snake.cells.length; i++) {
      if (cell.x === snake.cells[i].x && cell.y === snake.cells[i].y) {
        snake.x = 160;
        snake.y = 160;
        snake.cells = [];
        snake.maxCells = 4;
        snake.dx = grid;
        snake.dy = 0;
        scoreRest();
        // Ставим яблочко в случайное место
        apple.x = getRandomInt(0, 25) * grid;
        apple.y = getRandomInt(0, 25) * grid;
      }
    }
  });
}
document.addEventListener('keydown', function (e) {
  if(paused === false){
    if (e.which === 37 && lastDx === 0) {
      snake.dx = -grid;
      snake.dy = 0;
    }
    else if (e.which === 38 && lastDy === 0) {
      snake.dy = -grid;
      snake.dx = 0;
    }
    else if (e.which === 39 && lastDx === 0) {
      snake.dx = grid;
      snake.dy = 0;
    }
    else if (e.which === 40 && lastDy === 0) {
      snake.dy = grid;
      snake.dx = 0;
    }
  }
  if (e.which === 32){
    paused = !paused;
    pauseLabel.textContent = paused ? 'pause' : 'play';
    e.preventDefault();
    return;
  }
});
requestAnimationFrame(loop);

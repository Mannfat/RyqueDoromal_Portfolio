'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const GRID_SIZE = 12;
const INITIAL_SNAKE = [[5, 6], [4, 6], [3, 6]];
const INITIAL_FOOD = [8, 6];
const DIRECTIONS = {
  ArrowUp: [0, -1],
  w: [0, -1],
  ArrowDown: [0, 1],
  s: [0, 1],
  ArrowLeft: [-1, 0],
  a: [-1, 0],
  ArrowRight: [1, 0],
  d: [1, 0],
};

function randomFood(snake) {
  const emptyCells = [];

  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      if (!snake.some(([snakeX, snakeY]) => snakeX === x && snakeY === y)) {
        emptyCells.push([x, y]);
      }
    }
  }

  return emptyCells.length ? emptyCells[Math.floor(Math.random() * emptyCells.length)] : null;
}

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState(INITIAL_FOOD);
  const [status, setStatus] = useState('ready');
  const [score, setScore] = useState(0);
  const snakeRef = useRef(snake);
  const foodRef = useRef(food);
  const currentDirection = useRef([1, 0]);
  const nextDirection = useRef([1, 0]);

  const setDirection = useCallback((direction) => {
    const [currentX, currentY] = currentDirection.current;
    if (direction[0] === -currentX && direction[1] === -currentY) return;
    nextDirection.current = direction;
  }, []);

  function startGame() {
    const initialSnake = INITIAL_SNAKE.map(([x, y]) => [x, y]);
    snakeRef.current = initialSnake;
    foodRef.current = INITIAL_FOOD;
    currentDirection.current = [1, 0];
    nextDirection.current = [1, 0];
    setSnake(initialSnake);
    setFood(INITIAL_FOOD);
    setScore(0);
    setStatus('running');
  }

  useEffect(() => {
    if (status !== 'running') return undefined;

    const handleKeyDown = (event) => {
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) return;
      const direction = DIRECTIONS[event.key] || DIRECTIONS[event.key.toLowerCase()];
      if (!direction) return;
      event.preventDefault();
      setDirection(direction);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setDirection, status]);

  useEffect(() => {
    if (status !== 'running') return undefined;

    const timer = window.setInterval(() => {
      const [dx, dy] = nextDirection.current;
      const currentSnake = snakeRef.current;
      const [headX, headY] = currentSnake[0];
      const nextHead = [headX + dx, headY + dy];
      const [foodX, foodY] = foodRef.current || [];
      const isEating = nextHead[0] === foodX && nextHead[1] === foodY;
      const bodyToCheck = isEating ? currentSnake : currentSnake.slice(0, -1);
      const hitsWall = nextHead[0] < 0 || nextHead[0] >= GRID_SIZE || nextHead[1] < 0 || nextHead[1] >= GRID_SIZE;
      const hitsSnake = bodyToCheck.some(([x, y]) => x === nextHead[0] && y === nextHead[1]);

      if (hitsWall || hitsSnake) {
        setStatus('over');
        return;
      }

      currentDirection.current = [dx, dy];
      const nextSnake = isEating ? [nextHead, ...currentSnake] : [nextHead, ...currentSnake.slice(0, -1)];
      snakeRef.current = nextSnake;
      setSnake(nextSnake);

      if (isEating) {
        setScore((currentScore) => currentScore + 1);
        const nextFood = randomFood(nextSnake);
        foodRef.current = nextFood;
        setFood(nextFood);
        if (!nextFood) setStatus('won');
      }
    }, 170);

    return () => window.clearInterval(timer);
  }, [status]);

  const snakeCells = new Set(snake.map(([x, y]) => `${x},${y}`));
  const [headX, headY] = snake[0];
  const statusMessage = {
    ready: 'Collect the green dot and avoid the walls.',
    running: 'Use arrow keys or WASD to move.',
    over: 'Game over. Give it another try!',
    won: 'You cleared the board. Nice work!',
  }[status];

  return (
    <article className="snake-card">
      <div className="snake-heading">
        <div>
          <p className="snake-kicker">Quick break</p>
          <h3>Snake</h3>
        </div>
        <span className="snake-score">Score {score}</span>
      </div>
      <p className="snake-message" aria-live="polite">{statusMessage}</p>
      <div className="snake-board" role="img" aria-label={`Snake game. Score: ${score}. ${statusMessage}`}>
        {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => {
          const x = index % GRID_SIZE;
          const y = Math.floor(index / GRID_SIZE);
          const isHead = x === headX && y === headY;
          const isSnake = snakeCells.has(`${x},${y}`);
          const isFood = food && x === food[0] && y === food[1];
          const className = `snake-cell${isHead ? ' head' : isSnake ? ' body' : ''}${isFood ? ' food' : ''}`;
          return <span key={index} className={className} aria-hidden="true" />;
        })}
      </div>
      <div className="snake-actions">
        <button type="button" className="snake-action" onClick={startGame}>
          {status === 'ready' ? 'Start game' : status === 'running' ? 'Restart' : 'Play again'}
        </button>
        <div className="snake-pad" role="group" aria-label="Touch controls">
          <span />
          <button type="button" onClick={() => setDirection([0, -1])} disabled={status !== 'running'} aria-label="Move up">↑</button>
          <span />
          <button type="button" onClick={() => setDirection([-1, 0])} disabled={status !== 'running'} aria-label="Move left">←</button>
          <button type="button" onClick={() => setDirection([0, 1])} disabled={status !== 'running'} aria-label="Move down">↓</button>
          <button type="button" onClick={() => setDirection([1, 0])} disabled={status !== 'running'} aria-label="Move right">→</button>
        </div>
      </div>
    </article>
  );
}

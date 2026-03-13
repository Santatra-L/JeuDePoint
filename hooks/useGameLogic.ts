import { useState, useCallback } from 'react';
import { GRID_SIZE, PLAYER_1, PLAYER_2, DIRS_8 }  from '@/utils/game';

type Board = (number | null)[][];
type CapturedBy = (number | null)[][];

export type CaptureEvent = { player: number; count: number; id: number } | null;

export type Line = {
  id: string;
  r1: number; c1: number;
  r2: number; c2: number;
  player: number;
};

function makeGrid(): (null)[][] {
  return Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(null));
}

export function useGameLogic() {
  const [board, setBoard] = useState<Board>(makeGrid);
  const [capturedBy, setCapturedBy] = useState<CapturedBy>(makeGrid);
  const [lines, setLines] = useState<Line[]>([]);
  const [currentPlayer, setCurrentPlayer] = useState(PLAYER_1);
  const [scores, setScores] = useState({ [PLAYER_1]: 0, [PLAYER_2]: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [lastCapture, setLastCapture] = useState<CaptureEvent>(null);

  const canPlace = useCallback(
    (r: number, c: number) => board[r][c] === null && capturedBy[r][c] === null && !gameOver,
    [board, capturedBy, gameOver],
  );

  const handlePointPress = useCallback(
    (r: number, c: number) => {
      if (!canPlace(r, c)) return;

      const newBoard = board.map(row => [...row]);
      newBoard[r][c] = currentPlayer;
      const newCapturedBy = capturedBy.map(row => [...row]);
      let pointsCaptured = 0;
      const newLines: Line[] = [];

      const isWall = (row: number, col: number) =>
        newBoard[row][col] === currentPlayer || newCapturedBy[row][col] === currentPlayer;

      // BFS flood fill depuis les bords pour trouver les cases "libres"
      const escapes = Array(GRID_SIZE).fill(false).map(() => Array(GRID_SIZE).fill(false));
      const queue: { r: number; c: number }[] = [];
      for (let i = 0; i < GRID_SIZE; i++) {
        for (let j = 0; j < GRID_SIZE; j++) {
          if (i === 0 || i === GRID_SIZE - 1 || j === 0 || j === GRID_SIZE - 1) {
            if (!isWall(i, j)) { escapes[i][j] = true; queue.push({ r: i, c: j }); }
          }
        }
      }
      let head = 0;
      while (head < queue.length) {
        const { r: cr, c: cc } = queue[head++];
        for (const [dr, dc] of DIRS_8) {
          const nr = cr + dr, nc = cc + dc;
          if (nr >= 0 && nr < GRID_SIZE && nc >= 0 && nc < GRID_SIZE) {
            if (!escapes[nr][nc] && !isWall(nr, nc)) {
              escapes[nr][nc] = true;
              queue.push({ r: nr, c: nc });
            }
          }
        }
      }

      // Identifier les régions encerclées
      const regionVisited = Array(GRID_SIZE).fill(false).map(() => Array(GRID_SIZE).fill(false));
      for (let i = 0; i < GRID_SIZE; i++) {
        for (let j = 0; j < GRID_SIZE; j++) {
          if (!escapes[i][j] && !isWall(i, j) && !regionVisited[i][j]) {
            const region: { r: number; c: number }[] = [];
            let hasOpponent = false;
            let opponentCount = 0;
            const rq = [{ r: i, c: j }];
            regionVisited[i][j] = true;
            let rHead = 0;
            while (rHead < rq.length) {
              const curr = rq[rHead++];
              region.push(curr);
              if (newBoard[curr.r][curr.c] === (1 - currentPlayer) && newCapturedBy[curr.r][curr.c] === null) {
                hasOpponent = true; opponentCount++;
              }
              for (const [dr, dc] of DIRS_8) {
                const nr = curr.r + dr, nc = curr.c + dc;
                if (nr >= 0 && nr < GRID_SIZE && nc >= 0 && nc < GRID_SIZE) {
                  if (!escapes[nr][nc] && !isWall(nr, nc) && !regionVisited[nr][nc]) {
                    regionVisited[nr][nc] = true;
                    rq.push({ r: nr, c: nc });
                  }
                }
              }
            }

            if (hasOpponent) {
              region.forEach(({ r: rr, c: rc }) => {
                if (newCapturedBy[rr][rc] === null) newCapturedBy[rr][rc] = currentPlayer;
              });
              pointsCaptured += opponentCount;

              const componentSet = new Set(region.map(({ r: rr, c: rc }) => `${rr},${rc}`));
              const boundaryPoints = new Set<string>();
              region.forEach(({ r: rr, c: rc }) => {
                for (const [dr, dc] of DIRS_8) {
                  const nr = rr + dr, nc = rc + dc;
                  if (nr >= 0 && nr < GRID_SIZE && nc >= 0 && nc < GRID_SIZE && newBoard[nr][nc] === currentPlayer)
                    boundaryPoints.add(`${nr},${nc}`);
                }
              });

              const boundaryArray = Array.from(boundaryPoints).map(s => {
                const [br, bc] = s.split(',').map(Number);
                return { r: br, c: bc };
              });

              boundaryArray.forEach(({ r: br, c: bc }) => {
                if (boundaryPoints.has(`${br},${bc + 1}`)) {
                  const aboveInComp = componentSet.has(`${br - 1},${bc}`) || componentSet.has(`${br - 1},${bc + 1}`);
                  const belowInComp = componentSet.has(`${br + 1},${bc}`) || componentSet.has(`${br + 1},${bc + 1}`);
                  if (!(aboveInComp && belowInComp)) {
                    newLines.push({ id: `${br}-${bc}-H-${Math.random()}`, r1: br, c1: bc, r2: br, c2: bc + 1, player: currentPlayer });
                  }
                }
                if (boundaryPoints.has(`${br + 1},${bc}`)) {
                  const leftInComp = componentSet.has(`${br},${bc - 1}`) || componentSet.has(`${br + 1},${bc - 1}`);
                  const rightInComp = componentSet.has(`${br},${bc + 1}`) || componentSet.has(`${br + 1},${bc + 1}`);
                  if (!(leftInComp && rightInComp)) {
                    newLines.push({ id: `${br}-${bc}-V-${Math.random()}`, r1: br, c1: bc, r2: br + 1, c2: bc, player: currentPlayer });
                  }
                }
              });
            }
          }
        }
      }

      setBoard(newBoard);
      setCapturedBy(newCapturedBy);
      if (newLines.length > 0) setLines(prev => [...prev, ...newLines]);
      if (pointsCaptured > 0) {
        setScores(prev => ({ ...prev, [currentPlayer]: prev[currentPlayer] + pointsCaptured }));
        setLastCapture({ player: currentPlayer, count: pointsCaptured, id: Date.now() });
      } else {
        setLastCapture(null);
      }

      let isFull = true;
      outer: for (let i = 0; i < GRID_SIZE; i++)
        for (let j = 0; j < GRID_SIZE; j++)
          if (newBoard[i][j] === null && newCapturedBy[i][j] === null) { isFull = false; break outer; }

      if (isFull) setGameOver(true);
      else setCurrentPlayer(1 - currentPlayer);
    },
    [board, capturedBy, currentPlayer, canPlace, gameOver],
  );

  const resetGame = useCallback(() => {
    setBoard(makeGrid());
    setCapturedBy(makeGrid());
    setLines([]);
    setScores({ [PLAYER_1]: 0, [PLAYER_2]: 0 });
    setCurrentPlayer(PLAYER_1);
    setGameOver(false);
    setLastCapture(null);
  }, []);

  const winner = !gameOver
    ? null
    : scores[PLAYER_1] > scores[PLAYER_2] ? PLAYER_1
    : scores[PLAYER_2] > scores[PLAYER_1] ? PLAYER_2
    : -1; // nul

  return {
    board,
    capturedBy,
    lines,
    currentPlayer,
    scores,
    gameOver,
    lastCapture,
    winner,
    canPlace,
    handlePointPress,
    resetGame,
  };
}

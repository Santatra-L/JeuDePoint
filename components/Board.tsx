import React from 'react';
import { View, TouchableWithoutFeedback, StyleSheet } from 'react-native';
import Svg, { Line, Rect, Circle } from 'react-native-svg';
import { GRID_SIZE, CELL_SIZE, BOARD_SIZE, PLAYER_1, COLORS }  from '@/utils/game';
import type { Line as CaptureLine } from '../hooks/useGameLogic';

type Board = (number | null)[][];

interface BoardProps {
  board: Board;
  capturedBy: Board;
  lines: CaptureLine[];
  onPress: (r: number, c: number) => void;
  canPlace: (r: number, c: number) => boolean;
}

export default function Board({ board, capturedBy, lines, onPress, canPlace }: BoardProps) {
  return (
    <View style={styles.wrapper}>
      <Svg width={BOARD_SIZE} height={BOARD_SIZE}>
        {/* Grille */}
        {Array.from({ length: GRID_SIZE }).map((_, i) => (
          <React.Fragment key={`g-${i}`}>
            <Line
              x1={CELL_SIZE / 2} y1={i * CELL_SIZE + CELL_SIZE / 2}
              x2={BOARD_SIZE - CELL_SIZE / 2} y2={i * CELL_SIZE + CELL_SIZE / 2}
              stroke={COLORS.gridLine} strokeWidth={0.75}
            />
            <Line
              x1={i * CELL_SIZE + CELL_SIZE / 2} y1={CELL_SIZE / 2}
              x2={i * CELL_SIZE + CELL_SIZE / 2} y2={BOARD_SIZE - CELL_SIZE / 2}
              stroke={COLORS.gridLine} strokeWidth={0.75}
            />
          </React.Fragment>
        ))}

        {/* Bordure plateau */}
        <Rect
          x={CELL_SIZE / 2} y={CELL_SIZE / 2}
          width={BOARD_SIZE - CELL_SIZE} height={BOARD_SIZE - CELL_SIZE}
          fill="none" stroke={COLORS.border} strokeWidth={1}
        />

        {/* Zones capturées */}
        {capturedBy.map((row, r) =>
          row.map((owner, c) =>
            owner !== null ? (
              <Rect
                key={`cap-${r}-${c}`}
                x={c * CELL_SIZE + 1} y={r * CELL_SIZE + 1}
                width={CELL_SIZE - 2} height={CELL_SIZE - 2}
                fill={owner === PLAYER_1 ? COLORS.p1Capture : COLORS.p2Capture}
              />
            ) : null
          )
        )}

        {/* Lignes de capture */}
        {lines.map(line => (
          <Line
            key={line.id}
            x1={line.c1 * CELL_SIZE + CELL_SIZE / 2}
            y1={line.r1 * CELL_SIZE + CELL_SIZE / 2}
            x2={line.c2 * CELL_SIZE + CELL_SIZE / 2}
            y2={line.r2 * CELL_SIZE + CELL_SIZE / 2}
            stroke={line.player === PLAYER_1 ? COLORS.p1Line : COLORS.p2Line}
            strokeWidth={1.5}
            strokeLinecap="round"
          />
        ))}

        {/* Points posés */}
        {board.map((row, r) =>
          row.map((val, c) => {
            if (val === null) return null;
            const cx = c * CELL_SIZE + CELL_SIZE / 2;
            const cy = r * CELL_SIZE + CELL_SIZE / 2;
            return (
              <Circle
                key={`pt-${r}-${c}`}
                cx={cx} cy={cy}
                r={CELL_SIZE / 3.5}
                fill={val === PLAYER_1 ? COLORS.p1 : COLORS.p2}
              />
            );
          })
        )}
      </Svg>

      {/* Zones tactiles superposées */}
      <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
        {Array.from({ length: GRID_SIZE }).map((_, r) =>
          Array.from({ length: GRID_SIZE }).map((__, c) => (
            <TouchableWithoutFeedback
              key={`hit-${r}-${c}`}
              onPress={() => canPlace(r, c) && onPress(r, c)}
            >
              <View
                style={{
                  position: 'absolute',
                  left: c * CELL_SIZE,
                  top: r * CELL_SIZE,
                  width: CELL_SIZE,
                  height: CELL_SIZE,
                }}
              />
            </TouchableWithoutFeedback>
          ))
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: BOARD_SIZE,
    height: BOARD_SIZE,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
});

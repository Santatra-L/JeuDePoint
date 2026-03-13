import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PLAYER_1, COLORS, PLAYER_2 }  from '@/utils/game';
import type { CaptureEvent } from '../hooks/useGameLogic';

interface StatusBarProps {
  currentPlayer: number;
  gameOver: boolean;
  winner: number | null;  // PLAYER_1, PLAYER_2, -1 (nul), ou null si en cours
  scores: Record<number, number>;
  lastCapture: CaptureEvent;
}

export default function StatusBar({ currentPlayer, gameOver, winner, scores, lastCapture }: StatusBarProps) {
  if (gameOver) {
    const msg =
      winner === -1
        ? 'Match nul'
        : winner === PLAYER_1
        ? 'Noir remporte la partie'
        : 'Rouge remporte la partie';
    return (
      <View style={styles.container}>
        <Text style={styles.gameOver}>{msg}</Text>
        <Text style={styles.finalScore}>{scores[PLAYER_1]} — {scores[PLAYER_2]}</Text>
      </View>
    );
  }

  if (lastCapture) {
    const color = lastCapture.player === PLAYER_1 ? COLORS.p1 : COLORS.p2;
    return (
      <View style={styles.container}>
        <Text style={[styles.capture, { color }]}>
          +{lastCapture.count} point{lastCapture.count > 1 ? 's' : ''} capturé{lastCapture.count > 1 ? 's' : ''}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.turn}>
        Tour de{' '}
        <Text style={{ color: currentPlayer === PLAYER_1 ? COLORS.p1 : COLORS.p2 }}>
          {currentPlayer === PLAYER_1 ? 'Noir' : 'Rouge'}
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  turn: {
    fontSize: 13,
    color: COLORS.textMuted,
  },
  capture: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  gameOver: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },
  finalScore: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 2,
  },
});

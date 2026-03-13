import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { PLAYER_1, PLAYER_2, COLORS }  from '@/utils/game';

interface ScoreBarProps {
  scores: Record<number, number>;
  currentPlayer: number;
  gameOver: boolean;
  onReset: () => void;
}

export default function ScoreBar({ scores, currentPlayer, gameOver, onReset }: ScoreBarProps) {
  return (
    <View style={styles.container}>
      {/* Joueur 1 */}
      <View style={[styles.playerBlock, currentPlayer === PLAYER_1 && !gameOver && styles.active]}>
        <View style={[styles.dot, { backgroundColor: COLORS.p1 }]} />
        <Text style={styles.label}>Noir</Text>
        <Text style={styles.score}>{scores[PLAYER_1]}</Text>
      </View>

      {/* Centre */}
      <TouchableOpacity style={styles.resetBtn} onPress={onReset}>
        <Text style={styles.resetText}>Rejouer</Text>
      </TouchableOpacity>

      {/* Joueur 2 */}
      <View style={[styles.playerBlock, currentPlayer === PLAYER_2 && !gameOver && styles.active]}>
        <View style={[styles.dot, { backgroundColor: COLORS.p2 }]} />
        <Text style={styles.label}>Rouge</Text>
        <Text style={styles.score}>{scores[PLAYER_2]}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  playerBlock: {
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    opacity: 0.4,
    minWidth: 70,
  },
  active: {
    opacity: 1,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  label: {
    fontSize: 11,
    letterSpacing: 1,
    color: COLORS.textMuted,
    textTransform: 'uppercase',
  },
  score: {
    fontSize: 32,
    fontWeight: '300',
    color: COLORS.text,
  },
  resetBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 4,
  },
  resetText: {
    fontSize: 12,
    color: COLORS.textMuted,
    letterSpacing: 0.5,
  },
});

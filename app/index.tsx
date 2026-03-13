import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useGameLogic } from '../hooks/useGameLogic';
import Board from '../components/Board';
import ScoreBar from '../components/ScoreBar';
import StatusBar from '../components/StatusBar';
import { COLORS } from '@/utils/game';


export default function GameScreen() {
  const {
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
  } = useGameLogic();

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      {/* Scores */}
      <ScoreBar
        scores={scores}
        currentPlayer={currentPlayer}
        gameOver={gameOver}
        onReset={resetGame}
      />

      {/* Statut du tour */}
      <StatusBar
        currentPlayer={currentPlayer}
        gameOver={gameOver}
        winner={winner}
        scores={scores}
        lastCapture={lastCapture}
      />

      {/* Plateau scrollable si petit écran */}
      <ScrollView
        contentContainerStyle={styles.boardContainer}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        <ScrollView
          contentContainerStyle={styles.boardContainer}
          showsVerticalScrollIndicator={false}
        >
          <Board
            board={board}
            capturedBy={capturedBy}
            lines={lines}
            onPress={handlePointPress}
            canPlace={canPlace}
          />
        </ScrollView>
      </ScrollView>

      {/* Règles */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Encerclez les points adverses · Les diagonales sont autorisées
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  boardContainer: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  footer: {
    paddingVertical: 12,
    alignItems: 'center',
    borderTopWidth: 1,
    borderColor: COLORS.border,
  },
  footerText: {
    fontSize: 11,
    color: COLORS.textMuted,
    letterSpacing: 0.3,
  },
});

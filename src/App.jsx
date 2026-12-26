/*
 * Componente principal do jogo da velha.
 *
 * Mantém o estado do tabuleiro, do jogador atual, do vencedor e do empate.
 * Processa os cliques nas casas, impede jogadas inválidas, verifica vitória
 * em linhas, colunas e diagonais e permite reiniciar a partida.
 */

/* eslint-disable no-useless-assignment */
import Board from "./components/Board";
import CurrentPlayer from "./components/CurrentPlayer";
import { useState } from "react";
import GameStatus from "./components/GameStatus";
import RestartButton from "./components/RestartButton";

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [winner, setWinner] = useState(false);
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [isDraw, setIsDraw] = useState(false);

  /* verificações se ganhou */
  function checkLines(board) {
    for (let i = 0; i < 3; i++) {
      let equal = true;
      let first = board[i * 3];
      if (first === null) {
        equal = false;
        continue;
      }
      for (let j = i * 3; j < i * 3 + 3; j++) {
        if (board[j] !== first)
          equal = false;
      }
      if (equal) return true;
    }
    return false;
  }
  function checkColumns(board) {
    for (let i = 0; i < 3; i++) {
      let equal = true;
      let first = board[i];
      if (first === null) {
        equal = false;
        continue;
      }
      for (let j = i; j < 9; j += 3) {
        if (board[j] !== first)
          equal = false
      }
      if (equal) return true;
    }
    return false;
  }
  function checkMain(board) {
    let first = board[0];
    if (first === null)
      return false;
    for (let i = 0; i < 9; i += 4) {
      if (board[i] !== first)
        return false;
    }
    return true;
  }
  function checkSecond(board) {
    let first = board[2];
    if (first === null)
      return false;
    for (let i = 2; i < 7; i += 2) {
      if (board[i] !== first)
        return false;
    }
    return true;
  }
  function checkDiagonal(board) {
    return checkMain(board) || checkSecond(board);
  }

  function checkWinner(board) {
    if (checkLines(board) || checkColumns(board) || checkDiagonal(board))
      return currentPlayer;
    return false;
  }

  function handleSquareClick(index) {
    if (winner || isDraw)
      return;
    // caso a casa já tenha sido preenchida
    if (board[index] !== null) {
      window.alert("Tente outra casa");
      return;
    }

    // atualiza tabuleiro com a jogada feita
    const newBoard = board.map((value, i) => {
      if (i === index)
        return currentPlayer;
      return value;
    })

    setBoard(newBoard);
    const result = checkWinner(newBoard);
    if (result) {
      setWinner(result);
      return;
    }
    // se o tabuleiro estiver cheio, mas ninguém ganhou
    if (newBoard.every(e => e === "X" || e === "O")) {
      setIsDraw(true);
      return;
    }
    // trocando de jogador depois de cada jogada
    setCurrentPlayer(currentPlayer === "X" ? "O" : "X")
  }

  function restartGame() {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
    setWinner(false);
    setIsDraw(false);
  }

  return (
    <main className={`min-h-screen w-full px-4 flex flex-col gap-8 items-center justify-center transition-colors duration-700
      ${currentPlayer === "X"
        ? "bg-player-x-bg"
        : "bg-player-o-bg"
      }
    `}>
      {winner || isDraw ? (
        <GameStatus winner={winner} isDraw={isDraw} />
      ) : (
        <CurrentPlayer player={currentPlayer} />
      )}

      <Board board={board} onSquareClick={handleSquareClick} />

      {(winner || isDraw) && (
        <RestartButton onRestart={restartGame} winner={winner} />
      )}
    </main>
  );
}

export default App;

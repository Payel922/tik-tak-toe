import { useState } from "react";

function Square({ value, onSquareClick }) {
  return (
    <button
      className={`h-20 w-20 m-1 flex items-center justify-center text-3xl font-bold rounded-xl shadow-md border 
      ${
        value === "X"
          ? "bg-blue-200 text-blue-700 border-blue-400"
          : value === "O"
          ? "bg-pink-200 text-pink-700 border-pink-400"
          : "bg-white hover:bg-gray-100 border-gray-300"
      }`}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}

export default function Board() {
  const [square, setSquare] = useState(Array(9).fill(null));
  const [isxNext, setxNext] = useState(true);
  let winner = calculateWinner(square);
  let status;
  if (winner) {
    status = `winner is ${winner}`;
  } else {
    status = "next player is " + (isxNext ? "x" : "0");
  }
  function handleClick(i) {
    const nextSquare = square.slice();
    if (square[i] || calculateWinner(square)) {
      return;
    }
    if (isxNext) {
      nextSquare[i] = "X";
    } else {
      nextSquare[i] = "O";
    }
    setSquare(nextSquare);
    setxNext(!isxNext);
  }
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100">
      <div>{status}</div>
      <h1 className="text-4xl font-extrabold text-gray-800 mb-6 drop-shadow-md">
        Tic Tac Toe
      </h1>
      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <div className="flex">
          <Square value={square[0]} onSquareClick={() => handleClick(0)} />
          <Square value={square[1]} onSquareClick={() => handleClick(1)} />
          <Square value={square[2]} onSquareClick={() => handleClick(2)} />
        </div>
        <div className="flex">
          <Square value={square[3]} onSquareClick={() => handleClick(3)} />
          <Square value={square[4]} onSquareClick={() => handleClick(4)} />
          <Square value={square[5]} onSquareClick={() => handleClick(5)} />
        </div>
        <div className="flex">
          <Square value={square[6]} onSquareClick={() => handleClick(6)} />
          <Square value={square[7]} onSquareClick={() => handleClick(7)} />
          <Square value={square[8]} onSquareClick={() => handleClick(8)} />
        </div>
      </div>
    </div>
  );
}

// export default function Game({ isxNext, square, onPlay }) {
// const [history, setHistory] = useState([Array(9).fill(null)]);
// const [isxNext, setxNext] = useState(true);
// const currentSquare = history[history.length - 1];
// function handleplay(nextSquare) {}
// return (
//   <div>
//     <div>
//       <Board isxNext={isxNext} square={currentSquare} onPlay={handleplay} />
//     </div>
//     <div>
//       <ol>{/* tbd */}</ol>
//     </div>
//   </div>
// );
// }
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

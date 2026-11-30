import Square from './Square.jsx';

export default function Board({
  board,
  selectedSquare,
  validMoves,
  onSquareClick,
}) {
  return (
    <div className="board" data-testid="chess-board">
      {board.map((piece, index) => (
        <Square
          key={index}
          index={index}
          piece={piece}
          isSelected={selectedSquare === index}
          isValidMove={validMoves.includes(index)}
          onClick={() => onSquareClick(index)}
        />
      ))}
    </div>
  );
}

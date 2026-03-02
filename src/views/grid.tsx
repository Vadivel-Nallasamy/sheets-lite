import Cell from "./cell";
const rows = Array.from({ length: 100 }, (_, i) => i + 1);
const columns = Array.from({ length: 26 }, (_, i) =>
  String.fromCharCode(65 + i),
);
const Grid = () => {
  return (
    <div className='h-screen overflow-auto'>
      <div
        className='grid   '
        style={{ gridTemplateColumns: "repeat(26, minmax(100px, 1fr))" }}
      >
        {rows.map((row: number) =>
          columns.map((col: string) => {
            return (
              <Cell
                key={`${col}${row}`}
                name={`${col}${row}`}
                id={`${col}${row}`}
              />
            );
          }),
        )}
      </div>
    </div>
  );
};
export default Grid;

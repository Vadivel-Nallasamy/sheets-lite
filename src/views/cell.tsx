const Cell = ({ ...props }) => {
  return (
    <label className='col-span-1 min-h-2.5 min-w-7' htmlFor={props.id}>
      <input
        {...props}
        className='cursor-cell border border-black w-full h-full focus:outline-green-600'
      />
    </label>
  );
};
export default Cell;

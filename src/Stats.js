export const Stats = ({ items }) => {
  const numItems = items.length;
  if (!numItems)
    return (
      <p className="stats">
        <em>Start adding some items to your packing</em>
      </p>
    );
  const numPacked = items.filter((items) => items.packed).length;
  const percentage = Math.round((numPacked / numItems) * 100);
  return (
    <>
      <footer className="stats">
        <em>
          {percentage === 100
            ? "you got everything! Ready to go"
            : `👍 You Have ${numItems} items on your list, and already packed ${numPacked} (${percentage}%)`}
        </em>
      </footer>
    </>
  );
};

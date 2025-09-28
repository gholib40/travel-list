export const Item = ({ items, onDeleteItem, onToggle }) => {
  const { id, description, quantity, packed } = items;
  console.log(packed);
  return (
    <>
      <li key={id}>
        <input type="checkbox" value={packed} onChange={() => onToggle(id)} />
        <span style={packed ? { textDecoration: "line-through" } : {}}>
          {quantity} {description}
        </span>
        <button onClick={() => onDeleteItem(id)}>✖️</button>
      </li>
    </>
  );
};

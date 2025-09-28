import { useState } from "react";
import { Item } from "./Item";

export const PackingList = ({
  item,
  onDeleteItem,
  onToggle,
  onHandleClear,
}) => {
  const [sortBy, setSortBy] = useState("packed");
  let sortItem;

  if (sortBy === "input") sortItem = item;
  if (sortBy === "description")
    sortItem = item
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));
  if (sortBy === "packed")
    sortItem = item.slice().sort((a, b) => Number(a.packed) - Number(b.packed));

  return (
    <>
      <div className="list">
        <ul>
          {sortItem.map((items) => {
            return (
              <div key={items.id}>
                <Item
                  items={items}
                  onDeleteItem={onDeleteItem}
                  onToggle={onToggle}
                />
                ;
              </div>
            );
          })}
        </ul>
        <div className="actions">
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="input">Sort by input order</option>
            <option value="description">Sort by description</option>
            <option value="packed">Sort by packed</option>
          </select>
          <button onClick={() => onHandleClear()}>cleare list</button>
        </div>
      </div>
    </>
  );
};

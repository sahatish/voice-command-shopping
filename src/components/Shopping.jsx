import React from "react";
import ItemCard from "./ItemCard";

export default function Shopping({ items }) {
  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4">Shopping List</h2>

      {items.length === 0 ? (
        <p className="text-gray-500">Your shopping list is empty.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item, index) => (
            <ItemCard key={index} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

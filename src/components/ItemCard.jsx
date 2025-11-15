import React from "react";

export default function ItemCard({ item }) {
  return (
    <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-xl shadow">
      <h3 className="font-semibold text-lg">{item.name}</h3>
      <p className="text-gray-600 dark:text-gray-300">Qty: {item.qty}</p>
    </div>
  );
}

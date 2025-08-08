import React from "react";

export const ButtonOrder = ({ text, onClick }) => {
  return (
    <button onClick={onClick} className="bg-red text-rose-50 py-3 px-4 rounded-full w-full cursor-pointer hover:bg-red/90 transition-colors duration-200">
      {text}
    </button>
  );
};

import React, { useState } from "react";

export const ProductCard = ({image, name, category, price}) => {
  const [quantity, setQuantity] = useState(0);

  const addQuantity = () => {
    setQuantity(quantity + 1);
  };

  const subQuantity = () => {
    setQuantity(quantity - 1);
  };

  return (
    <div className="relative">
      <picture>
        <source media="(min-width: 768px)" srcSet={image.tablet}/>
        <source media="(min-width: 1440px)" srcSet={image.desktop}/>
        <img
          src={image.mobile}
          alt="Waffle with Berries"
          className="w-full rounded-lg mb-[38px]"
        />
      </picture>
      {quantity > 0 ? (
        <div className="bg-red flex justify-between items-center rounded-full p-3 w-40 absolute top-[190px] inset-x-0 mx-auto cursor-pointer px-5">
          <img
            className="border border-rose-50 rounded-full p-1 size-[19px] hover:border-rose-300 transition-colors duration-200"
            src="/assets/images/icon-decrement-quantity.svg"
            alt="Decrement Quantity"
            onClick={subQuantity}
          />
          <span className="text-rose-50">{quantity}</span>
          <img
            className="border border-rose-50 rounded-full p-1 size-[19px] hover:border-rose-300 transition-colors duration-200"
            src="/assets/images/icon-increment-quantity.svg"
            alt="Increment Quantity"
            onClick={addQuantity}
          />
        </div>
      ) : (
        <button
          className="bg-rose-50 border border-rose-300 rounded-full flex justify-center items-center gap-2 p-3 w-40 absolute top-[190px] right-0 left-0 mx-auto cursor-pointer border-1.5 hover:border-red transition-colors duration-300"
          onClick={addQuantity}
        >
          <img src="./assets/images/icon-add-to-cart.svg" alt="Add to Cart" />
          <span>Add to Cart</span>
        </button>
      )}

      <p className="text-rose-500 text-sm">{category}</p>
      <h2 className="font-bold">{name}</h2>
      <p className="text-red font-semibold">${Number(price).toFixed(2)}</p>
    </div>
  );
};

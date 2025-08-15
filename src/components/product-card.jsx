import React, { useState } from "react";
import { useCartStore } from "../store/cart.store";

export const ProductCard = ({ image, name, category, price }) => {
  // const [quantity, setQuantity] = useState(0);
  let quantity = 0;
  const { addItemToCart, updateCartQuantity, removeItemFromCart, cart }  = useCartStore();

  const itemInCart = cart.filter((item) => item.name === name)

  if(itemInCart.length > 0){
    quantity = itemInCart[0].quantity
  }

  const addQuantity = () => {
    let newQuantity = quantity + 1
    quantity = newQuantity;

    if(quantity === 1){
      addItemToCart({
        image,
        name, 
        price,
        quantity: newQuantity,
      })
      return;
    }

    updateCartQuantity({
      image,
      name,
      price,
      quantity: newQuantity,
    })
   
  };

  const subQuantity = () => {
    let newQuantity = quantity - 1
    quantity = newQuantity;
    
    if(newQuantity === 0){
      removeItemFromCart(name)
      return;
    }

    updateCartQuantity({
      image,
      name,
      price,
      quantity: newQuantity,
    })
  };

  return (
    <div className="relative">
      <picture>
        <source media="(min-width: 768px)" srcSet={image.tablet} />
        <source media="(min-width: 1440px)" srcSet={image.desktop} />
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
          className="bg-rose-50 border border-rose-300 rounded-full flex justify-center items-center gap-2 p-3 w-40 absolute top-[190px] right-0 left-0 mx-auto cursor-pointer overflow-hidden group"
          onClick={addQuantity}
        >
          <span className="relative flex items-center gap-2">
            <img alt="Add to Cart" src="./assets/images/icon-add-to-cart.svg" />
            <span>Add to Cart</span>
          </span>

          {/* Borde superior */}
          <span className="absolute top-0 left-0 w-0 h-0.5 bg-red transition-all duration-300 group-hover:w-full rounded-t-full"></span>


          {/* Borde inferior */}
          <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-red transition-all duration-300 group-hover:w-full delay-300 rounded-b-full"></span>

        </button>
      )}

      <p className="text-rose-500 text-sm">{category}</p>
      <h2 className="font-bold">{name}</h2>
      <p className="text-red font-semibold">${Number(price).toFixed(2)}</p>
    </div>
  );
};

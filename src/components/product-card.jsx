import React from 'react'

export const ProductCard = () => {
  return (
    <div>
        <img src="./assets/images/image-waffle-mobile.jpg" alt="Waffle with Berries" />
        <button>
            <img src="./assets/images/icon-add-to-cart.svg" alt="Add to Cart" />
            <span>Add to Cart</span>
        </button>
        <p>Wafle</p>
        <h2>Waffle with Berries</h2>
        <p>$6.50</p>
    </div>
  )
}

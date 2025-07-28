import React from 'react'

export const ProductCard = () => {
  return (
    <div className='relative'>
        <img src="./assets/images/image-waffle-mobile.jpg" alt="Waffle with Berries" className='w-full rounded-lg mb-[38px]' />
        {/* <button className='bg-rose-50 border border-rose-300 rounded-full flex justify-center items-center gap-2 p-3 w-40 absolute top-[190px] right-0 left-0 mx-auto cursor-pointer border-1.5 hover:border-red transition-colors duration-300'>
            <img src="./assets/images/icon-add-to-cart.svg" alt="Add to Cart" />
            <span>Add to Cart</span>
        </button> */}
        <div className='bg-red flex justify-between items-center rounded-full p-3 w-40 absolute top-[190px] inset-x-0 mx-auto cursor-pointer px-5'>
            <img className='border border-rose-50 rounded-full p-1 size-[19px]' src="/assets/images/icon-decrement-quantity.svg" alt="Decrement Quantity" />
            <span className='text-rose-50'>1</span>
            <img className='border border-rose-50 rounded-full p-1 size-[19px]' src="/assets/images/icon-increment-quantity.svg" alt="Increment Quantity" />
        </div>

        <p>Wafle</p>
        <h2>Waffle with Berries</h2>
        <p>$6.50</p>
    </div>
  )
}

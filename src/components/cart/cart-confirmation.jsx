import { CartItemConfirmation } from "./cart-item-confirmation";
import { OrderTotal } from "./order-total";
import { ButtonOrder } from "./button-order";
import { useCartStore } from '../../store/cart.store'

export const CartConfirmation = () => {
  const {isClose, toggleIsClose, cart, resetCart} = useCartStore();

  const handleNewOrder = () => {
    toggleIsClose()
    resetCart()
  }
  return (
    <dialog
      hidden={isClose}
      className="bg-black/50 w-full fixed h-screen grid place-items-center"
    >
      <div className="bg-white w-[375px] md:w-[600px] py-10 px-6 rounded-xl">
        <img
          src="./assets/images/icon-order-confirmed.svg"
          alt="Order Confirmation"
        />
        <h2 className="text-[2.5rem] font-bold">Order Confirmed</h2>
        <p className="text-sm text-rose-500">We hope you enjoy your food!</p>
        <div className="bg-rose-50 py-6 px-4">
          {
            cart.map((item) => (
              <CartItemConfirmation key={item.name} {...item} />
            ))
          }
          <OrderTotal />
        </div>
        <ButtonOrder onClick={handleNewOrder} text="Start New Order"/>
      </div>
    </dialog>
  );
};

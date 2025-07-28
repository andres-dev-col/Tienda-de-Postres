import { ProductCard } from "./product-card";
import data from "../../data.json";
import { CartContainer } from "./cart/cart-container";

export const CardsContainer = () => {
  return (
    <div className="grid gap-6">
      {data.map((item) => (
        <ProductCard key={item.name} {...item} />
      ))}
      <CartContainer />
    </div>
  );
};

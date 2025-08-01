import { ProductCard } from "./product-card";
import data from "../../data.json";

export const CardsContainer = () => {
  return (
    <div className="grid md:grid-cols-3 gap-6 w-[335px] md:w-[677px]">
      {data.map((item) => (
        <ProductCard key={item.name} {...item} />
      ))}
    </div>
  );
};

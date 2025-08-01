import { CardsContainer } from "./components/card-container";
import { CartContainer } from "./components/cart/cart-container";

function App() {
  return (
    <main className="flex justify-center py-[20px]">
      <section className="">
        <header>
          <h1 className="text-[2.5rem] font-bold mb-[30px] ">Desserts</h1>
        </header>
        <article className="desktop:flex desktop:gap-5 desktop:items-start">
          <CardsContainer />
          <CartContainer />
        </article>
      </section>
    </main>
  );
}

export default App;

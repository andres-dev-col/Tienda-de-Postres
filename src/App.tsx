import { CardsContainer } from "./components/card-container";
import { CartContainer } from "./components/cart/cart-container";
import { CartConfirmation } from "./components/cart/cart-confirmation";

function App() {
  return (
    <main className="flex justify-center">
      <section className="py-[1rem]">
        <header>
          <h1 className="text-[2.5rem] font-bold mb-[30px] ">Desserts</h1>
        </header>
        <article className="desktop:flex desktop:gap-5 desktop:items-start">
          <CardsContainer />
          <CartContainer />
        </article>
      </section>
      {/* <CartConfirmation /> */}
    </main>
  );
}

export default App;

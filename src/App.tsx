import { CardsContainer } from "./components/card-container";

function App() {

  return (
    <main className="flex justify-center">
      <section className="border border-red-500 w-[335px]">
        <header>
          <h1 className="text-[2.5rem] font-bold mb-[30px] ">Desserts</h1>
        </header>
        <article>
          <CardsContainer />
        </article>
      </section>
    </main>
  )
}

export default App

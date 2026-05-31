import PizzaCard from "./PizzaCard";
import { CartItemType } from "../App";

type Pizza = {
  id: number;
  name: string;
  description: string;
  basePrice: number;
  image: string;
};

type Props = {
  pizzas: Pizza[];
  addToCart: (item: CartItemType) => void;
};

function Menu({ pizzas, addToCart }: Props) {
  return (
    <section className="menu">
      <h2>Pizza Menu</h2>

      {pizzas.map((pizza) => (
        <PizzaCard key={pizza.id} pizza={pizza} addToCart={addToCart} />
      ))}
    </section>
  );
}

export default Menu;
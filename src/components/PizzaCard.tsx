import { CartItemType } from "../App";

type Pizza = {
  id: number;
  name: string;
  description: string;
  basePrice: number;
  image: string;
};

type Props = {
  pizza: Pizza;
  addToCart: (item: CartItemType) => void;
};

function PizzaCard({ pizza, addToCart }: Props) {
  const handleAdd = () => {
    addToCart({
      id: pizza.id,
      name: pizza.name,
      price: pizza.basePrice,
      quantity: 1,
    });
  };

  return (
    <div className="pizza-card">
      <div className="pizza-image">{pizza.image}</div>
      <h3>{pizza.name}</h3>
      <p>{pizza.description}</p>
      <h4>${pizza.basePrice}</h4>
      <button onClick={handleAdd}>Add to Cart</button>
    </div>
  );
}

export default PizzaCard;
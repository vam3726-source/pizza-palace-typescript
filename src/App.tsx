import { useState } from "react";
import "./App.css";
import { pizzas } from "./data/pizzas";

type Size = "Small" | "Medium" | "Large";
type Pizza = typeof pizzas[0];

type CartItem = {
  id: number;
  name: string;
  size: Size;
  toppings: string[];
  sauces: string[];
  price: number;
  quantity: number;
};

const toppingsList = [
  "Extra Cheese",
  "Mushrooms",
  "Jalapenos",
  "Onions",
  "Sweet Corn",
  "Chicken",
  "Pepperoni",
];

const saucesList = [
  "Garlic Sauce",
  "Spicy Mayo",
  "Mayo",
  "BBQ Sauce",
  "Peri Peri Sauce",
  "Tomato Sauce",
];

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedPizza, setSelectedPizza] = useState<Pizza | null>(null);

  const [size, setSize] = useState<Size>("Small");
  const [toppings, setToppings] = useState<string[]>([]);
  const [sauces, setSauces] = useState<string[]>([]);
  const [customQty, setCustomQty] = useState(1);

  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [orderType, setOrderType] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");

  const [orderNumber, setOrderNumber] = useState<number | null>(null);
  const [orderDate, setOrderDate] = useState("");
  const [rating, setRating] = useState("");

  const [receipt, setReceipt] = useState<CartItem[]>([]);
  const [receiptCustomer, setReceiptCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    orderType: "",
    paymentMethod: "",
  });

  const openCustomize = (pizza: Pizza) => {
    setSelectedPizza(pizza);
    setSize("Small");
    setToppings([]);
    setSauces([]);
    setCustomQty(1);
  };

  const toggleTopping = (item: string) => {
    setToppings(
      toppings.includes(item)
        ? toppings.filter((topping) => topping !== item)
        : [...toppings, item]
    );
  };

  const toggleSauce = (item: string) => {
    setSauces(
      sauces.includes(item)
        ? sauces.filter((sauce) => sauce !== item)
        : [...sauces, item]
    );
  };

  const calculateCustomPrice = () => {
    if (!selectedPizza) return 0;

    const sizePrice = size === "Small" ? 0 : size === "Medium" ? 3 : 6;
    const toppingPrice = toppings.length * 1;
    const saucePrice = sauces.length * 0.5;

    return selectedPizza.basePrice + sizePrice + toppingPrice + saucePrice;
  };

  const addToCart = () => {
    if (!selectedPizza) return;

    const item: CartItem = {
      id: Date.now(),
      name: selectedPizza.name,
      size,
      toppings,
      sauces,
      price: calculateCustomPrice(),
      quantity: customQty,
    };

    setCart([...cart, item]);
    setSelectedPizza(null);
    setShowCart(true);
  };

  const increaseQty = (id: number) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (id: number) => {
    setCart(
      cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: number) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const placeOrder = () => {
    if (!customerName || !phone || !address || !orderType || !paymentMethod) {
      alert("Please enter all customer details.");
      return;
    }

    setOrderNumber(Math.floor(Math.random() * 9000) + 1000);
    setOrderDate(new Date().toLocaleString());
    setReceipt(cart);

    setReceiptCustomer({
      name: customerName,
      phone,
      address,
      orderType,
      paymentMethod,
    });

    setCart([]);
    setCustomerName("");
    setPhone("");
    setAddress("");
    setOrderType("");
    setPaymentMethod("");
    setRating("");

    setShowCheckout(false);
    setShowReceipt(true);
  };

  const receiptSubtotal = receipt.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const receiptTax = receiptSubtotal * 0.1;
  const receiptTotal = receiptSubtotal + receiptTax;

  return (
    <div className="app">
      <h1>🍕 Pizza Palace</h1>
      <p className="subtitle">Fresh, hot, cheesy pizzas made just for you 😋</p>

      <button className="cart-open-btn" onClick={() => setShowCart(true)}>
        🛒 Cart ({cart.length})
      </button>

      <section className="menu">
        <h2>🍕 Pizza Menu</h2>

        <div className="pizza-grid">
          {pizzas.map((pizza) => (
            <div className="pizza-card" key={pizza.id}>
              <img className="pizza-photo" src={pizza.image} alt={pizza.name} />

              <span className="badge">{pizza.badge}</span>

              <h3>{pizza.name}</h3>
              <p>{pizza.description}</p>
              <h4>Starting from ${pizza.basePrice}</h4>

              <button onClick={() => openCustomize(pizza)}>Customize 🍕</button>
            </div>
          ))}
        </div>
      </section>

      {selectedPizza && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="close-btn" onClick={() => setSelectedPizza(null)}>
              ✕
            </button>

            <h2>Customize {selectedPizza.name}</h2>

            <img
              className="pizza-photo"
              src={selectedPizza.image}
              alt={selectedPizza.name}
            />

            <label>Choose Size</label>
            <select value={size} onChange={(e) => setSize(e.target.value as Size)}>
              <option>Small</option>
              <option>Medium</option>
              <option>Large</option>
            </select>

            <h3>🧀 Toppings</h3>
            <div className="option-grid">
              {toppingsList.map((item) => (
                <label className="option-box" key={item}>
                  <input
                    type="checkbox"
                    checked={toppings.includes(item)}
                    onChange={() => toggleTopping(item)}
                  />
                  {item}
                </label>
              ))}
            </div>

            <h3>🥫 Sauces</h3>
            <div className="option-grid">
              {saucesList.map((item) => (
                <label className="option-box" key={item}>
                  <input
                    type="checkbox"
                    checked={sauces.includes(item)}
                    onChange={() => toggleSauce(item)}
                  />
                  {item}
                </label>
              ))}
            </div>

            <h3>Quantity</h3>
            <div className="quantity">
              <button onClick={() => setCustomQty(Math.max(1, customQty - 1))}>
                -
              </button>
              <span>{customQty}</span>
              <button onClick={() => setCustomQty(customQty + 1)}>+</button>
            </div>

            <h2>Total: ${(calculateCustomPrice() * customQty).toFixed(2)}</h2>

            <button onClick={addToCart}>Add To Cart 🛒</button>
          </div>
        </div>
      )}

      {showCart && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="close-btn" onClick={() => setShowCart(false)}>
              ✕
            </button>

            <h2>🛒 Your Cart</h2>

            {cart.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <h3>{item.name}</h3>
                    <p>Size: {item.size}</p>
                    <p>
                      Toppings:{" "}
                      {item.toppings.length ? item.toppings.join(", ") : "None"}
                    </p>
                    <p>
                      Sauces:{" "}
                      {item.sauces.length ? item.sauces.join(", ") : "None"}
                    </p>
                    <p>Price: ${item.price.toFixed(2)}</p>

                    <div className="quantity">
                      <button onClick={() => decreaseQty(item.id)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => increaseQty(item.id)}>+</button>
                    </div>

                    <button className="remove" onClick={() => removeItem(item.id)}>
                      Remove
                    </button>
                  </div>
                ))}

                <h3>Subtotal: ${subtotal.toFixed(2)}</h3>
                <h3>Tax 10%: ${tax.toFixed(2)}</h3>
                <h2>Total: ${total.toFixed(2)}</h2>

                <button
                  className="place-order"
                  onClick={() => {
                    setShowCart(false);
                    setShowCheckout(true);
                  }}
                >
                  Proceed To Checkout 💳
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {showCheckout && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="close-btn" onClick={() => setShowCheckout(false)}>
              ✕
            </button>

            <h2>Checkout 💳</h2>

            <input
              type="text"
              placeholder="Customer Name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />

            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            <textarea
              placeholder="Delivery Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            ></textarea>

            <select value={orderType} onChange={(e) => setOrderType(e.target.value)}>
              <option value="">Select Order Type</option>
              <option value="Delivery">Delivery 🚚</option>
              <option value="Pickup">Pickup 🏪</option>
            </select>

            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <option value="">Select Payment Method</option>
              <option value="Cash">Cash 💵</option>
              <option value="Debit Card">Debit Card 💳</option>
              <option value="Credit Card">Credit Card 💳</option>
              <option value="Online Payment">Online Payment 📱</option>
            </select>

            <h2>Total: ${total.toFixed(2)}</h2>

            <button className="place-order" onClick={placeOrder}>
              Place Order ✅
            </button>
          </div>
        </div>
      )}

      {showReceipt && (
        <div className="modal-overlay">
          <div className="modal receipt">
            <button className="close-btn" onClick={() => setShowReceipt(false)}>
              ✕
            </button>

            <h2>✅ Order Confirmed</h2>
            <h3>Order Number: #{orderNumber}</h3>

            <p>
              <strong>Date:</strong> {orderDate}
            </p>
            <p>
              <strong>Name:</strong> {receiptCustomer.name}
            </p>
            <p>
              <strong>Phone:</strong> {receiptCustomer.phone}
            </p>
            <p>
              <strong>Address:</strong> {receiptCustomer.address}
            </p>
            <p>
              <strong>Order Type:</strong> {receiptCustomer.orderType}
            </p>
            <p>
              <strong>Payment:</strong> {receiptCustomer.paymentMethod}
            </p>

            <h3>Order Details</h3>

            {receipt.map((item) => (
              <div key={item.id}>
                <p>
                  {item.name} - {item.size} - Qty: {item.quantity} - $
                  {(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}

            <h3>Subtotal: ${receiptSubtotal.toFixed(2)}</h3>
            <h3>Tax 10%: ${receiptTax.toFixed(2)}</h3>
            <h2>Total Paid: ${receiptTotal.toFixed(2)}</h2>

            <button onClick={() => window.print()}>Print Receipt 🖨️</button>

            <h3>Rate Your Experience ⭐</h3>
            <select value={rating} onChange={(e) => setRating(e.target.value)}>
              <option value="">Select Rating</option>
              <option value="⭐">⭐</option>
              <option value="⭐⭐">⭐⭐</option>
              <option value="⭐⭐⭐">⭐⭐⭐</option>
              <option value="⭐⭐⭐⭐">⭐⭐⭐⭐</option>
              <option value="⭐⭐⭐⭐⭐">⭐⭐⭐⭐⭐</option>
            </select>

            {rating && <p>Thank you for rating us {rating}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
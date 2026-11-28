import Header from "../Components/LayOut/Header";
import Footer from "../Components/LayOut/Footer";
import { useState, useEffect } from "react";
import "./Cart.css";
export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(savedCart);
  }, []);

  const updateCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const changeQuantity = (id, amount) => {
    const updatedCart = cart.map((product) =>
      product.id === id
        ? { ...product, quantity: Math.max(1, Number(product.quantity || 1) + amount), }
        : product,
    );
    updateCart(updatedCart);
  };

  const removeProduct = (id) => {
    const updatedCart = cart.filter(
      (product) => product.id !== id
    );
    updateCart(updatedCart);
  };

  const total = cart.reduce(
    (sum, product) => sum + parseFloat(product.price || 0) * Number(product.quantity || 1),
    0
  );
  return (
    <>
      <Header />
      <main className="cart-page">
        <h1>Shopping Cart</h1>
        {cart.length === 0 ? (
          <p>Your Cart is Empty.</p>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((product) => (
                <div className="cart-item" key={product.id}>
                  <img src={product.image} alt={product.name} />
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.price}</p>
                    <div className="quantity-controls">
                      <button onClick={() => changeQuantity(product.id, -1)}>
                        -
                      </button>
                      <span>{product.quantity}</span>
                      <button onClick={() => changeQuantity(product.id, 1)}>
                        +
                      </button>
                    </div>
                    <button
                      className="remove-btn"
                      onClick={() => removeProduct(product.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-total">
              <h2>Total: {total.toFixed(2)} JD</h2>
              <button className="checkout-btn" onClick={() => alert("CheckOut coming soon!")}>CheckOut</button>
            </div>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}

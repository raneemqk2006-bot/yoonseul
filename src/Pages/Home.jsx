import Header from "../Components/LayOut/Header";
import Footer from "../Components/LayOut/Footer";
import "./style.css";
import Herosection from "../Components/Herosection";
import ProductCard from "../Components/ProductCard";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";
import { useProducts } from "../Hooks/useProducts";
import { useState, useEffect } from "react";
import { useMessages } from "../Hooks/useMessages";
import { Rating } from "@mui/material";

export default function Home() {
  const navigate = useNavigate();
  const currentUser = useAuth();
  const { approvedMessages } = useMessages();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem("products") || "[]");
    setProducts(savedProducts);
  }, []);
  console.log(currentUser);
  return (
    <>
      <Header />
      <Herosection className="home-page">
        <section className="hero-section">
          <div className="hero-image">
            <img src="/public/princess.jpg" alt="yoonseul skincare" />
          </div>
          <div className="hero-bottom">
            <div className="hero-quote">
              <span className="small-label">THE YOONSEUL EXPERIENCE</span>
              <h1>
                Beauty begins
                <br />
                with<em>yourself.</em>
              </h1>
              <p>
                Discover a little moment of care, inspired by the beauty of
                Korean skincare.
              </p>
            </div>
            {(currentUser || Object.keys(currentUser).length === 0) && (
              <div className="hero-account">
                <span className="account-label">YOUR JOURNEY STARTS HERE</span>
                <div className="account-buttons">
                  <button onClick={() => navigate("/log")}>Login</button>
                  <button onClick={() => navigate("/reg")}>
                    Create Account
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="skin-discover-section">
          <div className="skin-discover-content">
            <span>YOUR PERSONAL SKIN GUIDE</span>

            <h2>Your Skin, Your Unique Ritual</h2>

            <p>
              Not sure what your skin needs? Take our quick skin quiz and
              discover skincare essentials selected for your skin type.
            </p>

            <Link to="/skin" className="skin-discover-btn">
              DISCOVER YOUR SKIN TYPE
            </Link>
          </div>
        </section>

        <section className="home-products">
          <div className="products-heading">
            <span>CURATED FOR YOU</span>
            <h2>Our little Favorites</h2>
            <p>
              Skincare essentials worth making part of your everyday ritual.
            </p>
          </div>

          <div className="products-grid">
            {products.slice(0, 3).map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                description={product.description}
                image={product.image}
              />
            ))}
          </div>
          <div className="view-all-container">
            <button onClick={() => navigate("/shop")}>VIEW ALL PRODUCTS</button>
          </div>
        </section>
        <section className="feedback-section">
          <div className="feedback-heading">
            <span>LOVE NOTES</span>
            <h2>Words From Our Customers</h2>
            <p>A little love shared by our YOONSEUL community.</p>
          </div>
          <div className="feedback-grid">
            {approvedMessages.length > 0 ? (
              approvedMessages.map((msg) => (
                <div className="feedback-card" key={msg.id}>
                  <span className="feedback-quote">“</span>

                  <Rating value={Number(msg.userRating) || 0} readOnly />

                  <p className="feedback-message">{msg.userMessage}</p>

                  <div className="feedback-author">{msg.userName}</div>
                  <span className="feedback-customer">YOONSEUL CUSTOMER</span>
                </div>
              ))
            ) : (
              <p className="no-feedback">
                Your kind words will be featured here.
              </p>
            )}
          </div>

          <button
            className="feedback-button"
            onClick={() => navigate("/contact")}
          >
            SHARE YOUR EXPERIENCE
          </button>
        </section>
        <section className="botanical-section">
          <img src="/public/yoonseul.jpg" alt="skincare" />
          <div className="botanical-overlay">
            <span>BACK TO NATURE</span>
            <h2>YOONSEUL</h2>
            <p>Find the beauty in your daily ritual.</p>
            <button onClick={() => navigate("/shop")}>Shop Collection</button>
          </div>
        </section>
      </Herosection>

      <Footer />
    </>
  );
}

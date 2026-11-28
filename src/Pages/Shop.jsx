import Header from "../Components/LayOut/Header";
import Footer from "../Components/LayOut/Footer";
import "./style.css";
import { useProducts } from "../Hooks/useProducts";
import { useEffect, useState } from "react";
import { addToCart } from "../Hooks/addToCart";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { useNavigate } from "react-router-dom";

export default function Shop() {
  const navigate = useNavigate();
  const { products, getAllProducts } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSkinType, setSelectedSkinType] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("default");

  useEffect(() => {
    getAllProducts();
  }, []);
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category?.toLowerCase() === selectedCategory.toLowerCase();

    const matchesSkinType =
      selectedSkinType === "All" ||
      product.skintype?.some(
        (skin) =>
          skin.toLowerCase() === selectedSkinType.toLowerCase() ||
          skin.toLowerCase() === "all skin",
      );

    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSkinType && matchesSearch;
  });
  const sortedProducts = [...filteredProducts];

  if (sortOption === "low-high") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortOption === "high-low") {
    sortedProducts.sort((a, b) => b.price - a.price);
  } else if (sortOption === "name") {
    sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  return (
    <>
      <Header />
      <main className="shop-page">
        <section className="shop-hero">
          <div className="shop-hero-content">
            <span className="shop-eyebrow">THE YOONSEUL COLLECTION</span>
            <h1>
              Discover your
              <br />
              <em>skincare ritual.</em>
            </h1>
            <p>
              Thoughtfully selected essentials for your everyday beauty rituals.
            </p>
            <div className="shop-breadcrumb">HOME / SHOP</div>
            <div className="shop-hero-image">
              <br />
              <img
                src="/shopcollection.jpg"
                alt="YOONSEUL skincare collection "
              />
            </div>
            <button
              className="shop-cart-icon"
              onClick={() => navigate("/cart")}
              title="Shopping Cart"
            >
              <ShoppingBagOutlinedIcon />
            </button>
          </div>
        </section>
        <section className="shop-categories">
          <div className="categories-heading">
            <span>FIND YOUR RITUAL</span>
            <h2>Explore by Category</h2>
            <p>
              Discover the essentials that make every skincare moment special.
            </p>
          </div>
          <div className="categories-grid">
            <div
              className="category-card"
              onClick={() => setSelectedCategory("Cleanser")}
            >
              <img src="/cleanser.jpg" />
              <h3>Cleansers</h3>
            </div>
            <div
              className="category-card"
              onClick={() => setSelectedCategory("Toner")}
            >
              <img src="/toner.jpg" />
              <h3>Toners</h3>
            </div>
            <div
              className="category-card"
              onClick={() => setSelectedCategory("Serum")}
            >
              <img src="/serum.jpg" />
              <h3>Serums</h3>
            </div>
            <div
              className="category-card"
              onClick={() => setSelectedCategory("Moisturizer")}
            >
              <img src="/moistorizer.jpg" />
              <h3>Moisturizers</h3>
            </div>
            <div
              className="category-card"
              onClick={() => setSelectedCategory("Sunscreen")}
            >
              <img src="/sunscreen.jpg" />
              <h3>Sunscreens</h3>
            </div>
            <div
              className="category-card"
              onClick={() => setSelectedCategory("Mask")}
            >
              <img src="/masks.jpg" />
              <h3>Masks</h3>
            </div>
          </div>
        </section>

        <section className="skin-types">
          <div className="skin-types-heading">
            <span>CARE THAT UNDERSTANDS YOU</span>
            <h2>Shop by Skin Type</h2>
            <p>
              Find the perfect skincare essentials for your skin's unique needs.
            </p>
          </div>

          <div className="skin-types-grid">
            <div
              className="skin-type-card"
              onClick={() => setSelectedSkinType("Dry")}
            >
              <img src="/dry.jpg" alt="Dry Skin" />
              <h3>Dry Skin</h3>
            </div>

            <div
              className="skin-type-card"
              onClick={() => setSelectedSkinType("Oily")}
            >
              <img src="/oily.jpg" alt="Oily Skin" />
              <h3>Oily Skin</h3>
            </div>

            <div
              className="skin-type-card"
              onClick={() => setSelectedSkinType("Combination")}
            >
              <img src="/combination.jpg" alt="Combination Skin" />
              <h3>Combination Skin</h3>
            </div>

            <div
              className="skin-type-card"
              onClick={() => setSelectedSkinType("Sensitive")}
            >
              <img src="/sensitive.jpg" alt="Sensitive Skin" />
              <h3>Sensitive Skin</h3>
            </div>

            <div
              className="skin-type-card"
              onClick={() => setSelectedSkinType("Normal")}
            >
              <img src="/normal.jpg" alt="Normal Skin" />
              <h3>Normal Skin</h3>
            </div>
          </div>
        </section>
        <section className="our-products">
          <div className="products-heading">
            <span>YOUR ESSENTIALS</span>
            <h2>Our Products</h2>
            <p>Discover your new skincare favorites.</p>
            <div className="shop-search">
              <input
                type="text"
                placeholder="Search for your skincare..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button onClick={() => setSearchTerm("")}>Clear</button>
              <div className="sort-products">
                <label>Sort By:</label>
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                >
                  <option value="default">Default</option>
                  <option value="low-high">Price: Low to High</option>
                  <option value="high-low">Price: High to Low</option>
                  <option value="name">Name: A-Z</option>
                </select>
              </div>
            </div>
          </div>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSelectedSkinType("All");
            }}
          >
            All Products
          </button>
          <div className="products-grid">
            {sortedProducts.map((product) => (
              <div className="product-card" key={product.id}>
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <span>{product.price} JD</span>
                <p>Category: {product.category}</p>
                <p>
                  Skin Types:{" "}
                  {Array.isArray(product.skintype)
                    ? product.skintype.join(", ")
                    : "Not specified"}
                </p>
                <button
                  className="add-to-cart"
                  onClick={() => addToCart(product)}
                >
                  Add To Cart
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

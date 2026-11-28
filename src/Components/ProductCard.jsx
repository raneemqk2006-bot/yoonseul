import { useState } from "react";
import { Heart } from "lucide-react";
import { addToCart } from "../Hooks/addToCart";
function ProductCard({ id, name, price, description, image }) {
  const [isFavorite, setFavorite] = useState(false);
  return (
    <>
      <div className="product-card">
        <img
        src={image}
        className="product-card-image"
        />
        <button
          className="favorite-btn"
          onClick={() => {
            setFavorite((prev) => !prev);
          }}
          aria-pressed={isFavorite}
        >
          <Heart
            size={15}
            fill={isFavorite ? "#A45C62" : "none"}
            color={isFavorite ? "A45C62" : "#777568"}
          />
        </button>
        <h3>{name}</h3>
        <p>{description}</p>
        <span>{price} JD</span>
        
        <button
         className="add-to-cart"
         onClick={() => addToCart({id, name, price, description, image})}
         >Add to Cart</button>
      </div>
    </>
  );
}
export default ProductCard;

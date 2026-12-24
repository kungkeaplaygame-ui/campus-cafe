import { Link } from "react-router";

function FoodCard({ food, onAddToCart }) {
  return (
    <div className="food-card">

      <div className="food-icon">
        {food.icon}
      </div>

      <h3>{food.name}</h3>

      <p>Category: {food.category}</p>

      <p>Price: ${food.price.toFixed(2)}</p>

      {!food.available && (
        <p className="sold-out">Sold Out</p>
      )}

      <button
        type="button"
        onClick={() => onAddToCart(food)}
        disabled={!food.available}
      >
        Add to Cart
      </button>

      <Link to={`/menu/${food.id}`}>
        View Details
      </Link>

    </div>
  );
}

export default FoodCard;
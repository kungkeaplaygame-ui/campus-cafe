import { useParams } from "react-router";
import { menu } from "../data/menu";

function FoodDetail({ addToCart }) {
  const { id } = useParams();

  const food = menu.find(
    (item) => item.id === Number(id)
  );

  if (!food) {
    return (
      <div className="page">
        <h2>Item not found</h2>
      </div>
    );
  }

  return (
    <div className="page food-detail">

      <div className="food-icon">
        {food.icon}
      </div>

      <h1>{food.name}</h1>

      <p>Category: {food.category}</p>

      <p>Price: ${food.price.toFixed(2)}</p>

      {!food.available && (
        <p className="sold-out">Sold Out</p>
      )}

      <button
        type="button"
        onClick={() => addToCart(food)}
        disabled={!food.available}
      >
        Add to Cart
      </button>

    </div>
  );
}

export default FoodDetail;
import { useState } from "react";
import { menu } from "../data/menu";
import FoodCard from "../components/FoodCard";

function Menu({ addToCart }) {
  const [search, setSearch] = useState("");

  const filteredMenu = menu.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">

      <h1>Our Menu 🍽️</h1>

      <input
        type="text"
        placeholder="Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />

      <div className="food-list">

        {filteredMenu.length > 0 ? (
          filteredMenu.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              onAddToCart={addToCart}
            />
          ))
        ) : (
          <p>No food found</p>
        )}

      </div>

    </div>
  );
}

export default Menu;
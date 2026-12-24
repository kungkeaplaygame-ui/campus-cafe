import { useNavigate } from "react-router";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="page home">

      <h1>Welcome to Campus Café!</h1>

      <p>
        Order your favorite food and drinks online.
      </p>

      <button onClick={() => navigate("/menu")}>
        Order Now
      </button>

    </div>
  );
}

export default Home;
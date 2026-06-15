function FoodCard({ item }) {
  return (
    <div className="card">
      <img src={item.image} alt="" />
      <div className="card-content">
        <h3>{item.name}</h3>
        <p>{item.price}</p>

        <button>+</button>
      </div>
    </div>
  );
}

export default FoodCard;
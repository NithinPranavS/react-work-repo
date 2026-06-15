import BikeData from "../data/BikeData";

function Bike() {
  return (
    <div>
      <h1>Bike Details</h1>

      {BikeData.map((b, index) => (
        <div key={index}>
          <img src={b.url} alt={b.name} width="300" />
          <h3>{b.name}</h3>
          <p>Color: {b.color}</p>
          <p>Price: {b.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Bike;
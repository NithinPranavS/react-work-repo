import TruckData from "../data/TruckData";

function Truck() {
  return (
    <div>
      <h1>Truck Details</h1>

      {TruckData.map((t, index) => (
        <div key={index}>
          <img src={t.url} alt={t.name} width="300" />
          <h3>{t.name}</h3>
          <p>Color: {t.color}</p>
          <p>Price: {t.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Truck;
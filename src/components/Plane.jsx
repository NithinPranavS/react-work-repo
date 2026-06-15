import PlaneData from "../data/PlaneData";

function Plane() {
  return (
    <div>
      <h1>Plane Details</h1>

      {PlaneData.map((p, index) => (
        <div key={index}>
          <img src={p.url} alt={p.name} width="300" />
          <h3>{p.name}</h3>
          <p>Color: {p.color}</p>
          <p>Price: {p.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Plane;
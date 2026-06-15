import React from "react";
import cars from "./cars";
function Car() {
  return (
    <div>
      <h1>Car Details</h1>
      {cars.map((car, index) => (
        <article key={index}>
          <img src={car.url}
            alt={car.name}
            width="300"
            height="200"
          />

          <p>Name: {car.name}</p>
          <p>Color: {car.color}</p>
          <p>Price: {car.price}</p>
        </article>
      ))}
    </div>
  );
}

export default Car;
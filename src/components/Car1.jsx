import React from 'react'
import WagnoR from "../assets/WagnoR.jpg";
function Car1 () {
    const car1={
        name:"WagnoR",
        color :"Red",
        model:"LXI 2025",
        picture:WagnoR
    }
  return (
    <div>
      <h3>Car1 Details</h3>
      <p>name:{car.name}</p>
      <p>color:{car.color}</p>
      <p>model:{car.model}</p>
      <img src={car.picture} alt="car" width="picture"/>
    </div>
  )
}

export default Car1


